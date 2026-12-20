#!/usr/bin/env bash
set -Eeuo pipefail

# Run from Linux/WSL with SSH key or agent authentication. Never store a password.
cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."
deploy_host="${DEPLOY_HOST:-root@39.106.43.56}"
ssh_options=(-o BatchMode=yes -o ConnectTimeout=15)
release_id="$(date -u +%Y%m%d%H%M%S)-$(git rev-parse --short HEAD)-${RANDOM}"
release_root=/opt/yzportal/releases

if [[ "${DEPLOY_SKIP_BUILD:-0}" != 1 ]]; then
  echo "Building standalone release..."
  pnpm build
fi

if [[ ! -f .next/standalone/server.js || ! -d .next/static ]]; then
  echo "Missing standalone build. Set output: 'standalone' in next.config.ts and run pnpm build." >&2
  exit 1
fi

temporary_dir="$(mktemp -d "${TMPDIR:-/tmp}/yzportal-deploy.XXXXXXXX")"
trap 'rm -rf -- "$temporary_dir"' EXIT
mkdir -- "$temporary_dir/package"
cp -a .next/standalone/. "$temporary_dir/package/"
mkdir -p -- "$temporary_dir/package/.next"
cp -a .next/static "$temporary_dir/package/.next/"
if [[ -d public ]]; then
  cp -a public "$temporary_dir/package/"
fi
tar -czf "$temporary_dir/release.tar.gz" -C "$temporary_dir/package" .

echo "Uploading release $release_id to $deploy_host..."
# mkdir deliberately fails if the unique release directory already exists.
ssh "${ssh_options[@]}" "$deploy_host" \
  "umask 022; mkdir '$release_root/$release_id' && tar -xzf - -C '$release_root/$release_id'" \
  < "$temporary_dir/release.tar.gz"

ssh "${ssh_options[@]}" "$deploy_host" "bash -s -- '$release_id'" <<'REMOTE'
set -Eeuo pipefail
release_id="$1"
[[ "$release_id" =~ ^[0-9]{14}-[0-9a-f]+-[0-9]+$ ]]
base=/opt/yzportal
release="$base/releases/$release_id"
current="$base/current"
service=yzportal.service
node=/usr/local/bin/node-yzportal
switched=0

[[ -L "$current" ]] || { echo "Current deployment is not a symlink; refusing to replace it." >&2; exit 1; }
previous="$(readlink -f -- "$current")"
[[ "$previous" == "$base/releases/"* && -d "$previous" ]]
[[ -f "$release/server.js" && -d "$release/.next/static" ]]
"$node" --check "$release/server.js"
systemctl cat "$service" > /dev/null

rollback() {
  local status="$?"
  trap - ERR
  if [[ "$switched" == 1 ]]; then
    echo "Health check or restart failed; restoring $previous." >&2
    ln -s -- "$previous" "$base/current.rollback-$release_id"
    mv -Tf -- "$base/current.rollback-$release_id" "$current"
    systemctl restart "$service" || true
  fi
  exit "$status"
}
trap rollback ERR

chown -R root:www-data "$release"
chmod -R u=rwX,g=rX,o=rX "$release"
mkdir -p -- "$release/.next/cache"
chown -R www-data:www-data "$release/.next/cache"
chmod 750 "$release/.next/cache"

ln -s -- "$release" "$base/current.next-$release_id"
mv -Tf -- "$base/current.next-$release_id" "$current"
switched=1
systemctl restart "$service"

healthy=0
check_pages() {
  local locale route
  # Keep every menu destination in this list, including section overview pages.
  local -a routes=(
    ""
    /products
    /products/stack
    /products/studio
    /products/analytics
    /products/wiki
    /industries
    /industries/research
    /industries/manufacturing
    /industries/energy
    /engineering
    /engineering/process
    /engineering/cases
    /security
    /security/data-access
    /security/execution
    /security/traceability
    /security/validation
    /services
    /services/delivery
    /cases
    /contact
    /about
  )
  for locale in zh en; do
    for route in "${routes[@]}"; do
      curl --fail --silent --max-time 5 "http://127.0.0.1:3000/$locale$route" > /dev/null || return 1
    done
  done
}
for attempt in {1..30}; do
  if systemctl is-active --quiet "$service" && check_pages; then
    healthy=1
    break
  fi
  sleep 1
done
[[ "$healthy" == 1 ]]

echo "Deployed $release_id. Previous release retained: $previous"
echo "Public site: https://www.yuzhicloud.com/zh"
REMOTE
