# mihomo 更新日志

## 2026-12-25 17:25 UTC+8 · tun-metacubex-v4.js v4.1.7

- 与 `Shadowrocket/cy.conf v6.29` 实现 100% 规则对齐，全套支付与人机/KYC/风控验证统一归口 **`🤖 AI`** 与 AI 服务严格共用同一出口（防止切换 AI 出口时支付/验证仍留在 `🏠 Residential` 造成出口分裂）：
  - `PAYMENT_RISK_PROCESSES`（原 `RESIDENTIAL_PROCESSES`）归口 `🤖 AI`，并新增 Stripe Link 实测 Android 包名 `com.stripe.link.android`（核验自 `https://link.com/.well-known/assetlinks.json`），与 Google 钱包 `com.google.android.apps.walletnfcrel` 共用 `🤖 AI` 出口。
  - `PAYMENT_RISK_SUFFIX_DOMAINS`（原 `RESIDENTIAL_SUFFIX_DOMAINS`）归口 `🤖 AI`，补齐 Stripe Link 实测域名 `link.com`、`link.co`、`onelink.com`（核验自 `app.link.com` CSP 与 AASA，不误伤 AppsFlyer `onelink.me`），统一涵盖 Stripe / Link / Persona / Yoti / hCaptcha / Cloudflare 验证 / reCAPTCHA / Clerk / Sift / Webshare / IPInfo。
  - 通用外网内嵌的 `intercom.io`、`intercomcdn.com`、`intercomassets.com`、`intercom-messenger.com` 与 Shadowrocket 对齐迁至 `TELEMETRY_SUFFIX_DOMAINS`（走 `⚡ Proxy`，Claude 专用的 2 个 `intercom.io` 入口继续在上方精确走 `🤖 AI`）。
  - `🏠 Residential` 回归纯粹的机场家宽/住宅/原生/URNode 直出轨道，需走家宽时在 `🤖 AI` 中选中 `🏠 Residential` 即可全链路同步切换。

## 2026-12-23 16:40 UTC+8 · tun-metacubex-v4.js v4.1.6

- 新增 URNode 动态住宅家宽节点池接入支持（`URNODE_NODES_URL`，仓库模板保持清空 `""`，私有链接维护于本地 `mihomo/local-secrets.json`）：
  - 填写 `URNODE_NODES_URL` 后自动创建两条 5 分钟（`interval: 300`）自动同步的 `proxy-providers`（按 `?mode=direct` / `?mode=relay` 区分 URL，避免 Bettbox 按 URL 哈希缓存撞车，并直连拉取避免启动循环依赖）：
    - `my-urnode-direct`：自动汇入 `🏠 Residential`（家宽直出，过滤 `中转|~` 副本）。
    - `my-urnode-relay`：通过 `override` 统一绑定 `dialer-proxy: 🔗 Relay` 并追加 ` ·经Relay中转` 后缀，自动汇入 `🏡 IP Proxy`（复用 `🔗 Relay` 跨机场最快跳板或 `🖥️ VPS` 中转落地）。
  - 同步升级 `scripts/build-local-script.mjs` 支持 `URNODE_NODES_URL` 提取与注入，并在 `--sync-bettbox` 时自动清理 Bettbox `relay/cache-*.key` 与 `cache-*.json` 编译缓存，避免旧缓存导致改完脚本不生效。

## 2026-12-23 14:10 UTC+8 · tun-metacubex-v4.js v4.1.5

- 新增 Today AI（`today.ai`）生态域名与应用进程分流规则，统一归口 `🤖 AI`：
  - `AI_PROCESSES` 新增桌面客户端进程 `Today.exe`、`today.exe`、`Today AI.exe`、`Today`（覆盖 Windows / macOS）及移动端包名 `ai.today.android.app`、`com.huihe.today`。
  - `AI_SUFFIX_DOMAINS` 新增 `today.ai`（覆盖主站及 `api/auth/artifacts/releases/link/assets/staging/*.preview.today.ai` 全量子域）、`todayai.dev`、`todayai.cn`、`mytoday.cn`（置于 `.cn` 直连与广告拦截之前）。

## 2026-12-22 16:30 UTC+8 · tun-metacubex-v4.js v4.1.4

- 新增 PayPal 生态域名与 App 进程分流规则，统一固定走 `🖥️ VPS` 并纳入 UDP/QUIC 泄漏防护：
  - `PAYPAL_PROCESSES` 新增 `com.paypal.android.p2pmobile`、`com.paypal.merchant.client`、`com.paypal.here`、`com.venmo`、`com.xoom.android.app`、`com.zettle.android`。
  - `PAYPAL_SUFFIX_DOMAINS` 新增 40 个 PayPal 核心域名、地区域（`hk/sg/tw/uk/de/fr/jp/ca/au`）、`paypal.cn` 及旗下支付网关（Braintree、Venmo、Xoom、Hyperwallet、Zettle/iZettle），置于直连 `cn` 与广告拦截 `reject` 规则之前。
  - `cyProtectProxyRules` 补齐 `VPS` 策略组，阻断 PayPal 的 QUIC（UDP 443）并在节点不支持 UDP 时拒绝回落 `DIRECT`。

## 2026-12-21 10:45 UTC+8 · tun-metacubex-v4.js v4.1.3

- 补齐 MailX 邮箱客户端与 Meta Muse（Windows Microsoft Store 版）进程及专属域名分流规则：
  - `MAIL_PROCESSES` 新增 `mailx-desktop.exe`、`mailx-mcp.exe`：与 Foxmail 一致，公司 / 国内 / iCloud 邮箱优先直连且排除 `fake-ip`，Gmail（含 OAuth 登录）与其他海外邮箱统一归口 `📧 Foxmail`。
  - `AI_PROCESSES` 新增 Meta Muse（`Facebook.Muse`）全部自有进程：`Muse.Root.exe`、`Muse.ChromeHost.exe`、`Muse.FileWorker.exe`（归口 `🤖 AI`）。
  - `AI_EXACT_DOMAINS` 新增 Meta Muse WebView2 认证与专用服务域：`auth.meta.com`、`od.auth.meta.com`、`accountscenter.meta.com`、`meta.graph.meta.com`、`shortwave.facebook.com`（配合既有 `meta.ai` 覆盖 `agent/api/rupload.meta.ai`，防止 WebView2 登录与 API 出口分裂，同时不误伤常规 `www.facebook.com` / `www.meta.com` 浏览）。

## 2026-12-17 17:16 UTC+8 · tun-metacubex-v4.js v4.1.2

- 修复 Foxmail 在 TUN + Fake-IP 下 iCloud 与国内邮箱频繁出现 4 秒 `TLSv1.3` 握手超时（`SSL errorCode: 5` / 正文加载失败）的问题：
  - 新增 `CY_ICLOUD_MAIL_DOMAINS`（`mail.me.com`、`icloud.com`），与 `CY_CN_MAIL_DOMAINS` 合并为 `CY_DIRECT_MAIL_DOMAINS`，置于 `Foxmail.exe` 进程规则之前直连，避免 iCloud 邮箱被 `📧 Foxmail` 规则截胡；Gmail 仍保持走 `📧 Foxmail`。
  - `nameserver-policy` 为 `+.mail.me.com` 与 `+.icloud.com` 补齐国内加密 DoH 解析。
  - `dns.fake-ip-filter` 纳入全部 `CY_DIRECT_MAIL_DOMAINS`（含国内邮箱与 iCloud 邮箱，不纳入 Gmail），彻底消除 Foxmail 长期缓存 `198.18.x.x` 假地址导致的连接失效与握手超时。

## 2026-12-14 09:36 UTC+8 · tun-metacubex-v4.js v4.1.1

- 补齐 Claude / Anthropic 全套防风控分流规则，保留精细分流边界避免误伤外网常规站点：
  - `AI_SUFFIX_DOMAINS` 新增 Claude 专属域：`anthropic.com.cdn.cloudflare.net`、`anthropic.auth0.com`、`servd-anthropic-website.b-cdn.net`、`anthropic-com.ghost.io` 及 Claude 网页端 US5 遥测域 `browser-intake-us5-datadoghq.com`（普通 US1 的 `browser-intake-datadoghq.com` 仍走 `⚡ Proxy`）。
  - `AI_IP_CIDRS` 补齐 `34.8.0.0/16` 与 `153.61.208.0/20`（均带 `no-resolve`，与既有的 `160.79.104.0/21`、`153.61.224.0/22` 覆盖 Anthropic AS399358 及托管 IPv4 段，无需桌面端额外依赖 `GeoLite2-ASN.mmdb`）。
  - `ANTHROPIC_IPV6_REJECT_RULES` 将原两个 `/48` 子段升级为完整 `IP-CIDR6,2607:6bc0::/32,REJECT,no-resolve`，彻底阻断 Anthropic 全段 IPv6 绕行。
  - `RESIDENTIAL_SUFFIX_DOMAINS` 补齐 `yoti.com`（同类 KYC 身份验证）及 `intercomassets.com`、`intercom-messenger.com`（补全 Intercom 静态资源域）。

## 2026-12-10 23:28 UTC+8 · tun-metacubex-v4.js v4.1.0

- 出口策略组全面升级为三轨解耦架构（共 10 个全英文策略组），清晰分离自建 VPS、静态 IP 代理链与机场家宽/原生直出：
  - 新增 **`🖥️ VPS`** 独立分组：仅收录 `VPS_URLS` 与自建 VPS 节点，绝不混入机场节点。
  - 新增 **`🏡 IP Proxy`** 静态 IP / ISP 链式代理组：收录 `IP_PROXIES`（及内联 Oxylabs/Webshare），统一绑定 `dialer-proxy: 🔗 Relay`。
  - 重构 **`🏠 Residential`** 为机场家宽 / 住宅 / 原生直出组：自动汇总当前订阅 + `RELAY_URLS` 全部机场中含 `住宅 / 家宽 / 家寬 / 家庭 / 原生 / Residential / Homeport / ISP` 的节点（排除 `^🏠` 静态 IP 与信息公告），同时在顶部保留 `🖥️ VPS` / `🏡 IP Proxy` 快捷跟随防风控/支付出口分裂。
  - 升级 **`🔗 Relay`** 为可切换前置跳板组（`type: select`）：默认首位 **`⚡ Relay-Auto`**（原跨机场 `≤1x` 最低延迟自动测速池），支持随时手动切到 **`🖥️ VPS`** 用自建服务器做静态 IP 的前置跳板。
  - 业务组（`🤖 AI`、`🌐 Google`、`📧 Foxmail`）选项统一精简为 `🖥️ VPS`、`🏡 IP Proxy`、`🏠 Residential`、`⚡ Proxy`。

