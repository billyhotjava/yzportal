# YZCloud 官网

Next.js + next-intl，中英文官网。使用 Node.js 20.9+ 和 pnpm，在 Linux / WSL 中运行：

```bash
pnpm install --frozen-lockfile
pnpm dev
```

## 栏目与独立页面

所有内容页面均有 `/zh` 和 `/en` 两个语言版本。栏目概览提供定位、简要介绍及下级页入口，完整产品能力、实施范围或验证内容放在对应独立页面。

下表路径均位于 `/{locale}` 下，例如 `/zh/products/stack` 和 `/en/products/stack`：

| 栏目 | 概览页 | 独立页面 |
| --- | --- | --- |
| 首页 | `/{locale}` | 产品、研发、安全及服务入口 |
| 产品与平台 | `/products` | `/products/stack`、`/products/studio`、`/products/analytics`、`/products/wiki` |
| 行业场景 | `/industries` | `/industries/research`、`/industries/manufacturing`、`/industries/energy` |
| 研发体系 | `/engineering` | `/engineering/process`、`/engineering/cases` |
| 数据与 AI 安全 | `/security` | `/security/data-access`、`/security/execution`、`/security/traceability`、`/security/validation` |
| 咨询服务 | `/services` | `/services/delivery` |
| 联系与演示 | `/contact` | 独立联系页 |
| 关于公司 | `/about` | 独立公司介绍页 |

安全概览区分设计目标和实现范围；三个支柱详情页展示限定范围的实现、适用范围与待完善项，控制与验收页集中呈现控制项状态和待验证的拒绝场景。工程实践页提供具体记录及对应的公开脱敏 JSON 证据。

### 原有链接兼容

以下锚点继续保留。栏目页面中的旧锚点定位到简要入口，再通过入口链接进入独立详情页：

- 产品概览：`/products#dts`、`#dts-architecture`、`#dts-stack`、`#agent`、`#analytics`、`#wiki`。
- 研发概览：`/engineering#scope`。工程实践保留 `/engineering/cases#architecture-validation`、`#ci-controls`、`#traceable-release`。
- 安全概览：`/security#capabilities`、`#acceptance`、`#authorized-data`、`#controlled-execution`、`#traceability`。
- 首页：`/{locale}#contact` 保留联系区域，独立联系页为 `/{locale}/contact`。
- 旧案例路径 `/{locale}/cases` 重定向到 `/{locale}/engineering/cases`。

## 展示与图示

### 首页主题轮播

首页包含 AI 研发、DTS 架构、AI 分析、数据安全和行业应用五个主题，分别链接对应栏目。支持自动播放、主题选择、上一张/下一张，以及播放/暂停按钮；手动切换主题后停止自动播放，可通过播放按钮重新开启。

鼠标悬停、焦点进入轮播、轮播离开视区或浏览器标签页隐藏时暂停自动前进。主题按钮支持左右方向键及 Home/End，其他控制可通过 Tab 和按钮标准键盘操作使用。系统启用“减少动态效果”时，默认停止自动播放并关闭主题切换动画，手动切换仍可用。

### 语义图与功能图

- `ExplainerVisual` 统一展示产品分工、分析流程、研发方法、安全目标链路、交付过程和行业场景。图中文字、关系和说明随中英文切换，保留“示意图”及适用范围标记。
- 首页轮播的语义图在手机窄屏使用 `ShowcaseMiniVisual` 简图，突出关键角色与关系；AI 分析主题保留功能界面示意。窄屏图仍需保留目标、范围或演示数据说明。
- 使用 `ProductFigure` 的功能图支持点击、轻触或键盘激活后放大查看。放大层可通过关闭按钮、Escape 或点击遮罩关闭。

语义图说明结构或方法，功能界面图中的数值和数据为演示内容，均不能作为客户结果、现场运行状态或安全验收通过的证明。工程实践中的真实依据来自对应记录和可下载的脱敏 JSON，核对时同时查看日期、执行范围、结果与边界，不用示意图替代证据。

## 构建与发布

`next.config.ts` 使用 `output: "standalone"`。生产环境由已有的 `yzportal.service` 管理，以 `www-data` 用户运行 `/usr/local/bin/node-yzportal server.js`；Nginx 将官网流量转发到 `127.0.0.1:3000`。

配置 SSH key / agent 后执行：

```bash
bash deploy/deploy.sh
# 指定其他已配置同样服务的服务器：
DEPLOY_HOST=root@your-server bash deploy/deploy.sh
# 已完成构建和检查，且构建后源码未变化时，部署当前产物：
DEPLOY_SKIP_BUILD=1 bash deploy/deploy.sh
```

脚本在本地构建，将 standalone 服务、静态资源和 public 打包上传到 `/opt/yzportal/releases/<唯一版本号>`，原子切换 `current` 链接，并重启 systemd 服务。发布账号需有该目录写权限及管理 `yzportal.service` 的权限。脚本只使用 SSH key / agent，不保存密码，不安装远端依赖，不修改 Nginx 或其他服务，也不删除旧版本。

### 发布检查

切换版本并重启后，脚本确认 `yzportal.service` 处于运行状态，并通过服务器回环地址检查上表全部菜单页面：每个语言版本 22 个路径，共 44 个页面请求。`check_pages` 使用同一份路由列表遍历 `zh`、`en`；新增菜单或独立页面时，同步更新该列表及本表。检查持续失败时，脚本自动恢复原来的 `current` 链接并重启服务，旧版本目录继续保留。

HTTP 探针检查页面请求能否正常响应。浏览器检查还应覆盖：

- 中英文主导航、栏目导航及独立详情页之间的链接。
- 桌面与窄屏布局，以及原锚点定位后的详情入口。
- 首页五个主题的标题、图示、当前主题标记和入口链接对应；自动播放、手动选择、上一张/下一张、暂停和继续播放均可用。
- 使用方向键、Home/End 和 Tab 操作轮播；核对悬停、焦点、视区与标签页切换时的暂停，以及“减少动态效果”下默认停播、关闭切换动画的行为。
- 手机简图无横向溢出，关键文字和范围说明可读；功能图可放大、关闭，关闭后焦点返回原触发按钮。
- 产品和研发流程切换、安全状态筛选、验收目标标记及折叠详情。
- 图示和演示数据标记始终清楚；安全目标仍标明待验证，工程实践的日期、范围和结果与下载证据对应。
- 工程实践证据 JSON 下载和联系页邮件链接。
- 从外部访问 [官网](https://www.yuzhicloud.com/zh)，确认 HTTPS 与 Nginx 转发正常。

页面响应成功、源码检查通过和具体部署的安全验收分别记录；HTTP 健康检查不替代交互、内容和安全验收。

## 手动回滚

在服务器上先检查 `/opt/yzportal/releases`，选定需要恢复的确切版本。以下命令中的 `VERSION` 必须替换为已有目录名：

```bash
test -d /opt/yzportal/releases/VERSION && \
ln -s /opt/yzportal/releases/VERSION /opt/yzportal/current.rollback && \
mv -Tf /opt/yzportal/current.rollback /opt/yzportal/current && \
systemctl restart yzportal.service && \
curl --fail http://127.0.0.1:3000/zh
```

已有部署使用 systemd 和 standalone 产物，因此发布不使用 PM2，也无需重载 Nginx。
