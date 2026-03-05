#!/bin/bash
set -e

echo "Building..."
pnpm build

echo "Deploying to server..."
rsync -avz --delete .next/ user@server:/var/www/yzportal/.next/
rsync -avz package.json pnpm-lock.yaml user@server:/var/www/yzportal/
rsync -avz public/ user@server:/var/www/yzportal/public/

echo "Installing production dependencies on server..."
ssh user@server "cd /var/www/yzportal && pnpm install --prod"

echo "Restarting Next.js server..."
ssh user@server "cd /var/www/yzportal && pm2 restart yzportal || pm2 start 'pnpm start' --name yzportal"

echo "Reloading Nginx..."
ssh user@server "sudo nginx -t && sudo systemctl reload nginx"

echo "Done!"