## 2026-12-10 16:10 UTC+8 · tun-metacubex-v4.js v4.0.5

- 补齐 Croli 桌面端全套进程、服务域名及 Clerk 认证风控域名，解决 Croli SSO 登录回调与 Cloudflare/Clerk 验证出口不一致导致的白屏/登录失败：
  - `AI_PROCESSES` 新增 `Croli.exe`、`croli-server.exe`、`croli-cli.exe`、`croli-mcp.exe`、`croli-computer-helper.exe`（走 `🤖 AI`）。
  - `AI_SUFFIX_DOMAINS` 新增 `croli.net`（覆盖主站、`accounts.croli.net`、`clerk.croli.net` 等全量回调与 API 子域，走 `🤖 AI`）。
  - `RESIDENTIAL_SUFFIX_DOMAINS` 新增 `clerk.com`、`clerk.accounts.dev`（覆盖 `*.client.protect.clerk.com` 等 Clerk 反机器人风控验证域名，与既有的 `challenges.cloudflare.com` 统一走 `🏠 Residential`）。

## 2026-12-10 00:02 UTC+8 · tun-metacubex-v4.js v4.0.4

- 强化信息类/公告类/占位符节点隐藏过滤（`NODE_FILTER` 与 `RELAY_EXCLUDE`）：
  - 补齐 `续费/續費`、`短地址`、`已用`、`长期有效`、`使用前`、`无法使用`、`重新导入`、`请切换`、`卡顿`、`稳定性`、`普通节点`、`不保证`、`延迟`、`无脑`、`更新/公告/通知/维护/群组/频道` 及不可见占位符 `ㅤ`（U+3164，拦截 `🇦🇶 ㅤㅤ` 等纯图标空行节点），彻底从所有策略组中隐藏，同时不误伤 `[南极洲]₁`、高倍率或测试中正常节点。

## 2026-12-09 23:58 UTC+8 · tun-metacubex-v4.js v4.0.3

- 优化 `🚀 Auto` 自动测速防抖与稳定性，避免延迟小幅波动导致节点频繁切换：
  - 将 `interval` 从 `300`（5 分钟）调整为 `1800`（30 分钟），`tolerance` 从 `50` 提高至 `150`（ms）；仅当其他节点明显更快（>150ms）或当前节点不可用时才自动切换。

## 2026-12-09 09:55 UTC+8 · tun-metacubex-v4.js v4.0.2

- 为日常主组 `⚡ Proxy` 新增自动选择最快节点能力：
  - 新增 `🚀 Auto` 策略组（`type: url-test`，`interval: 300`，`tolerance: 50`，`lazy: true`），与 `⚡ Proxy` 保持完全一致的节点池与过滤规则（仅含当前订阅机场节点，排除公告/流量信息节点，并严格隔离自建 VPS、`RELAY_URLS` 与 `🏠` 静态住宅节点）。
  - 将 `🚀 Auto` 设为 `⚡ Proxy` 的第 1 顺位默认选项，默认自动选择延迟最低的最快节点，同时保留在 `⚡ Proxy` 中随时手动切换具体节点的能力（共 7 个策略组）。

## 2026-12-08 16:46 UTC+8 · tun-metacubex-v4.js v4.0.1

- 补齐 Mira 改名进程、Codex 新子进程及 OpenAI/Anthropic 灰度风控域名，消除经由本地网关（如 `magpie.exe`）转发时的同账号出口分裂风险：
  - `AI_PROCESSES` 新增 `Mira.exe`（保留 `Mirasim.exe` 兼容旧版）、`codex-code-mode-host.exe`、`codex-computer-use-swift.exe`；维持 `magpie.exe` 不入 `AI_PROCESSES` 防误伤国内模型与大包更新。
  - `AI_SUFFIX_DOMAINS` 新增 `featuregates.org`、`statsigapi.net`、`statsig.com`，确保未入进程规则的本地网关转发 OpenAI / Anthropic 灰度与风控遥测请求时仍与主 API 走同一 `🤖 AI` 出口。

## 2026-12-05 10:16 UTC+8 · tun-metacubex-v4.js v4.0.0（第四代发布）

- 延续 V1 → V2 → V3 按代分文件惯例，正式发布第四代主维护脚本 **`mihomo/tun-metacubex-v4.js`（v4.0.0）**；旧 `mihomo/tun-metacubex-v3.js` 冻结在 v3.3.6 留存。
- 第四代核心升级（跨平台免填 DNS + 本地自动合并免重填）：
  - 继承 V3 全部 6 组静态住宅链式代理与 `🔗 Relay` 自动容灾能力，并固化 macOS / Windows 跨平台 TUN DNS 自动解耦（国内公网与 `direct-nameserver` 走阿里/腾讯 DoH，仅公司/局域网保留 `system` 并启用 `direct-nameserver-follow-policy: true`，自动补齐 `tun.auto-route` 与 `tun.dns-hijack`）。
  - 配套本地私有配置自动合并工具（`mihomo/local-secrets.json` + `build-local-script.mjs` / `build-local-script.cmd` → `mihomo/tun-metacubex-v4.local.js`），一次填写私有参数后随 Synology Drive 同步至多端，升级规则脚本不再手工备份/粘贴账密。
- 公开镜像同步工作流（`.github/workflows/sync-public.yml`）、`README.md`、`.github/public-readme.md`、`docs/USAGE-GUIDE.md` 与单测（74 项）同步切换至 `tun-metacubex-v4.js`。

## 2026-12-04 21:35 UTC+8 · tun-metacubex-v3.js v3.3.6

- 修复 macOS Bettbox 开启 TUN 后因 `system` DNS 读空导致「获取不到 DNS IP / 直连断网」的问题，实现**家里 / 公司零手填全自动兼容**：
  - 将 `dns.direct-nameserver` 及 `nameserver-policy` 中的中国公网域名（`rule-set:direct`、`+.cn`）与国内邮箱统一改为阿里 / 腾讯加密 DoH（`https://223.5.5.5/dns-query`、`https://1.12.12.12/dns-query`），不再依赖 `system` DNS，且清理 `main()` 遗留的 `geosite:cn` 键。
  - 将 `dns.direct-nameserver-follow-policy` 设为 `true`，使 `COMPANY_DOMAINS` 与 `+.lan` / `+.local` / `+.home.arpa` / `+.internal` 继续通过 `nameserver-policy` 走 `system` 自动跟随当前网络（公司/家里免手填内网 DNS IP），其余国内直连全部走加密 DoH。
  - 在 `config.tun` 未显式设置时自动补齐 `auto-route: true` 与 `dns-hijack: ["any:53", "tcp://any:53"]`（保留客户端已有自定义配置）。

## 2026-12-03 09:50 UTC+8 · tun-metacubex-v3.js v3.3.5

- 一次性全量扩充主流编程 Agent、并行多 Agent 编排工作台、AI 原生 IDE 与桌面客户端规则至 `🤖 AI`（消除上游 `category-ai-!cn` 未收录盲区）：
  - `AI_PROCESSES` 新增：`Alma.exe`、`alma-server.exe`、`alma.exe`、`Herdr.exe`、`herdr.exe`、`copilot.exe`、`Perplexity.exe`、`paseo.exe`、`Nimbalyst.exe`、`Crystal.exe`、`Superset.exe`、`Paradev.exe`、`Conductor.exe`、`Claudia.exe`、`Opcode.exe`、`Kiro.exe`、`PearAI.exe`、`Void.exe`、`Aide.exe`、`warp.exe`、`Warp.exe`、`GooseDesktop.exe`、`goose.exe`、`goosed.exe`、`amp.exe`、`droid.exe`、`kilo.exe`、`aider.exe`、`crush.exe`、`plandex.exe`、`codebuff.exe`、`ChatWise.exe`、`chatwise.exe`、`Chatbox.exe`（刻意排除 `magpie.exe`、`ollama.exe`、`LM Studio.exe`、`Code.exe`、`node.exe`、`lark-cli.exe` 以防更新包/本地大模型耗尽 VPS 流量或影响国内飞书直连）。
  - `AI_EXACT_DOMAINS` 新增 Alma 官方 Worker 中继域名 `alma-relay.yetoneful.workers.dev`。
  - `AI_SUFFIX_DOMAINS` 新增 70+ 个主流 Agent / AI IDE / 云沙盒 / MCP 与检索服务域名后缀（涵盖 `alma.now`、`herdr.dev`、`yansu.app`、`models.dev`、`nimbalyst.com`、`crystl.dev`、`vibekanban.com`、`superset.sh`、`paradev.io`、`conductor.build`、`agentsroom.dev`、`codeagentswarm.com`、`terragonlabs.com`、`kiro.dev`、`ampcode.com`、`sourcegraph.com`、`augmentcode.com`、`factory.ai`、`f7i.ai`、`cline.bot`、`roocode.com`、`kilo.ai`、`continue.dev`、`supermaven.com`、`tabnine.com`、`qodo.ai`、`codium.ai`、`blackbox.ai`、`warp.dev`、`pearai.app`、`trypear.ai`、`voideditor.com`、`aide.dev`、`trae.ai`、`codebuff.com`、`aider.chat`、`plandex.ai`、`openhands.dev`、`all-hands.dev`、`pieces.app`、`v0.dev`、`v0.app`、`bolt.new`、`lovable.dev`、`replit.com`、`replit.dev`、`manus.im`、`genspark.ai`、`smithery.ai`、`glama.ai`、`composio.dev`、`e2b.dev`、`daytona.io`、`browserbase.com`、`exa.ai`、`tavily.com`、`firecrawl.dev`、`chatwise.app`、`chatboxai.app`、`cherry-ai.com`、`lobehub.com`、`lobechat.com`、`typingmind.com`、`monica.im`、`msty.app`、`jan.ai`、`anythingllm.com`、`cerebras.ai`、`sambanova.ai`、`deepinfra.com`、`baseten.co`、`fal.ai`）。

## 2026-12-02 14:05 UTC+8 · tun-metacubex-v3.js v3.3.4

- `AI_PROCESSES` 补齐桌面编程与 AI Agent 全套独立进程（方案 B 整应用同出口）：新增 `T3 Code (Beta).exe`、`T3 Code.exe`、`星尘.exe`、`claude.exe`、`codex-command-runner.exe`、`Cursor.exe`、`cursor-tunnel.exe`、`Devin.exe`、`devin.exe`、`Windsurf.exe`、`language_server_windows_x64.exe`、`OpenCode.exe`、`opencode-cli.exe`、`opencode.exe`、`Orca.exe`、`orca.exe`、`Paseo.exe`、`Hermes.exe`、`Mirasim.exe`、`Grok Bot.exe`、`Zed.exe`，统一走 `🤖 AI`（内网私网、公司域名与自建 VPS 直连仍优先；依赖飞书国内接口的 `Deva.exe` 保持不强制全局劫持）。
- `GOOGLE_PROCESSES` 补齐 Google Antigravity 桌面与 CLI 进程：`Antigravity.exe`、`Antigravity IDE.exe`、`agy.exe`、`language_server.exe` 统一走 `🌐 Google`（默认跟随 `🤖 AI`），同时保留前置的 `play.googleapis.com` 进程拒绝规则。
- `AI_SUFFIX_DOMAINS` 同步新增编程 Agent 专属服务域名后缀：`t3.codes`、`t3.chat`、`devin.ai`、`devinenterprise.com`、`cognition.ai`、`opencode.ai`、`orca.dev`、`onorca.dev`、`stably.ai`、`paseo.sh`、`zed.dev`、`nousresearch.com`、`mirasim.ai`（与 `Shadowrocket/cy.conf v6.17` 对齐）。

## 2026-11-27 11:40 UTC+8 · tun-metacubex-v3.js v3.3.3

- 新增 `TUN_ROUTE_EXCLUDE_CIDRS`（`192.168.137.0/24`）：在 `config.tun["route-exclude-address"]` 中自动合并排除 Windows 移动热点（ICS）固定网段（同时保留客户端原有的排除网段配置），并在 `config.rules` 显式补充 `IP-CIDR,192.168.137.0/24,DIRECT,no-resolve`，避免开启 TUN `strict-route` 时拦截热点客户端 DHCP 获取 IP 及局域网通信。

## 2026-11-25 13:47 UTC+8 · tun-metacubex-v3.js v3.3.2

- 新增 `PLAY_GOOGLEAPIS_PROCESS_REJECT_RULES`：拒绝 `language_server.exe`、`agy.exe` 访问 `play.googleapis.com`，置于 Anthropic IPv6 拒绝规则之后、`googleQuicRule()` 与进程分流规则之前。

## 2026-11-24 17:35 UTC+8 · tun-metacubex-v3.js v3.3.1

- 新增 `RELAY_EXTRA_EXCLUDE = ""` 可选常量（仓库保持为空），支持按正则快速拉黑体检发现的不支持二次代理转发的个别中转节点（如 `"台湾C|日本C"`），无需修改内置 `RELAY_EXCLUDE`。

## 2026-11-24 16:22 UTC+8 · tun-metacubex-v3.js v3.3.0

- 精简为 6 个策略组：移除多余的 `⚡ Relay-Auto` 嵌套层，直接将 `🔗 Relay` 设为 `type: url-test`（每 180 秒自动测速 + 30ms 防抖 + 超时自动切换，汇集当前订阅与 `RELAY_URLS` 中 `≤1x` 节点）。
- `IP_PROXIES` 默认协议从 `socks5` 升级为 `http`（`HTTP CONNECT` 将认证合并到首包，省去 2 次跨国握手 RTT，实测冷建连提速 40%～3x；如需 SOCKS5 仍可通过对象格式显式指定 `type: "socks5"`）。

## 2026-11-24 15:02 UTC+8 · tun-metacubex-v3.js v3.2.1

- 修复 `🔗 Relay` 中未显示 `⚡ Relay-Auto` 与 `⚡ Proxy` 的问题：mihomo 内核的 `filter` / `exclude-filter` 会同时过滤显式 `proxies` 列表，`🔗 Relay` 的 `filter` 现显式放行 `^⚡ (Relay-Auto|Proxy)$|^DIRECT$` 且从 `RELAY_EXCLUDE` 移除 `^⚡`，确保 `⚡ Relay-Auto` 固定排在第 1 默认项、不再因过滤被剔除而回退到 `DIRECT`。
- 当没有任何匹配的候选跳板节点与 `RELAY_URLS` 时，`⚡ Relay-Auto` 回退 `proxies: [⚡ Proxy]` 时不再附带 `filter`，防止空配置下连回退项也被过滤。

## 2026-11-24 13:40 UTC+8 · tun-metacubex-v3.js v3.2.0

- 新增 `⚡ Relay-Auto` 前置中转自动最低延迟组（`type: url-test`，`interval: 180`，`tolerance: 30`），并将 `🔗 Relay` 默认首选项设为 `⚡ Relay-Auto`（保留手动切换具体节点、`⚡ Proxy` 或 `DIRECT` 的能力，共 7 个策略组）。第 1 跳机场节点超时或高延迟时自动无感切换至下一个最低延迟节点，第 2 跳住宅落地出口 IP 保持恒定不变。
- 新增 `RELAY_URLS = []` 跨机场中转订阅池数组（仅在本机脚本副本填写，仓库保持为空）：自动创建 `my-relay-1…N` provider 并仅汇入 `⚡ Relay-Auto` 与 `🔗 Relay` 参与跨机场自动选路与容灾切换，与日常主组 `⚡ Proxy` 及各业务组严格隔离。
- 升级 `RELAY_FILTER` 与 `RELAY_EXCLUDE`（纯 Go RE2 语法）：支持英文地区名（`Japan`、`United States`、`Singapore`、`Taiwan`、`Korea`），并精准排除 `>1` 倍率节点（`X5`、`X1.5`、`3x`、`｜x2`、`原生IPx2`、`2倍` 等，保留 `X0.5`、`0.7倍`、`1x`、`x1`）、机场家宽/家庭慢节点及公告节点，防止后台自动测速误选高倍率节点消耗流量。

## 2026-11-24 12:45 UTC+8 · tun-metacubex-v3.js v3.1.0

- 策略组名称全部统一为专业英文（共 6 个纯手选 `select` 组）：`⚡ 节点选择` → `⚡ Proxy`、`🏠 住宅出口` → `🏠 Residential`、`HP_Relay` → `🔗 Relay`，保留 `📧 Foxmail`、`🤖 AI`、`🌐 Google`。
- 静态住宅 / ISP 代理参数去品牌化：`WEBSHARE_PROXIES` 重命名为 `IP_PROXIES`（支持 Oxylabs、Webshare 等任意 SOCKS5/HTTP 住宅代理），解析函数改为 `cyParseIpProxies`，未指定自定义名称时的默认节点前缀改为 `🏠 ISP-序号 (服务器)`；内联 VPS 节点匹配正则扩展 `Oxylabs|ISP`。
- `CUSTOM_RULES` 新增 `DOMAIN-SUFFIX,oxylabs.io,⚡ Proxy`（与 `brightdata.com` 一致走主代理组），避免指纹浏览器或命令行连接 `disp.oxylabs.io` 接入点时误入住宅组产生双层套娃。

## 2026-11-19 17:25 UTC+8 · tun-metacubex-v3.js v3.0.8

- 从 `🤖 AI` 精确域名中移出 `js.stripe.com` 与 `r.stripe.com`，整套 Stripe 域名（`stripe.com`、`stripe.network`、`stripecdn.com`）统一归口到「🏠 住宅出口」，避免 `🤖 AI` 与「🏠 住宅出口」选择不同节点时 Stripe 自身 IP 分裂或受限节点波及其他网站的 Stripe 付款。

## 2026-11-19 17:00 UTC+8 · tun-metacubex-v3.js v3.0.7

- 「🏠 住宅出口」自动纳入当前订阅中名称含 `住宅|家宽|家寬|家庭` 的节点（排除到期/流量等信息节点与 `稳定性`/`普通节点` 公告节点，不混入机房原生 IP）。`🤖 AI`、`📧 Foxmail`、`🌐 Google` 候选列表保持不变，需要与支付/风控共用同一家宽 IP 时在对应组选择跟随「🏠 住宅出口」即可。

## 2026-11-19 15:20 UTC+8 · tun-metacubex-v3.js v3.0.6

- ChatGPT 付款表单使用的 `js.stripe.com` 按完整主机名走「🤖 AI」。现有 `r.stripe.com` 精确规则继续走 AI，其他 Stripe 域名沿用现有住宅出口规则。

## 2026-11-19 12:46 UTC+8 · v1.0.1 / v2.0.1 / v3.0.4

- Claude 主域继续按后缀分流。七个指定第三方入口按完整主机名匹配到「🤖 AI」，优先于通用 Google、住宅出口和遥测规则。

## 2026-11-19 09:54 UTC+8：版本号按代重排 V1/V2；三代均支持 RackNerd SSH 走主代理

- 版本号重排（按"粘贴 VPS 的方式"划分代际）：第一代（`VPS_URL`～`VPS_URL_4` 四常量，最多四台）重编为 **V1 代 v1.0.0**（原 v9.16 / v1.29）；第二代（`VPS_URLS` 数组，台数不限，`-v2` 文件）重编为 **V2 代 v2.0.0**（原 v1.1.1，文件名 `-v2` 与版本号对齐）；第三代 `-v3` 文件保持 v3.x 序列不变。
- RackNerd SSH 例外（三代全部）：新增 `CY_RACKNERD_SSH_MATCH`，`AND,((IP-CIDR,192.3.153.152/32,no-resolve),(DST-PORT,22))` 与 216.36.82.250 相同置于直连规则之前——SSH/SCP 到 RackNerd 改走「⚡ 节点选择」，其余流量仍直连；替代此前"含 SSH 直连，经机场节点连接会被断开"的设定，如经节点连接不稳可移除。
- 验证：65 项测试通过（含 RC port22 → PROXY / 无 UDP 时 REJECT 断言）；mihomo v1.19.13 原生语法检查 15 份脚本 × 0/1/2/4 条订阅共 60 份配置。

## 2026-11-18 12:20 UTC+8：纯遥测域名移出住宅链（第三代 v3.0.1 → v3.0.2）

- 五份 `*-v3.js` v3.0.1 → **v3.0.2**：新增 `TELEMETRY_SUFFIX_DOMAINS`（`sentry.io`、`datadoghq.com`、`browser-intake-datadoghq.com`、`growthbook.io`、`usefathom.com`、`segment.io`），六个纯遥测/统计域名从「🏠 住宅出口」改走「⚡ 节点选择」——它们被大量外网网站嵌入，两跳住宅链（机场节点 → Webshare 住宅）会明显拖慢页面加载；规则仍置于广告拦截 reject 之前，防止开启广告拦截后脚本被拦破坏页面。Stripe / hCaptcha / reCAPTCHA / Cloudflare 验证 / Persona / Sift / Intercom 等保持住宅出口不变。第一代 / 第二代脚本不改动。
- 测试同步更新：`browser-intake-datadoghq.com` 断言改为 PROXY，新增 `sentry.io` 断言。

## 2026-11-17 22:10 UTC+8：补全 Claude / Anthropic 生态 17 个域名后缀至 AI 组

- 第三代 `*-v3.js` v3.0.0 → **v3.0.1**、第二代 `*-v2.js` v1.1.0 → **v1.1.1**、第一代 v9.15 → **v9.16**（`lite-metacubex.js` v1.28 → **v1.29**）：
- 在 `AI_SUFFIX_DOMAINS` 中补齐 Claude / Anthropic 全套 17 个域名后缀（含 `ant.dev`、`anthropic.com`、`anthropic.team`、`antspace.dev`、`chatbotclaude.com`、`clau.de`、`claude.ai`、`claude.app`、`claude.com`、`claude.dev`、`claude.new`、`claude.site`、`claudeacademy.com`、`claudemcpclient.com`、`claudemcpcontent.com`、`claudepages.dev`、`claudestudio.com`，并保留 `claudeusercontent.com`、`modelcontextprotocol.io`），统一走 `🤖 AI` 分组。

## 2026-11-17 20:35 UTC+8：第三代脚本（-v3 新文件，融合 Homeport 静态住宅 IP 链式代理）

- 新增第三代五份文件（`tun-metacubex-v3.js`、`tun-loyalsoldier-v3.js`、`sysproxy-metacubex-v3.js`、`sysproxy-loyalsoldier-v3.js`、`lite-metacubex-v3.js`），版本号统一从 **v3.0.0** 起计数；第一代与第二代（`-v2.js`）文件保持不变。
- 核心能力：参考 `0xkaka/homeport`（Fork：`ChungyuCheung/homeport`），新增 `WEBSHARE_PROXIES` 数组，支持在本机填写多个 Webshare 静态住宅代理（`"IP:端口:用户名:密码"`、`"自定义名|IP:端口:用户名:密码"` 或对象格式），自动生成绑定 `dialer-proxy: "HP_Relay"` 的 `socks5` 住宅节点（`🏠 Webshare-1 (IP)` 等）。
- 解决 VPS 单点故障痛点：通过「本机 → `HP_Relay`（机场节点前置中转）→ `🏠 Webshare-N`（静态住宅代理）→ 目标站点」链式转发，当自建 VPS 故障、失联或流量耗尽时，`📧 Foxmail`、`🤖 AI`、`🌐 Google` 与 `🏠 住宅出口` 仍能经由机场节点中转继续使用静态住宅 IP。
- 新增两个纯手选 `select` 分组（共 6 个手选组）：
  - `🏠 住宅出口`：专门接管支付、人机验证、风控与遥测域名（Stripe、Persona、hCaptcha、Cloudflare 验证、reCAPTCHA、Sentry、Datadog、GrowthBook、Fathom、Segment、SiftScience、Intercom、Webshare、IPInfo 及 Google 钱包进程），置于广告拦截 `reject` 规则之前，防止风控/遥测域名被拦截引发封号；同时作为候选组加入 `📧 Foxmail`、`🤖 AI`、`🌐 Google`。
  - `HP_Relay`：Webshare 静态住宅节点的前置中转组（`type: select`），默认首选 `⚡ 节点选择`，并筛选台/日/新/美/韩机场节点（排除香港、倍率、IPv6、信息节点与 `^🏠` 住宅节点自身），底部保留 `DIRECT` 兜底。
- 补充 Claude / Anthropic 规则：新增 `2607:6bc0::/48` 与 `2607:6bc0:11::/48` IPv6 拒绝规则、Anthropic AS399358 IPv4 段 `160.79.104.0/21`（无需额外 GeoASN 库）、`clau.de` / `claudemcpcontent.com` / `modelcontextprotocol.io` 后缀及移动端进程名。
- UDP 与防环路加固：`cyProtectProxyRules` 同步覆盖 `🏠 住宅出口`（阻断 QUIC UDP 443 并拒绝不支持 UDP 的回落）；主组与 `HP_Relay` 自动排除 `^🏠` 节点，防止链式代理自引用环路；仓库模板中 `VPS_URLS` 与 `WEBSHARE_PROXIES` 均保持为空 `[]`。
- 验证：64 项单测全部通过，覆盖三代共 15 份脚本。

## 2026-11-16：旧版对齐第二代，业务组不再按名称筛选 VPS 节点

- 旧版五份文件 v9.14 → **v9.15**、lite v1.27 → **v1.28**：与第二代 v1.1.0 行为对齐——邮件/AI/Google 业务组直接纳入 VPS 订阅 provider 的**全部节点**（仅排除信息节点），不再套名称正则；机场自带 provider 不再进入业务组。
- 名称正则只保留用于当前订阅自带节点的匹配；旧版填写方式不变（`VPS_URL`～`VPS_URL_4` 四常量，最多四台）。
- 两代脚本至此行为一致，仅填写格式不同（旧版四常量 / 第二代 `VPS_URLS` 数组，任意台数）。
- 验证：45 项测试通过（两代统一断言：业务组仅引用 VPS provider、无名称筛选、信息节点排除保留）；mihomo v1.19.13 原生语法检查 10 份脚本 × 0/1/2/4 条订阅共 40 份配置。

## 2026-11-15：第二代 v1.1.0，业务组不再按名称筛选 VPS 节点

- 五份 `-v2` 脚本 v1.0.0 → v1.1.0：邮件/AI/Google 业务组直接纳入 `VPS_URLS` 各订阅 provider 的**全部节点**，不再套名称正则；仅保留信息节点排除（到期/流量/官网等）。VPS 节点改名或重建订阅后无需再改筛选。
- 名称正则（含 `VPS_EXTRA_FILTER`）只用于当前订阅自带节点的匹配：激活某张 VPS 订阅卡片时其内联节点按名称进入业务组；机场订阅的内联节点不进业务组。
- 主组隔离、纯手选、无自动切换、UDP 保护等行为不变；旧版五个文件（v9.14 / v1.27）保持原名称筛选行为。
- 验证：45 项测试通过（新增 v2 无名称筛选、业务组仅引用 VPS provider、信息节点排除保留等断言）；mihomo v1.19.13 原生语法检查 10 份脚本 × 0/1/2/4 条订阅共 40 份配置。

## 2026-11-13（二）：第二代脚本（-v2 新文件，VPS_URLS 数组）

- 填写方式重大变更且与旧格式不兼容：自建 VPS 订阅合并为一个 `VPS_URLS` 数组（一行一条，10 台亦支持），provider 按填写顺序自动编号 `my-vps-1…N`；新增可选 `VPS_EXTRA_FILTER`，按正则追加匹配不规则节点名。
- 因填写格式不兼容，以**新文件、新链接**发布第二代：`tun-metacubex-v2.js` 等，五份统一从 **v1.0.0** 起独立计数；旧版五个文件保持 **v9.14 / v1.27** 与原链接不变，可继续使用。
- 版本号：第二代从 v1.0.0 独立计数，与旧版 v9.x / v1.x 序列互不影响，两代靠文件名 `-v2` 区分（初版曾短暂标为 v10.0 / v2.0，已更正）。
- 迁移：旧版 `VPS_URL`→数组第 1 行、`VPS_URL_2`→第 2 行，依此类推；本机已自动迁移。远程更新 v2 脚本后，把另存清单一次粘贴回数组即可。
- v2 清理：移除依赖旧 VPS_URL 声明的补组分支；`sysproxy-loyalsoldier-v2` 的 Foxmail/Gmail 规则补推保留（其 main 不生成这些规则），改为按需触发。
- 验证：45 项测试通过，覆盖新旧两代共 10 份脚本（16 种订阅组合、扩展过滤断言、guard 实现一致）；mihomo v1.19.13 原生语法检查 10 份脚本 × 0/1/2/4 条订阅共 40 份配置。

## 2026-11-13：RackNerd 直出与多协议节点加入手选组

- 四份完整版 v9.14、lite v1.27：新增 VPS_URL_3 / VPS_URL_4，最多加载四份 Clash/mihomo 订阅，所有真实地址仅在客户端本地填写。
- Foxmail、AI、Google 新增匹配 XUI-Direct，以及 WARP / VPNGate / Direct 的 Reality、Hy2 六个节点；保留 NovixLink / Webshare 候选。名称精确匹配新增节点，不引入 XUI-WARP 或无关机场节点。
- 四份专用 provider 均与主机场组隔离，业务组保持 select；健康检查不自动切换选择，WARP / VPNGate 上游出口可能变化。
- RackNerd 的 base64 `/sub` 在 mihomo 中使用同目录对应的 `clash.yaml`；只取 provider 节点，不导入订阅中的自动回退组。
- 验证：25 项测试通过，包括五份脚本的四订阅共 16 种填写组合，以及 mihomo v1.19.13 对 30 份生成配置的原生语法检查；订阅实际节点名称已核对，连通性与客户端加载结果另行验证。

## 2026-11-11 20:10 UTC+8：双 VPS 订阅与纯手动选择

- 四份完整版 v9.13、lite v1.26：移除 VPS 自动回退组；邮件、AI 纯 select，Google 可手选具体节点或跟随 AI。节点不可用时不自动回退到其他 VPS。
- 新增 VPS_URL_2 / my-vps-2；两条订阅只在客户端本地填写，仓库均为空。主组排除两个专用 provider，业务组可筛选两份 provider 的 NovixLink / Webshare 节点；仅填第二条也支持。
- 业务组保留手动跟随主组选项。provider 健康检查仅记录状态，不会改变手动选择；实际出口地址由节点上游决定。
- 回归测试更新为四组纯手选、双 provider、机场 provider 隔离与 Google 跟随 AI；保留 UDP 保护与 VPS SSH 直连检查。
- 验证：25 项测试全部通过，原生 mihomo v1.19.13 覆盖五份脚本 × 两个订阅各自留空/已填共 20 份配置；第二条独立填写与双订阅均已覆盖。测试 provider 使用本地 inline 数据，不代表真实服务可用。

## 2026-11-11 18:00 UTC+8：NovixLink / Webshare 手选与自动回退

- 四份完整版 v9.12、lite v1.25：最终邮件、AI、Google 均为独立 select 组，展示当前配置内名称含 NovixLink / Webshare 的节点（忽略大小写、排除信息节点）、共用的 VPS 自动回退组，以及主组。
- 当前配置的 proxy-providers 通过 use + filter 动态引入；自动组空候选用 REJECT，避免隐式 DIRECT。无本地匹配且无 provider 时保持跟随主组。有 provider 但筛选为空时可手选主组。
- 独立订阅卡片不会自动合并；同时使用两台 VPS 需要在客户端本机合并订阅或配置两个 provider。原 VPS_URL 保留兼容且仓库保持为空，不保存真实订阅。
- 25 项测试全部通过，包含五份脚本与 VPS_URL 留空/已填共十份配置的 mihomo v1.19.13 原生检查；新增节点名称、信息节点排除、手选独立性、空配置与 provider 筛选断言。连通性仍需客户端实测。

## 2026-11-11 17:00 UTC+8：RackNerd VPS 直连

- 四份完整脚本 `v9.11`、简约版 `v1.24`：统一加固段新增 `IP-CIDR,192.3.153.152/32,DIRECT,no-resolve`，位于自建 VPS 直连之后、大航海面板之前，包含 SSH(22)。旧规则过滤正则同步加入该 IP，避免订阅自带的同 IP 规则重复。
- 原因：TUN 模式下该 IP 落入 MATCH 走机场节点，TCP 建立后立即被关闭、收不到 SSH banner；绕过 TUN 直连可收到 `SSH-2.0-OpenSSH_9.9`。
- 216.36.82.250 的 SSH 例外保持不变：其 22 端口经节点失败的原因是该 VPS 流量已用完，不属规则问题。
- 回归测试新增 RackNerd TCP 22 / UDP 直连与规则顺序断言，并覆盖 Shadowrocket 与 iPhone Clash 静态配置。

## 2026-11-11 13:49 UTC+8：代理 UDP 防直连回落与 QUIC 保护

- 四份完整脚本 `v9.10`、简约版 `v1.23`：最终规则生成后统一为主代理、邮件、AI、Google 四种代理策略添加保护，原规则顺序、分组、DNS、订阅参数及仓库中留空的 `VPS_URL` 保持。
- 在每条代理规则前以相同匹配条件拒绝 UDP 443，覆盖 OpenAI 等非 Google 目的地，促使支持回退的应用使用 TCP；不对全部流量前置 UDP 443 拦截，先命中的公司/内网/国内 DIRECT 保持。
- 每条代理规则后添加同条件 UDP REJECT，防止节点不支持 UDP 时被内核跳过，继而命中后续 DIRECT 或其他代理出口；最终 MATCH 后同样有 UDP REJECT。其他端口的 UDP 在所选节点支持时保持代理，不支持时拒绝。
- IP 与规则集逻辑子条件保留 `no-resolve`。原 Google QUIC 前置拒绝、STUN 代理/拒绝后备保留。系统代理版仍不能保护没有进入内核的 UDP；全局直连与主动选择 DIRECT 不在此保护范围。
- 核对 Shadowrocket `cy.conf v5.32` 与 `cy-simple.conf v1.26`，两者已有 `block-quic = all-proxy` 和 `udp-policy-not-supported-behaviour = REJECT`，无需修改或升版。
- 新增无依赖回归测试：`node --test mihomo/tests/udp-guard.test.cjs`，覆盖五份脚本、VPS 已填/留空、TCP/QUIC/其他 UDP、规则级拒绝、明确直连优先、SSH 例外、STUN 与 no-resolve。客户端实际出口与浏览器回退耗时仍需实机确认。
- 验证：18 项测试通过；包含 mihomo v1.19.13 对五份脚本、VPS 已填/留空共 10 份生成配置的原生语法检查（远程 provider 换为本地 inline 测试数据，DNS/TUN 关闭，不代表订阅及实机连通性验证）。另与 Git 修改前版本对比，原规则相对顺序、DNS、策略组和 provider 参数未变。
- 行为依据：[mihomo tunnel/tunnel.go](https://github.com/MetaCubeX/mihomo/blob/Meta/tunnel/tunnel.go) 中的 UDP `SupportUDP()` 检查与无命中默认 DIRECT；截图本身不能证明节点能力或请求已到达目标服务。

## 2026-11-11 10:00 UTC+8：补充 ambersearch.de

- 四份完整脚本 `v9.9`、简约版 `v1.22`：将 `ambersearch.de` 加入本地 AI 后缀列表，主域名及全部子域名走原 `🤖 AI` 分组；保留 `amber.de`、`exaone.ai` 及其他分流设置。

## 2026-11-10 23:48 UTC+8：补充 amber.de 与 exaone.ai 本地 AI 后缀规则

- 四份完整脚本 `v9.8`、简约版 `v1.21`：MetaCubeX `category-ai-!cn` 暂未收录 `amber.de` 与 `exaone.ai`，已在 `AI_SUFFIX_DOMAINS` 中补充这两个域名后缀，统一走 `🤖 AI` 分组（优先于通用外网与广告拦截规则）。

## 2026-11-10 00:57 UTC+8：Gemini 移动端规则与 Google QUIC 优先级

- 四份完整脚本 `v9.7`、简约版 `v1.20`：补齐 Bard、移动端语音、Play/API、共享账号鉴权与图片/静态资源显式规则，统一走 `🌐 Google`。新增共享 OAuth Token 与登录静态资源接口；不使用宽泛关键字或为域名追加 no-resolve。
- 完整版中上述关键共享接口前移到广告拦截之前；普通 Google 域名仍保留原广告优先级。原有 Google 后缀已经覆盖用户清单，本次加固显式优先级，不将无法使用归因于已证实的域名漏配。
- Google 常用后缀的 UDP 443 限制前置至独立进程规则之前，并补入 lite；仅拒绝匹配的 QUIC 流量，TCP/HTTP2/gRPC、其他域名 UDP 与 STUN 规则保持。Google 分组、VPS 订阅和 DNS 设置不变。
- 本地验证生成配置及规则优先级；iOS/Android 的实际出口、账号可用性和 Live 通话仍待实机验证。

## 2026-11-09 15:27 UTC+8：Google 公司出口可手动切换

- Google / YouTube / Gemini 共用新增 `🌐 Google` 选择组，初始首选原 `🤖 AI`；本机已配置 VPS 时默认走 VPS，仓库的 `VPS_URL` 保持为空。
- 可在公司组选择主代理或其他节点，切换 Google 出口时其他 AI 与邮件仍使用原组。Gemini 主程序和辅助进程统一进入 Google 组。
- MetaCubeX google / google-deepmind / youtube 分类与本地兜底配合，Google AI 分类先于宽泛 AI 分类；完整脚本的普通 Google 兜底保留原广告拦截优先级。
- 其他 AI（含 Grok）、邮件、公司/国内明确直连、DNS 和 WebRTC/QUIC 设计保持。邮件、明确直连与其他独立进程仍是优先例外；纯 IP、未收录域名和已建立连接需在客户端另行验证。

## 2026-11-09：Google 全域名统一固定 VPS 出口（客户端待实测）

- 版本：四份完整脚本 `v9.5`；`lite-metacubex.js v1.18`。头部最后更新时间统一为 `2026-11-09 12:21 UTC+8`。
- 补齐已合并 Google 分流改动遗漏的版本号、时间与 README 说明；本次不再修改运行逻辑，仓库中的五处 `VPS_URL` 均为空。
- `tun-metacubex.js`、`sysproxy-metacubex.js`、`lite-metacubex.js`：引入 MetaCubeX 完整 `geosite/google.mrs`，独立 `google-vps` 缓存，Google 流量统一走现有 `🤖 AI` 组（已设置 `VPS_URL` 时走自建 VPS）。
- `tun-loyalsoldier.js`、`sysproxy-loyalsoldier.js`：以 MetaCubeX `geosite/google.yaml` 代替仅覆盖 Google 中国子集的 Loyalsoldier `google.txt`，同样转发到 `🤖 AI`。
- 完整版脚本将本地 Google/YouTube 常见域名兜底改为 `🤖 AI`，并放到原有 `reject` 广告规则后，尽量保留广告拦截优先级。
- Foxmail IMAP/SMTP 独立组、公司/国内邮箱直连、DNS、WebRTC/QUIC、其他网站手动选择组保持原有设计。
- 尚需客户端实机验证：主代理切换后核查 `accounts.google.com`、`mail.google.com`、`clients4.google.com`、`imap.gmail.com` 和 `smtp.gmail.com` 的实际策略与出口；不同协议须确保同一公网 IP。

本目录的更新历史统一记录于此。脚本内仅保留当前版本、最后更新时间、用途、用法及必要的行为说明。新增变更请按对应文件记录于本文件，避免再次在脚本中累积历史注释。

## 2026-11-05：更新日志迁移

- 将五个脚本的头部更新历史及代码旁原有版本／日期标记收录于本文件。
- 脚本仅整理注释，当前版本号、原最后更新时间与执行逻辑保持不变。
- 下方历史内容按原文件保留；仅有版本标记而无日期的旧记录不补造日期。历史说明不代表当前完整行为，使用时以对应脚本及仓库规则说明为准。

## lite-metacubex.js

### 版本更新记录

- 2026-11-09 15:27 UTC+8 v1.19：新增 Google/YouTube/Gemini 共用选择组，默认引用原 AI/VPS，可手动换区；其他 AI、邮件、直连和 DNS/防泄漏策略保持，`VPS_URL` 为空。
- 2026-11-09 12:21 UTC+8 v1.18：Google 完整域名规则及现有本地兜底统一走 `🤖 AI`；补齐上次合并遗漏的版本元数据。仅本机填写 `VPS_URL` 后使用自建 VPS，仓库保持为空；客户端待实测。
- 2026-11-06 v1.17：在 `AI_EXACT_DOMAINS` 中补充 `http-intake.logs.us5.datadoghq.com`，生成的精确 AI 规则优先于广告拦截及通用规则集；Claude API / Bridge / 下载 / 平台域名继续由现有后缀规则覆盖。
- 2026-11-05 v1.16: Route accounts.google.com to the AI group.
- 2026-11-05 v1.15: AI desktop process rules use the AI group before generic routing.
- 2026-11-05 v1.14：新增「🤖 AI」组（与 Foxmail 同样绑定 my-vps 订阅，留空跟随「⚡ 节点选择」）；引入 MetaCubeX 每日更新的 category-ai-!cn.mrs 规则集 + 高频 AI 静态域名。
- 2026-11-04 v1.13：Foxmail 进程规则改为 AND,((PROCESS-NAME,Foxmail.exe),(NOT,((GEOIP,CN,no-resolve)))) ：只有目标非中国 IP 才走「📧 Foxmail」，中国 IP 落到后面的 cncidr/GEOIP,CN 直连。
- 2026-11-04 v1.12：synology.me 并入 COMPANY_DOMAINS（随公司块直连、走 system DNS），排在 Foxmail 规则之前，与其他脚本一致。
- 2026-11-04 v1.11：公司域名直连与国内邮箱直连合并为一块，置于 Foxmail 规则之前（原则：中国/公司流量永远优先直连，Foxmail 只接海外邮件）。
- 2026-11-04：my-vps 订阅经「⚡ 节点选择」下载；VPS_URL 留空时 Foxmail 跟随「⚡ 节点选择」；国内邮箱（88.com/qq/163 等）直连，置于 Foxmail 规则前。
- 2026-11-04：大航海机场订阅 IP 直连（面板拒绝代理连接），紧随 VPS 规则。
- 2026-11-04：VPS 的 SSH（22 端口）走节点选择（国内直连被阻断），VPS 其余流量仍直连。
- 2026-11-04：统一 no-resolve（GEOIP,CN 及含 IP 的规则集全部加 no-resolve，不再为判断 IP 而解析域名）；头部加最后更新时间。

### 原版本／日期标记补充

保留原代码旁的版本归属及说明；相同日期的条目是同一次更新在不同实现位置的记录。

- [v1.14] 海外 AI 高频静态域名兜底（配合每日自动更新的 MetaCubeX category-ai-!cn.mrs 规则集，固定走 AI 组）
- [2026-11-04] 订阅经「⚡ 节点选择」（机场节点）下载：国内直连海外 VPS 的明文 http 常被重置（EOF）
- [v1.14] AI 服务只走自建 VPS
- [v1.14] AI 服务与 MetaCubeX category-ai-!cn 规则集走 🤖 AI
- [2026-11-03] 统一加固（所有 mihomo 脚本共用同一段，放在 main() 最后执行，覆盖前面的设置）
    1) 自建 VPS IP 直连：IP-CIDR,216.36.82.250/32,DIRECT,no-resolve 放在第 1 条规则，
       使用任何机场订阅时都能直接访问自己的 VPS（不经机场节点）。
    2) WebRTC 防泄漏：STUN/TURN 端口（3478-3481、5349、19302-19309）先走代理，
       节点不支持 UDP 时立即 REJECT，绝不回落 DIRECT（防止暴露真实公网 IP）。
    3) DNS 防泄漏，统一规则：
       - 中国域名 + 公司/内网域名 + .lan/.local → system（当前网络的系统 DNS，公司/家里自动切换，不写死 IP）
       - 其余外网域名、以及 IP 规则需要的解析 → 外网加密 DoH（Google 8.8.8.8 / Cloudflare 1.1.1.1），经代理发出
       - 删除 fallback（避免回落到明文/国内 DNS），fake-ip 模式，关闭 IPv6 解析
       - 机场节点域名用加密 DoH（阿里 / 腾讯，按 IP 写），节点必须直连才能解析，所以不走代理
    4) Foxmail 与 AI（仅桌面脚本，脚本顶部有 VPS_URL 时生效）：只走 VPS_URL 里的自建 VPS 节点；VPS_URL 留空则跟随主选择组。
- [2026-11-04] 大航海机场订阅面板 IP 直连（拒绝代理连接），紧随 VPS 规则
- [2026-11-04] VPS SSH(22) 例外：走主选择组，置于 VPS 直连规则之前
- [2026-11-04] 国内邮箱服务器直连（置于 Foxmail 进程规则之前，修 88.com 等国内邮箱添加失败）；Gmail 仍走 Foxmail 组
- [2026-11-04] 订阅经主选择组（机场节点）下载，防国内直连 VPS 时 EOF
- ---- [2026-11-04] 原则：中国/公司流量永远优先直连；Foxmail 组只接剩下的海外邮件 ----
  公司域名（COMPANY_DOMAINS/INTRANET_DOMAINS/CUSTOM_DIRECT_DOMAINS）+ 国内邮箱合并为一个 DIRECT 区块，
  固定插在 SSH 例外、VPS IP、大航海 IP 之后，Foxmail/Gmail 规则之前；后面的重复规则删除。

## sysproxy-loyalsoldier.js

### 版本更新记录

- 2026-11-09 15:27 UTC+8 v9.6：新增 Google/YouTube/Gemini 共用选择组，默认引用原 AI/VPS，可手动换区；其他 AI、邮件、直连和 DNS/防泄漏策略保持，`VPS_URL` 为空。
- 2026-11-09 12:21 UTC+8 v9.5：Google 完整域名规则及现有本地兜底统一走 `🤖 AI`；补齐上次合并遗漏的版本元数据。仅本机填写 `VPS_URL` 后使用自建 VPS，仓库保持为空；客户端待实测。
- 2026-11-06 v9.4：在 `AI_EXACT_DOMAINS` 中补充 `http-intake.logs.us5.datadoghq.com`，生成的精确 AI 规则优先于广告拦截及通用规则集；Claude API / Bridge / 下载 / 平台域名继续由现有后缀规则覆盖。
- 2026-11-05 v9.3: Route accounts.google.com to the AI group.
- 2026-11-05 v9.2: AI desktop process rules use the AI group before generic routing.
- 2026-11-05 v9.1：新增「🤖 AI」组（与 Foxmail 同样绑定 my-vps 订阅，留空跟随「⚡ 节点选择」）；引入 MetaCubeX 每日更新的 category-ai-!cn.yaml 规则集 + 高频 AI 静态域名，置于 Google 代理规则之前。
- 2026-11-04 v9.0：Foxmail 进程规则改为 AND,((PROCESS-NAME,Foxmail.exe),(NOT,((GEOIP,CN,no-resolve)))) ：只有目标非中国 IP 才走「📧 Foxmail」，中国 IP 落到后面的 cncidr/GEOIP,CN 直连。
- 2026-11-04 v8.9：公司域名直连与国内邮箱直连合并为一块，置于 Foxmail 规则之前（原则：中国/公司流量永远优先直连，Foxmail 只接海外邮件）。
- 2026-11-04：my-vps 订阅经「⚡ 节点选择」下载；VPS_URL 留空时 Foxmail 跟随「⚡ 节点选择」；国内邮箱（88.com/qq/163 等）直连，置于 Foxmail 规则前。
- 2026-11-04：大航海机场订阅 IP 直连（面板拒绝代理连接），紧随 VPS 规则。
- 2026-11-04：VPS 的 SSH（22 端口）走节点选择（国内直连被阻断），VPS 其余流量仍直连。
- 2026-11-04：统一 no-resolve（GEOIP,CN 及含 IP 的规则集全部加 no-resolve，不再为判断 IP 而解析域名）；头部加最后更新时间。

### 原版本／日期标记补充

保留原代码旁的版本归属及说明；相同日期的条目是同一次更新在不同实现位置的记录。

- ==================== [2026-11-03] 自建 VPS（仅在本机填写）====================
  在下方引号内粘贴自建 VPS 的订阅链接（Clash/mihomo 格式）。Foxmail 与 AI 只走这里的节点，
  不写死节点名/服务器地址：机器改名、换 VPS、换地址，只改这个链接即可。
  只在本机脚本副本里填写，切勿提交到仓库（会泄露订阅）！留空则 Foxmail 与 AI 跟随「⚡ 节点选择」。
- [v9.1] 海外 AI 高频静态域名兜底（配合每日自动更新的 category-ai-!cn 规则集，固定走 AI 组）
- [v9.1] AI 服务与 category-ai-!cn 规则集走 🤖 AI（须在 googleDomainRules 与 google/proxy 规则集之前，防 gemini/googleapis 等被抢先匹配到节点选择）
- [2026-11-04] 加 no-resolve：只按已知 IP 判断，不为匹配而解析域名（未命中域名规则的走 MATCH）。
- [2026-11-03] 统一加固（所有 mihomo 脚本共用同一段，放在 main() 最后执行，覆盖前面的设置）
    1) 自建 VPS IP 直连：IP-CIDR,216.36.82.250/32,DIRECT,no-resolve 放在第 1 条规则，
       使用任何机场订阅时都能直接访问自己的 VPS（不经机场节点）。
    2) WebRTC 防泄漏：STUN/TURN 端口（3478-3481、5349、19302-19309）先走代理，
       节点不支持 UDP 时立即 REJECT，绝不回落 DIRECT（防止暴露真实公网 IP）。
    3) DNS 防泄漏，统一规则：
       - 中国域名 + 公司/内网域名 + .lan/.local → system（当前网络的系统 DNS，公司/家里自动切换，不写死 IP）
       - 其余外网域名、以及 IP 规则需要的解析 → 外网加密 DoH（Google 8.8.8.8 / Cloudflare 1.1.1.1），经代理发出
       - 删除 fallback（避免回落到明文/国内 DNS），fake-ip 模式，关闭 IPv6 解析
       - 机场节点域名用加密 DoH（阿里 / 腾讯，按 IP 写），节点必须直连才能解析，所以不走代理
    4) Foxmail 与 AI（仅桌面脚本，脚本顶部有 VPS_URL 时生效）：只走 VPS_URL 里的自建 VPS 节点；VPS_URL 留空则跟随主选择组。
- [2026-11-04] 大航海机场订阅面板 IP 直连（拒绝代理连接），紧随 VPS 规则
- [2026-11-04] VPS SSH(22) 例外：走主选择组，置于 VPS 直连规则之前
- [2026-11-04] 国内邮箱服务器直连（置于 Foxmail 进程规则之前，修 88.com 等国内邮箱添加失败）；Gmail 仍走 Foxmail 组
- [2026-11-04] 订阅经主选择组（机场节点）下载，防国内直连 VPS 时 EOF
- ---- [2026-11-04] 原则：中国/公司流量永远优先直连；Foxmail 组只接剩下的海外邮件 ----
  公司域名（COMPANY_DOMAINS/INTRANET_DOMAINS/CUSTOM_DIRECT_DOMAINS）+ 国内邮箱合并为一个 DIRECT 区块，
  固定插在 SSH 例外、VPS IP、大航海 IP 之后，Foxmail/Gmail 规则之前；后面的重复规则删除。

## sysproxy-metacubex.js

### 版本更新记录

- 2026-11-09 15:27 UTC+8 v9.6：新增 Google/YouTube/Gemini 共用选择组，默认引用原 AI/VPS，可手动换区；其他 AI、邮件、直连和 DNS/防泄漏策略保持，`VPS_URL` 为空。
- 2026-11-09 12:21 UTC+8 v9.5：Google 完整域名规则及现有本地兜底统一走 `🤖 AI`；补齐上次合并遗漏的版本元数据。仅本机填写 `VPS_URL` 后使用自建 VPS，仓库保持为空；客户端待实测。
- 2026-11-06 v9.4：在 `AI_EXACT_DOMAINS` 中补充 `http-intake.logs.us5.datadoghq.com`，生成的精确 AI 规则优先于广告拦截及通用规则集；Claude API / Bridge / 下载 / 平台域名继续由现有后缀规则覆盖。
- 2026-11-05 v9.3: Route accounts.google.com to the AI group.
- 2026-11-05 v9.2: AI desktop process rules use the AI group before generic routing.
- 2026-11-05 v9.1：新增「🤖 AI」组（与 Foxmail 同样绑定 my-vps 订阅，留空跟随「⚡ 节点选择」）；引入 MetaCubeX 每日更新的 category-ai-!cn.mrs 规则集 + 高频 AI 静态域名，置于 Google 代理规则之前。
- 2026-11-04 v9.0：Foxmail 进程规则改为 AND,((PROCESS-NAME,Foxmail.exe),(NOT,((GEOIP,CN,no-resolve)))) ：只有目标非中国 IP 才走「📧 Foxmail」，中国 IP 落到后面的 cncidr/GEOIP,CN 直连。
- 2026-11-04 v8.9：公司域名直连与国内邮箱直连合并为一块，置于 Foxmail 规则之前（原则：中国/公司流量永远优先直连，Foxmail 只接海外邮件）。
- 2026-11-04：my-vps 订阅经「⚡ 节点选择」下载；VPS_URL 留空时 Foxmail 跟随「⚡ 节点选择」；国内邮箱（88.com/qq/163 等）直连，置于 Foxmail 规则前。
- 2026-11-04：大航海机场订阅 IP 直连（面板拒绝代理连接），紧随 VPS 规则。
- 2026-11-04：VPS 的 SSH（22 端口）走节点选择（国内直连被阻断），VPS 其余流量仍直连。
- 2026-11-04：统一 no-resolve（GEOIP,CN 及含 IP 的规则集全部加 no-resolve，不再为判断 IP 而解析域名）；头部加最后更新时间。

### 原版本／日期标记补充

保留原代码旁的版本归属及说明；相同日期的条目是同一次更新在不同实现位置的记录。

- ==================== [v8.0] 仅在本机填写 ====================
  在下方引号内粘贴你自建 VPS 的订阅链接（Clash/mihomo 格式）。Foxmail 与 AI 只会走这里的节点。
  不写死节点名/服务器地址：机器改名、换 VPS、换地址，只要改这个链接即可。
  只在本地 Bettbox / Clash Verge Rev / FlClash 的脚本副本里填写，切勿提交到仓库（会泄露订阅）！
  每次从仓库更新本脚本后需要重新粘贴。留空则 Foxmail 与 AI 跟随「⚡ 节点选择」。
- [v7.7] Foxmail 进程与 Gmail 收发信服务器，固定走 MAIL 组
- [v9.1] 海外 AI 高频静态域名兜底（配合每日自动更新的 MetaCubeX category-ai-!cn.mrs 规则集，固定走 AI 组）
- ---- 0. 多 IP 并发建连 + [v7.4] TCP 保活 ----
- [v7.7] PROCESS-NAME 规则依赖进程匹配
- [v8.0] 自建 VPS provider（仅当 VPS_URL 已在本机填写）
- [2026-11-04] 订阅经「⚡ 节点选择」（机场节点）下载：国内直连海外 VPS 的明文 http 常被重置（EOF）
- [v8.0] 启用 my-vps 时，主组不纳入该 provider（订阅自带的 provider 仍保留）
- [v8.0] Foxmail 只走自建 VPS：填了 VPS_URL 就只用 my-vps provider（不做名字过滤）；
-        [2026-11-04] 留空则跟随「⚡ 节点选择」
- [v9.1] AI 服务只走自建 VPS：填了 VPS_URL 就只用 my-vps provider；留空则跟随「⚡ 节点选择」
- [v7.7] Foxmail 与 Gmail 收发信服务器走 MAIL 组（置于其他规则之前）
- [v9.1] AI 服务与 MetaCubeX category-ai-!cn 规则集走 🤖 AI（须在 googleDomainRules 与 google/proxy 规则集之前，防 gemini/googleapis 等被抢先匹配到节点选择）
- [2026-11-03] 统一加固（所有 mihomo 脚本共用同一段，放在 main() 最后执行，覆盖前面的设置）
    1) 自建 VPS IP 直连：IP-CIDR,216.36.82.250/32,DIRECT,no-resolve 放在第 1 条规则，
       使用任何机场订阅时都能直接访问自己的 VPS（不经机场节点）。
    2) WebRTC 防泄漏：STUN/TURN 端口（3478-3481、5349、19302-19309）先走代理，
       节点不支持 UDP 时立即 REJECT，绝不回落 DIRECT（防止暴露真实公网 IP）。
    3) DNS 防泄漏，统一规则：
       - 中国域名 + 公司/内网域名 + .lan/.local → system（当前网络的系统 DNS，公司/家里自动切换，不写死 IP）
       - 其余外网域名、以及 IP 规则需要的解析 → 外网加密 DoH（Google 8.8.8.8 / Cloudflare 1.1.1.1），经代理发出
       - 删除 fallback（避免回落到明文/国内 DNS），fake-ip 模式，关闭 IPv6 解析
       - 机场节点域名用加密 DoH（阿里 / 腾讯，按 IP 写），节点必须直连才能解析，所以不走代理
    4) Foxmail 与 AI（仅桌面脚本，脚本顶部有 VPS_URL 时生效）：只走 VPS_URL 里的自建 VPS 节点；VPS_URL 留空则跟随主选择组。
- [2026-11-04] 大航海机场订阅面板 IP 直连（拒绝代理连接），紧随 VPS 规则
- [2026-11-04] VPS SSH(22) 例外：走主选择组，置于 VPS 直连规则之前
- [2026-11-04] 国内邮箱服务器直连（置于 Foxmail 进程规则之前，修 88.com 等国内邮箱添加失败）；Gmail 仍走 Foxmail 组
- [2026-11-04] 订阅经主选择组（机场节点）下载，防国内直连 VPS 时 EOF
- ---- [2026-11-04] 原则：中国/公司流量永远优先直连；Foxmail 组只接剩下的海外邮件 ----
  公司域名（COMPANY_DOMAINS/INTRANET_DOMAINS/CUSTOM_DIRECT_DOMAINS）+ 国内邮箱合并为一个 DIRECT 区块，
  固定插在 SSH 例外、VPS IP、大航海 IP 之后，Foxmail/Gmail 规则之前；后面的重复规则删除。

## tun-loyalsoldier.js

### 版本更新记录

- 2026-11-09 15:27 UTC+8 v9.6：新增 Google/YouTube/Gemini 共用选择组，默认引用原 AI/VPS，可手动换区；其他 AI、邮件、直连和 DNS/防泄漏策略保持，`VPS_URL` 为空。
- 2026-11-09 12:21 UTC+8 v9.5：Google 完整域名规则及现有本地兜底统一走 `🤖 AI`；补齐上次合并遗漏的版本元数据。仅本机填写 `VPS_URL` 后使用自建 VPS，仓库保持为空；客户端待实测。
- 2026-11-06 v9.4：在 `AI_EXACT_DOMAINS` 中补充 `http-intake.logs.us5.datadoghq.com`，生成的精确 AI 规则优先于广告拦截及通用规则集；Claude API / Bridge / 下载 / 平台域名继续由现有后缀规则覆盖。
- 2026-11-05 v9.3: Route accounts.google.com to the AI group.
- 2026-11-05 v9.2: AI desktop process rules use the AI group before generic routing.
- 2026-11-05 v9.1：新增「🤖 AI」组（与 Foxmail 同样绑定 my-vps 订阅，留空跟随「⚡ 节点选择」）；引入 MetaCubeX 每日更新的 category-ai-!cn.yaml 规则集 + 高频 AI 静态域名，置于 Google 代理规则之前。
- 2026-11-04 v9.0：Foxmail 进程规则改为 AND,((PROCESS-NAME,Foxmail.exe),(NOT,((GEOIP,CN,no-resolve)))) ：只有目标非中国 IP 才走「📧 Foxmail」，中国 IP 落到后面的 cncidr/GEOIP,CN 直连。
- 2026-11-04 v8.9：公司域名直连与国内邮箱直连合并为一块，置于 Foxmail 规则之前（原则：中国/公司流量永远优先直连，Foxmail 只接海外邮件）。
- 2026-11-04：my-vps 订阅经「⚡ 节点选择」下载；VPS_URL 留空时 Foxmail 跟随「⚡ 节点选择」；国内邮箱（88.com/qq/163 等）直连，置于 Foxmail 规则前。
- 2026-11-04：大航海机场订阅 IP 直连（面板拒绝代理连接），紧随 VPS 规则。
- 2026-11-04：VPS 的 SSH（22 端口）走节点选择（国内直连被阻断），VPS 其余流量仍直连。
- 2026-11-04：统一 no-resolve（GEOIP,CN 及含 IP 的规则集全部加 no-resolve，不再为判断 IP 而解析域名）；头部加最后更新时间。

### 原版本／日期标记补充

保留原代码旁的版本归属及说明；相同日期的条目是同一次更新在不同实现位置的记录。

- ==================== [v8.0] 仅在本机填写 ====================
  在下方引号内粘贴你自建 VPS 的订阅链接（Clash/mihomo 格式）。Foxmail 与 AI 只会走这里的节点。
  不写死节点名/服务器地址：机器改名、换 VPS、换地址，只要改这个链接即可。
  只在本地 Bettbox / Clash Verge Rev / FlClash 的脚本副本里填写，切勿提交到仓库（会泄露订阅）！
  每次从仓库更新本脚本后需要重新粘贴。留空则 Foxmail 与 AI 跟随「⚡ 节点选择」。
- [v7.7] Foxmail 进程与 Gmail 收发信服务器，固定走 MAIL 组
- [v9.1] 海外 AI 高频静态域名兜底（配合每日自动更新的 category-ai-!cn 规则集，固定走 AI 组）
- ---- 0. 多 IP 并发建连 + [v7.4] TCP 保活 ----
- [v7.7] PROCESS-NAME 规则依赖进程匹配
- [v8.0] 自建 VPS provider（仅当 VPS_URL 已在本机填写）
- [2026-11-04] 订阅经「⚡ 节点选择」（机场节点）下载：国内直连海外 VPS 的明文 http 常被重置（EOF）
- [v8.0] 启用 my-vps 时，主组不纳入该 provider（订阅自带的 provider 仍保留）
- [v8.0] Foxmail 只走自建 VPS：填了 VPS_URL 就只用 my-vps provider（不做名字过滤）；
-        [2026-11-04] 留空则跟随「⚡ 节点选择」
- [v9.1] AI 服务只走自建 VPS：填了 VPS_URL 就只用 my-vps provider；留空则跟随「⚡ 节点选择」
- [v7.7] Foxmail 与 Gmail 收发信服务器走 MAIL 组（置于其他规则之前）
- [v9.1] AI 服务与 category-ai-!cn 规则集走 🤖 AI（须在 googleDomainRules 与 google/proxy 规则集之前，防 gemini/googleapis 等被抢先匹配到节点选择）
- [2026-11-03] 统一加固（所有 mihomo 脚本共用同一段，放在 main() 最后执行，覆盖前面的设置）
    1) 自建 VPS IP 直连：IP-CIDR,216.36.82.250/32,DIRECT,no-resolve 放在第 1 条规则，
       使用任何机场订阅时都能直接访问自己的 VPS（不经机场节点）。
    2) WebRTC 防泄漏：STUN/TURN 端口（3478-3481、5349、19302-19309）先走代理，
       节点不支持 UDP 时立即 REJECT，绝不回落 DIRECT（防止暴露真实公网 IP）。
    3) DNS 防泄漏，统一规则：
       - 中国域名 + 公司/内网域名 + .lan/.local → system（当前网络的系统 DNS，公司/家里自动切换，不写死 IP）
       - 其余外网域名、以及 IP 规则需要的解析 → 外网加密 DoH（Google 8.8.8.8 / Cloudflare 1.1.1.1），经代理发出
       - 删除 fallback（避免回落到明文/国内 DNS），fake-ip 模式，关闭 IPv6 解析
       - 机场节点域名用加密 DoH（阿里 / 腾讯，按 IP 写），节点必须直连才能解析，所以不走代理
    4) Foxmail 与 AI（仅桌面脚本，脚本顶部有 VPS_URL 时生效）：只走 VPS_URL 里的自建 VPS 节点；VPS_URL 留空则跟随主选择组。
- [2026-11-04] 大航海机场订阅面板 IP 直连（拒绝代理连接），紧随 VPS 规则
- [2026-11-04] VPS SSH(22) 例外：走主选择组，置于 VPS 直连规则之前
- [2026-11-04] 国内邮箱服务器直连（置于 Foxmail 进程规则之前，修 88.com 等国内邮箱添加失败）；Gmail 仍走 Foxmail 组
- [2026-11-04] 订阅经主选择组（机场节点）下载，防国内直连 VPS 时 EOF
- ---- [2026-11-04] 原则：中国/公司流量永远优先直连；Foxmail 组只接剩下的海外邮件 ----
  公司域名（COMPANY_DOMAINS/INTRANET_DOMAINS/CUSTOM_DIRECT_DOMAINS）+ 国内邮箱合并为一个 DIRECT 区块，
  固定插在 SSH 例外、VPS IP、大航海 IP 之后，Foxmail/Gmail 规则之前；后面的重复规则删除。

## tun-metacubex.js

### 版本更新记录

- 2026-11-09 15:27 UTC+8 v9.6：新增 Google/YouTube/Gemini 共用选择组，默认引用原 AI/VPS，可手动换区；其他 AI、邮件、直连和 DNS/防泄漏策略保持，`VPS_URL` 为空。
- 2026-11-09 12:21 UTC+8 v9.5：Google 完整域名规则及现有本地兜底统一走 `🤖 AI`；补齐上次合并遗漏的版本元数据。仅本机填写 `VPS_URL` 后使用自建 VPS，仓库保持为空；客户端待实测。
- 2026-11-06 v9.4：在 `AI_EXACT_DOMAINS` 中补充 `http-intake.logs.us5.datadoghq.com`，生成的精确 AI 规则优先于广告拦截及通用规则集；Claude API / Bridge / 下载 / 平台域名继续由现有后缀规则覆盖。
- 2026-11-05 v9.3: Route accounts.google.com to the AI group.
- 2026-11-05 v9.2: AI desktop process rules use the AI group before generic routing.
- 2026-11-05 v9.1：新增「🤖 AI」组（与 Foxmail 同样绑定 my-vps 订阅，留空跟随「⚡ 节点选择」）；引入 MetaCubeX 每日更新的 category-ai-!cn.mrs 规则集 + 高频 AI 静态域名，置于 Google 代理规则之前。
- 2026-11-04 v9.0：Foxmail 进程规则改为 AND,((PROCESS-NAME,Foxmail.exe),(NOT,((GEOIP,CN,no-resolve)))) ：只有目标非中国 IP 才走「📧 Foxmail」，中国 IP 落到后面的 cncidr/GEOIP,CN 直连。
- 2026-11-04 v8.9：公司域名直连与国内邮箱直连合并为一块，置于 Foxmail 规则之前（原则：中国/公司流量永远优先直连，Foxmail 只接海外邮件）。
- 2026-11-04：my-vps 订阅经「⚡ 节点选择」下载；VPS_URL 留空时 Foxmail 跟随「⚡ 节点选择」；国内邮箱（88.com/qq/163 等）直连，置于 Foxmail 规则前。
- 2026-11-04：大航海机场订阅 IP 直连（面板拒绝代理连接），紧随 VPS 规则。
- 2026-11-04：VPS 的 SSH（22 端口）走节点选择（国内直连被阻断），VPS 其余流量仍直连。
- 2026-11-04：统一 no-resolve（GEOIP,CN 及含 IP 的规则集全部加 no-resolve，不再为判断 IP 而解析域名）；头部加最后更新时间。

### 原版本／日期标记补充

保留原代码旁的版本归属及说明；相同日期的条目是同一次更新在不同实现位置的记录。

- ==================== [v8.0] 仅在本机填写 ====================
  在下方引号内粘贴你自建 VPS 的订阅链接（Clash/mihomo 格式）。Foxmail 与 AI 只会走这里的节点。
  不写死节点名/服务器地址：机器改名、换 VPS、换地址，只要改这个链接即可。
  只在本地 Bettbox / Clash Verge Rev / FlClash 的脚本副本里填写，切勿提交到仓库（会泄露订阅）！
  每次从仓库更新本脚本后需要重新粘贴。留空则 Foxmail 与 AI 跟随「⚡ 节点选择」。
- [v7.7] Foxmail 进程与 Gmail 收发信服务器，固定走 MAIL 组
- [v9.1] 海外 AI 高频静态域名兜底（配合每日自动更新的 MetaCubeX category-ai-!cn.mrs 规则集，固定走 AI 组）
- ---- 0. 多 IP 并发建连 + [v7.4] TCP 保活 ----
- [v7.7] PROCESS-NAME 规则依赖进程匹配
- [v8.0] 自建 VPS provider（仅当 VPS_URL 已在本机填写）
- [2026-11-04] 订阅经「⚡ 节点选择」（机场节点）下载：国内直连海外 VPS 的明文 http 常被重置（EOF）
- [v8.0] 启用 my-vps 时，主组不纳入该 provider（订阅自带的 provider 仍保留）
- [v8.0] Foxmail 只走自建 VPS：填了 VPS_URL 就只用 my-vps provider（不做名字过滤）；
-        [2026-11-04] 留空则跟随「⚡ 节点选择」
- [v9.1] AI 服务只走自建 VPS：填了 VPS_URL 就只用 my-vps provider；留空则跟随「⚡ 节点选择」
- [v7.7] Foxmail 与 Gmail 收发信服务器走 MAIL 组（置于其他规则之前）
- [v9.1] AI 服务与 MetaCubeX category-ai-!cn 规则集走 🤖 AI（须在 googleDomainRules 与 google/proxy 规则集之前，防 gemini/googleapis 等被抢先匹配到节点选择）
- [2026-11-03] 统一加固（所有 mihomo 脚本共用同一段，放在 main() 最后执行，覆盖前面的设置）
    1) 自建 VPS IP 直连：IP-CIDR,216.36.82.250/32,DIRECT,no-resolve 放在第 1 条规则，
       使用任何机场订阅时都能直接访问自己的 VPS（不经机场节点）。
    2) WebRTC 防泄漏：STUN/TURN 端口（3478-3481、5349、19302-19309）先走代理，
       节点不支持 UDP 时立即 REJECT，绝不回落 DIRECT（防止暴露真实公网 IP）。
    3) DNS 防泄漏，统一规则：
       - 中国域名 + 公司/内网域名 + .lan/.local → system（当前网络的系统 DNS，公司/家里自动切换，不写死 IP）
       - 其余外网域名、以及 IP 规则需要的解析 → 外网加密 DoH（Google 8.8.8.8 / Cloudflare 1.1.1.1），经代理发出
       - 删除 fallback（避免回落到明文/国内 DNS），fake-ip 模式，关闭 IPv6 解析
       - 机场节点域名用加密 DoH（阿里 / 腾讯，按 IP 写），节点必须直连才能解析，所以不走代理
    4) Foxmail 与 AI（仅桌面脚本，脚本顶部有 VPS_URL 时生效）：只走 VPS_URL 里的自建 VPS 节点；VPS_URL 留空则跟随主选择组。
- [2026-11-04] 大航海机场订阅面板 IP 直连（拒绝代理连接），紧随 VPS 规则
- [2026-11-04] VPS SSH(22) 例外：走主选择组，置于 VPS 直连规则之前
- [2026-11-04] 国内邮箱服务器直连（置于 Foxmail 进程规则之前，修 88.com 等国内邮箱添加失败）；Gmail 仍走 Foxmail 组
- [2026-11-04] 订阅经主选择组（机场节点）下载，防国内直连 VPS 时 EOF
- ---- [2026-11-04] 原则：中国/公司流量永远优先直连；Foxmail 组只接剩下的海外邮件 ----
  公司域名（COMPANY_DOMAINS/INTRANET_DOMAINS/CUSTOM_DIRECT_DOMAINS）+ 国内邮箱合并为一个 DIRECT 区块，
  固定插在 SSH 例外、VPS IP、大航海 IP 之后，Foxmail/Gmail 规则之前；后面的重复规则删除。
