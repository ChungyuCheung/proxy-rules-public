# Shadowrocket 更新日志

## 2026-12-25 17:25 UTC+8 · cy.conf v6.29

- 与 `mihomo/tun-metacubex-v4.js v4.1.7` 实现 100% 规则对齐，确立 **`🤖 AI` 为唯一核心业务锚点**，彻底修复 Stripe Link App 打不开与 AI/支付/人机验证出口分裂问题：
  - `# 2.05)` 全套核心支付、人机验证、KYC 与指纹检测域名（`stripe.com`、`stripe.network`、`stripecdn.com`、新增 Stripe Link 实测域 `link.com`、`link.co`、`onelink.com`、以及 `withpersona.com`、`yoti.com`、`hcaptcha.com`、`challenges.cloudflare.com`、`recaptcha.net`、`clerk.com`、`clerk.accounts.dev`、`siftscience.com`、`webshare.io`、`ipinfo.io`）统一归口 **`🤖 AI`**。
  - `🏠 Residential` 回归纯粹的「机场家宽 / 住宅 / 原生」直出轨道（保持清爽 10 组结构）；用户只需在 `🤖 AI` 选定 `🖥️ VPS`、`🏡 IP Proxy`、`🏠 Residential` 或 `⚡ Proxy`，AI、Google（默认跟 AI）、Stripe Link 支付与全部人机/风控验证即自动共用同一出口，彻底消除订阅无家宽节点时断网的问题。

## 2026-12-23 14:10 UTC+8 · cy.conf v6.28

- 与 `mihomo/tun-metacubex-v4.js v4.1.5` 对齐，新增 Today AI（`today.ai`）生态域名分流至 `🤖 AI`：
  - 新增 `# 0.16)` 区块（置于 `DOMAIN-SUFFIX,cn,DIRECT` 之前），收录 `todayai.cn`、`mytoday.cn`，避免 `.cn` 关联域名被提前直连截胡。
  - `# 2)` AI 规则区新增 `today.ai`、`todayai.dev`（iOS 端不支持按 Bundle ID `ai.today.ios.app` 匹配，由完整域名后缀覆盖）。

## 2026-12-22 16:30 UTC+8 · cy.conf v6.27

- 与 `mihomo/tun-metacubex-v4.js v4.1.4` 对齐，PayPal 生态域名统一固定走 `🖥️ VPS`：
  - 新增 `# 0.15)` 规则区块，置于 `DOMAIN-SUFFIX,cn,DIRECT` 之前，涵盖 40 个 PayPal 核心域名、`paypal.cn`、`py.pl`、常用地区域及旗下支付网关（Braintree、Venmo、Xoom、Hyperwallet、Zettle/iZettle）；移除 `# 1)` 中原指向 `⚡ Proxy` 的 3 条旧 PayPal 规则。
  - iOS Shadowrocket 不支持按进程名/Bundle ID 匹配，App 流量通过完整域名后缀列表覆盖锁定至 `🖥️ VPS`。

## 2026-12-21 10:45 UTC+8 · cy.conf v6.26

- 与 `mihomo/tun-metacubex-v4.js v4.1.3` 对齐，补齐 Meta Muse / Meta AI 登录认证与专用服务域名：
  - `🤖 AI` 新增 `auth.meta.com`、`od.auth.meta.com`、`accountscenter.meta.com`、`meta.graph.meta.com`、`shortwave.facebook.com`（与既有 `meta.ai` 同口，防登录认证与 API 出口分裂，不误伤常规 `facebook.com` / `meta.com` 浏览）。

## 2026-12-14 09:36 UTC+8 · cy.conf v6.25

- 与 `mihomo/tun-metacubex-v4.js v4.1.1` 对齐，补齐 Claude / Anthropic 全套防风控分流规则：
  - `🤖 AI` 新增 `anthropic.com.cdn.cloudflare.net`、`anthropic.auth0.com`、`servd-anthropic-website.b-cdn.net`、`anthropic-com.ghost.io`、`browser-intake-us5-datadoghq.com`，并补齐 IPv4 网段 `34.8.0.0/16`、`153.61.208.0/20`（均带 `no-resolve`，保留既有 `160.79.104.0/21`、`153.61.224.0/22` 与 `IP-ASN,399358`）。
  - Anthropic IPv6 拒绝规则由原两个 `/48` 升级为完整 `IP-CIDR6,2607:6bc0::/32,REJECT,no-resolve`。
  - `🏠 Residential` 补齐 `yoti.com`（与 `withpersona.com` 同类 KYC 验证）；`⚡ Proxy` 2.06 节补齐 `intercomassets.com`、`intercom-messenger.com`。

## 2026-12-10 23:28 UTC+8 · cy.conf v6.24

- 与 `mihomo/tun-metacubex-v4.js v4.1.0` 对齐，升级为三轨解耦 10 策略组架构：
  - 独立拆分 **`🖥️ VPS`**（仅筛自建 VPS 节点）、**`🏡 IP Proxy`**（仅筛 `🏠` / Oxylabs / Webshare / ISP 静态代理）与 **`🏠 Residential`**（筛选机场订阅含 `住宅 / 家宽 / 家庭 / 原生` 的直出节点，排除 `🏠` 静态 IP）。
  - 升级 **`🔗 Relay`** 为 `select,⚡ Relay-Auto,🖥️ VPS,PROXY`：静态 IP 代理链默认走 `⚡ Relay-Auto`（最快 `≤1x` 机场），也可切到 `🖥️ VPS` 用自建服务器做前置跳板。
  - 业务组 `📧 Mail`、`🤖 AI`、`🌐 Google` 统一支持自由选择 `🖥️ VPS`、`🏡 IP Proxy`、`🏠 Residential`、`⚡ Proxy`。

## 2026-12-10 16:10 UTC+8 · cy.conf v6.23

- 与 `mihomo/tun-metacubex-v4.js v4.0.5` 对齐，补齐 Croli 及 Clerk 认证风控域名：
  - `🤖 AI` 域名区新增 `croli.net`（覆盖 `accounts.croli.net`、`clerk.croli.net` 等全量服务与登录回调子域）。
  - `🏠 Residential` 域名区新增 `clerk.com`、`clerk.accounts.dev`（覆盖 `*.client.protect.clerk.com` 防护脚本，与既有的 `challenges.cloudflare.com` 同走住宅出口）。

## 2026-12-10 00:02 UTC+8 · cy.conf v6.22

- 与 `mihomo/tun-metacubex-v4.js v4.0.4` 对齐，同步扩充 `🚀 Auto`、`🏠 Residential`、`🔗 Relay` 的信息类/公告/续费及 `ㅤ`（U+3164）占位空行节点排除词。

## 2026-12-09 23:58 UTC+8 · cy.conf v6.21

- 与 `mihomo/tun-metacubex-v4.js v4.0.3` 对齐，优化 `🚀 Auto` 自动测速稳定性：
  - 将 `interval` 从 `300`（5 分钟）调整为 `1800`（30 分钟），`tolerance` 从 `50` 提高至 `150`（ms），避免几十毫秒波动频繁切换节点。

## 2026-12-09 10:12 UTC+8 · cy.conf v6.20

- 与 `mihomo/tun-metacubex-v4.js v4.0.2` 对齐，为 `⚡ Proxy` 主组新增自动选择最快节点功能（共 7 个策略组）：
  - 新增 `🚀 Auto` 自动测速组（`url-test`，`interval=300`，`tolerance=50`），筛选普通机场节点并自动排除 `🏠` 静态住宅、自建 VPS（`Novix-`/`NovixLink`/`RackNerd`/`XUI-Direct` 等）、家宽及公告/流量信息节点。
  - 将 `⚡ Proxy` 调整为 `select,🚀 Auto,PROXY`：默认首位自动选择最快节点，需要手动固定节点时切回 `PROXY` 并在首页点选即可。
  - 将 `[Rule]` 中原指向 `PROXY` 的日常代理规则（含 `proxy.txt`、`tld-not-cn.txt`、`FINAL`、GitHub、PayPal、遥测及 VPS SSH 例外）统一指向 `⚡ Proxy`，确保日常流量默认走 `🚀 Auto`。

## 2026-12-08 16:46 UTC+8 · cy.conf v6.19

- 与 `mihomo/tun-metacubex-v4.js v4.0.1` 对齐，`🤖 AI` 域名区新增 `featuregates.org`、`statsigapi.net`、`statsig.com`，确保 OpenAI / Anthropic 灰度与风控遥测域名与主 API 保持同一出口。

## 2026-12-03 09:50 UTC+8 · cy.conf v6.18

- 与 `mihomo/tun-metacubex-v3.js v3.3.5` 对齐，一次性全量补齐主流编程 Agent、并行多 Agent 工作台、AI IDE、云端全栈 Agent 及 MCP 沙盒服务域名至 `🤖 AI`：新增精确规则 `DOMAIN,alma-relay.yetoneful.workers.dev,🤖 AI`，以及 `alma.now`、`herdr.dev`、`yansu.app`、`models.dev`、`nimbalyst.com`、`crystl.dev`、`vibekanban.com`、`superset.sh`、`paradev.io`、`conductor.build`、`agentsroom.dev`、`codeagentswarm.com`、`terragonlabs.com`、`kiro.dev`、`ampcode.com`、`sourcegraph.com`、`augmentcode.com`、`factory.ai`、`f7i.ai`、`cline.bot`、`roocode.com`、`kilo.ai`、`continue.dev`、`supermaven.com`、`tabnine.com`、`qodo.ai`、`codium.ai`、`blackbox.ai`、`warp.dev`、`pearai.app`、`trypear.ai`、`voideditor.com`、`aide.dev`、`trae.ai`、`codebuff.com`、`aider.chat`、`plandex.ai`、`openhands.dev`、`all-hands.dev`、`pieces.app`、`v0.dev`、`v0.app`、`bolt.new`、`lovable.dev`、`replit.com`、`replit.dev`、`manus.im`、`genspark.ai`、`smithery.ai`、`glama.ai`、`composio.dev`、`e2b.dev`、`daytona.io`、`browserbase.com`、`exa.ai`、`tavily.com`、`firecrawl.dev`、`chatwise.app`、`chatboxai.app`、`cherry-ai.com`、`lobehub.com`、`lobechat.com`、`typingmind.com`、`monica.im`、`msty.app`、`jan.ai`、`anythingllm.com`、`cerebras.ai`、`sambanova.ai`、`deepinfra.com`、`baseten.co`、`fal.ai` 等域名后缀。

## 2026-12-02 14:05 UTC+8 · cy.conf v6.17

- `🤖 AI` 域名区补齐编程与桌面 Agent 专属服务后缀（与 `mihomo/tun-metacubex-v3.js v3.3.4` 对齐）：新增 `t3.codes`、`t3.chat`、`devin.ai`、`devinenterprise.com`、`cognition.ai`、`opencode.ai`、`orca.dev`、`onorca.dev`、`stably.ai`、`paseo.sh`、`zed.dev`、`nousresearch.com`、`mirasim.ai`，支持手机端访问 T3 Code / Orca / Devin / OpenCode 等远程会话与鉴权时共用同一 AI 出口。

## 2026-12-01 19:50 UTC+8 · cy.conf v6.16

- `[General]` 新增 `allow-dns-all = false` 与 `allow-dns-svcb = false`，本地立即空响应 iOS 并发的 `HTTPS`（Type 65）/ `SVCB` DNS 查询，消除首包跨国 DoH 等待与无效 QUIC 抢跑回退；新增 `close-if-proxy-chain-missing = true` 防止前置跳板缺失时住宅代理直连暴露本机 IP。
- 底部 Loyalsoldier 规则集由 `RULE-SET` 升级为纯域名哈希查找的 `DOMAIN-SET`（`icloud.txt`、`apple.txt`、`proxy.txt`、`direct.txt`，总文本体积缩减约 48%），移除重复的 `private.txt` 与 `google.txt`，并在 `direct.txt` 之后、`GEOIP,CN,DIRECT` 之前新增 `tld-not-cn.txt`，使未收录的非中国顶级域直接走代理远端解析，不再触发 `GEOIP,CN` 阻塞式跨国 DoH 查询。
- 外网网页广泛内嵌的 `recaptcha.net`、`intercom.io`、`intercomcdn.com` 从 `🏠 Residential` 移回高速主代理 `PROXY`（Claude 专用的 `api-iam.intercom.io` 与 `nexus-websocket-a.intercom.io` 仍在上方精确走 `🤖 AI`）。
- 本地前置直连（`0.2` 节）与 `[Host]` 系统 DNS 同步补齐抖音/字节、京东、B站、小红书、美团、拼多多、百度、网易、知乎、微博、高德、携程及阿里/腾讯公共 CDN 等高频非 `.cn` 域名；保留 `[MITM]` 段供 iRingo 模块使用。

## 2026-11-26 13:23 UTC+8 · cy.conf v6.15

- 恢复六组布局，在 `🏠 Residential` 直接选具体节点，去掉 v6.14 的 VPS 与静态 IP 子组。新增 `^Novix-` 匹配，兼容新版 Novix 节点名，并沿用旧名、`🏠` 前缀和家宽筛选。
- `🔗 Relay` 排除 `Novix-` 出口节点。更新后在 `🏠 Residential` 重选一次。

## 2026-11-26 13:10 UTC+8 · cy.conf v6.14

- `🏠 Residential` 新增 `🏡 IP Proxy` 和 `🖥 VPS` 两个手选子组。VPS 子组绑定本机 `VPS Exit` 订阅，按来源纳入节点并过滤信息项，兼容供应商改名。
- 静态 IP 节点的备注统一支持 `🏠` 前缀，保留订阅家宽和旧静态代理备注匹配。升级后需在 `🏠 Residential` 重新选一次子组，并在子组内选具体节点。

## 2026-11-24 16:22 UTC+8 · cy.conf v6.13

- 精简恢复 6 大全英文策略组（与 `tun-metacubex-v3.js v3.3.0` 对齐）：移除多余的 `⚡ Relay-Auto` 嵌套层，直接将 `🔗 Relay` 改为 `url-test` 自动测速容灾组。

## 2026-11-24 13:40 UTC+8 · cy.conf v6.12

- 新增 `⚡ Relay-Auto` 自动最低延迟前置跳板组（`url-test`，`interval=180`，`tolerance=30`），并将 `🔗 Relay` 改为默认跟随 `⚡ Relay-Auto`（共 7 个全英文策略组，与 `tun-metacubex-v3.js v3.2.0` 对齐）。
- `⚡ Relay-Auto` 正则同步支持英文地区名（`Japan`、`United States` 等）并精准排除 `>1` 倍率节点（`X5`、`X1.5`、`3x`、`x2` 等，保留 `≤1` 倍率）、家宽/家庭节点与公告节点。

## 2026-11-24 12:45 UTC+8 · cy.conf v6.11

- 6 大策略组全部统一为英文命名（与 `tun-metacubex-v3.js v3.1.0` 对齐）：`⚡ 节点选择` → `⚡ Proxy`、`📧 邮件` → `📧 Mail`、`🏠 住宅出口` → `🏠 Residential`、`HP_Relay` → `🔗 Relay`，保留 `🤖 AI`、`🌐 Google`。
- `🏠 Residential` 与 `🔗 Relay` 节点筛选正则补充 `Oxylabs|ISP|Residential` 匹配与 `🔗` 排除，兼容各家静态住宅 / ISP 代理命名；代理商接入域名新增 `DOMAIN-SUFFIX,brightdata.com,PROXY` 与 `DOMAIN-SUFFIX,oxylabs.io,PROXY`。

## 2026-11-19 18:05 UTC+8 · cy.conf v6.10

- 策略组精简为极简 6 组结构（与 mihomo V3 对齐）：移除 4 个重复的 `xxx VPS 手选` 子组，`📧 邮件`、`🤖 AI`、`🌐 Google` 直接选择 `⚡ 节点选择` 或跟随 `🏠 住宅出口`；`🏠 住宅出口` 直接使用正则手选 VPS / Webshare / 订阅内住宅、家宽、家庭节点（点一层即可切换）。
- 新增 RackNerd VPS SSH(22) 例外规则 `AND,((IP-CIDR,192.3.153.152/32,no-resolve),(DST-PORT,22)),PROXY` 置于其直连规则之前，其余流量继续直连（需选用不封 22 端口的节点）。

## 2026-11-19 17:25 UTC+8 · cy.conf v6.9

- 从 `🤖 AI` 精确规则中移出 `js.stripe.com` 与 `r.stripe.com`，整套 Stripe 域名（`stripe.com`、`stripe.network`、`stripecdn.com`）统一归口到「🏠 住宅出口」，与 `tun-metacubex-v3.js v3.0.8` 保持一致。

## 2026-11-19 17:00 UTC+8 · cy.conf v6.8

- 「🏠 住宅出口 VPS 手选」子组正则新增 `家宽|家寬|家庭` 关键词（与原有 `住宅` 合并），并排除 `稳定性|穩定性|普通节点|普通節點` 公告节点，不混入机房原生 IP。其余三个业务手选子组保持不变；需要 AI 与支付/风控共用同一家宽 IP 时，在顶层「🤖 AI」等组选择跟随「🏠 住宅出口」即可。

## 2026-11-19 15:20 UTC+8 · cy.conf v6.7

- ChatGPT 付款表单使用的 `js.stripe.com` 按完整主机名走「🤖 AI」。现有 `r.stripe.com` 精确规则继续走 AI，其他 Stripe 域名沿用现有住宅出口规则。

## 2026-11-19 12:46 UTC+8 · cy.conf v6.5 / cy-simple.conf v2.4

- Claude 主域继续按后缀分流。七个指定第三方入口按完整主机名匹配到「🤖 AI」，优先于通用 Google、住宅出口和遥测规则。

## 2026-11-18 13:10 UTC+8：邮件组补齐 googlemail.com，与 mihomo V3 对齐（cy.conf v6.4 / cy-simple.conf v2.3）

- `cy.conf` v6.3 → **v6.4**、`cy-simple.conf` v2.2 → **v2.3**：📧 邮件组在 imap / smtp / pop.gmail.com 三条收发信规则后新增 `DOMAIN-SUFFIX,googlemail.com,📧 邮件`（Gmail 旧别名域，部分区域用作发信地址），与 mihomo V3 的 `MAIL_SUFFIX_DOMAINS` 对齐；该规则置于全部 Google 规则之前（`DOMAIN-SUFFIX,gmail.com,🌐 Google` 与远程 google 规则集均会收录此域），确保别名域跟随邮件出口而非被 Google 组吸收。Gmail 网页 / API / 登录 / 附件域名继续走 🌐 Google 不变。

## 2026-11-18 12:40 UTC+8：恢复 [MITM] 段支撑 App「模块」重写（cy.conf v6.3）

- v6.2 移除 `[MITM]` 的判断不成立：模块（iRingo 天气/定位等）的 `[Rewrite]` 规则由 App「模块」自带、不写入配置文件，`[MITM] enable = true` 正是模块重写/脚本生效的必要开关，原有 6 个主机名也是这些模块的兜底（iRingo 官方说明「需要启用重写、脚本、MitM 功能」）。恢复 `enable = true`、`h2 = true` 与原主机名列表，并补充注释说明用途；v6.2 其余改动全部保持。`cy-simple.conf` 维持 v2.2（本就无 MITM 段）。

## 2026-11-18 12:20 UTC+8：遥测域名移出住宅链 + 手选组补齐 mihomo V3 节点名 + 移除遗留 MITM（cy.conf v6.2 / cy-simple.conf v2.2）

- `cy.conf` v6.1 → **v6.2**、`cy-simple.conf` v2.1 → **v2.2**：`sentry.io`、`datadoghq.com`、`browser-intake-datadoghq.com`、`growthbook.io`、`usefathom.com`、`segment.io` 六个纯遥测/统计域名从「🏠 住宅出口」改走 `PROXY`——它们被大量外网网站嵌入，两跳住宅链（机场节点 → Webshare 住宅）会明显拖慢页面加载；新增 `# 2.06)` / `# 2.7)` 显式规则区，仍置于可选广告拦截规则之前，防止开启广告拦截后脚本被拦破坏页面。Stripe / hCaptcha / reCAPTCHA / Cloudflare 验证 / Persona / Sift / Intercom 等真正需要住宅 IP 的域名保持不变。
- 四个「VPS 手选」子组的节点名正则补齐 mihomo V3 同款精确名 `^XUI-Direct$` 与 `^(WARP|VPNGate|Direct)-(Reality|Hy2)$`，消除两边筛选不一致（此前手机端看不到这些命名的 VPS 节点）。
- `cy.conf` 移除遗留的 `[MITM]` 段：配置不含 `[Rewrite]` 重写规则时 MITM 无作用、徒增开销与证书校验失败风险；`weatherkit.apple.com` 的 PROXY 路由规则保留，iRingo 天气重写可在 App「模块」中单独启用。
- mihomo 五个第三代脚本同步遥测域名调整（v3.0.1 → v3.0.2）；`kunyi-pro` / `kunqi-gz` 复核为内网单标签主机名（沿用全局扩展脚本 v4.5 的结论，非笔误），不改动。
- 测试同步更新并全部通过（65 项）：`browser-intake-datadoghq.com` 断言改为 PROXY，新增 sentry.io 与 XUI-Direct / WARP-Reality 节点名断言。

## 2026-11-17 22:10 UTC+8：补全 Claude / Anthropic 生态 17 个域名后缀至 AI 组

- `cy.conf` v6.0 → **v6.1**、`cy-simple.conf` v2.0 → **v2.1**：在本地 AI 规则区补齐 `ant.dev`、`anthropic.team`、`antspace.dev`、`chatbotclaude.com`、`claude.app`、`claude.dev`、`claude.new`、`claude.site`、`claudeacademy.com`、`claudemcpclient.com`、`claudepages.dev`、`claudestudio.com` 等全部 17 个 Claude/Anthropic 域名后缀，统一走 `🤖 AI` 分组。

## 2026-11-17 21:15 UTC+8：大版本升级（cy.conf v6.0 / cy-simple.conf v2.0，融合 Homeport 静态住宅代理链架构）

- `cy.conf` v5.39 → **v6.0**、`cy-simple.conf` v1.33 → **v2.0**：与 mihomo 第三代（`-v3.js v3.0.0`）全面对齐，引入 Homeport 静态住宅代理链（Proxy Chain / Relay）分组与风控分流规则。
- 新增策略组（共 10 个纯手选 `select` 组，继续保持「顶层显式策略组」与「子组 `policy-regex-filter`」严格分层，不混用）：
  - `🏠 住宅出口`（顶层组，可选 `⚡ 节点选择` 或 `🏠 住宅出口 VPS 手选`）与 `🏠 住宅出口 VPS 手选`（子组）：专门接管支付、人机验证、风控与指纹检测域名（Stripe、Persona、hCaptcha、Cloudflare 验证、reCAPTCHA、Sentry、Datadog、GrowthBook、Fathom、Segment、SiftScience、Intercom、Webshare、IPInfo）。
  - `HP_Relay`（前置机场中转手选组）：供 Shadowrocket 首页添加的 Webshare Socks5 静态住宅节点在「代理链（Relay）」中引用，自动筛选台/日/新/美/韩机场节点（排除香港、倍率、IPv6、信息节点与住宅/VPS节点自身），解决自建 VPS 故障时 Webshare 住宅 IP 失效的问题。
  - 顶层 `📧 邮件`、`🤖 AI`、`🌐 Google` 同步加入 `🏠 住宅出口` 选项；四个业务手选子组正则扩展为 `NovixLink|Webshare|Homeport|住宅|🏠|VPS|RackNerd`。
- 补充 Claude / Anthropic 规则：新增 `2607:6bc0::/48` 与 `2607:6bc0:11::/48` IPv6 拒绝规则、Anthropic AS399358 专属 IP 段（`IP-CIDR,160.79.104.0/21` 与 `IP-ASN,399358`）、以及 `clau.de`、`claudemcpcontent.com`、`modelcontextprotocol.io` 后缀规则。
- 验证：64 项单测全部通过（含 Shadowrocket 10 分组分层结构、正则匹配、防自引用与 `HP_Relay` 过滤断言）。

## 2026-11-14 20:16 UTC+8：VPS 手选筛选词扩展

- cy.conf v5.39、cy-simple.conf v1.33：邮件、AI、Google 三个「VPS 手选」子组的节点名称正则从 `NovixLink|Webshare` 扩展为 `NovixLink|Webshare|VPS|RackNerd`（大小写不敏感）。
- 继续排除流量、到期、订阅公告等信息节点；保留现有手选机制，不修改顶层业务组、DNS、分流规则、订阅来源或出口策略。手机端实际节点显示需更新配置后确认。

## 2026-11-11 23:35 UTC+8：显式策略与节点筛选分层

- cy.conf v5.38、cy-simple.conf v1.32：根据手机截图，v5.37 的业务组只显示 VPS，未显示显式引用的节点选择；此前仅核对文本引用的测试不足以确认客户端显示。
- 邮件、AI、Google 顶层组不再设置 policy-regex-filter，只显式列出「⚡ 节点选择」和各自「VPS 手选」子组。正则仅放在三个独立的 VPS 手选子组中，保留各业务独立选点；共七个 select 组，无自动测速/回退。
- 写法参考：https://github.com/Johnshall/Shadowrocket-ADBlock-Rules-Forever/blob/release/lazy_group.conf 的显式策略组与正则节点组分层示例。手机显示和更新后的保存选择仍需实测，不以文本检查代替客户端验证。

## 2026-11-11 23:00 UTC+8：节点选择仅跟随首页

- cy.conf v5.37、cy-simple.conf v1.31：将「⚡ 节点选择」改为 `select,PROXY`，删除此组的 policy-regex-filter，不再纳入 WARP-reality 等具体节点。用户反馈配置更新后原手选 PROXY 变成其他节点；仅把 PROXY 放在首项无法保证客户端保存选择，现从候选列表中移除其他选项。
- 邮件、AI、Google 保留直接手选 VPS 或跟随节点选择。更换普通节点在首页操作，不引入自动测速/回退。
- 回归断言检查该组仅有 PROXY，业务组名称筛选和引用仍保持；Shadowrocket 更新后的选择持久性和显示需手机实测。

## 2026-11-11 22:40 UTC+8：补回普通节点手选入口

- cy.conf v5.36、cy-simple.conf v1.30：新增「⚡ 节点选择」select 组，列出所有非信息节点；其中 PROXY 跟随首页所选节点。邮件、AI、Google 均可手动选择跟随该组，保留直接选择 NovixLink / Webshare 节点的选项。
- 这是手动备用入口，无自动测速或故障回退。选择具体 VPS 的业务组不会跟随节点选择变化；首次无保存选择时，业务组默认第一项为节点选择，须按需手选 VPS。
- 现有分流规则仍引用原 PROXY / 业务组，普通流量的原有出口策略不改；节点选择组用于业务组的手动跟随。

## 2026-11-11 20:10 UTC+8：移除自动选点

- cy.conf v5.35、cy-simple.conf v1.29：删除 VPS 自动测速组及其引用；邮件、AI、Google 仅按 NovixLink / Webshare 名称筛选具体节点并纯手选。不再因测速或故障自动切换到其他 VPS。
- 真实订阅仍仅在客户端首页导入，不写入仓库。手选固定的是节点，实际出口 IP 由上游决定。

## 2026-11-11 18:00 UTC+8：两台 VPS 可独立手选

- cy.conf v5.34、cy-simple.conf v1.28：邮件、AI、Google 均为 select，名称筛选统一为 NovixLink / Webshare（忽略大小写、排除信息节点）。精简版邮件/AI 原本可选所有节点，本次收紧为两种 VPS 名称。
- 各组可直接选具体 VPS 节点，或选共用的「♻️ VPS 自动」url-test 组（300 秒检查）；三个组均选自动时共用同一自动出口。手选具体节点可固定出口。
- 先在客户端首页导入两份订阅。Webshare-Private 是原订阅策略组，不是第三个节点；实际 Webshare 节点为两条。仓库不写订阅 URL。
- 名称筛选和选项结构测试通过；iPhone 实机连通性与配置导入仍待验证。

## 2026-11-11 17:00 UTC+8：RackNerd VPS 直连

- `cy.conf v5.33`、`cy-simple.conf v1.27`：新增 `IP-CIDR,192.3.153.152/32,DIRECT,no-resolve`（含 SSH），位于自建 VPS 直连之后、大航海面板之前；经机场节点连接其 SSH 会被断开。分组与 DNS 设置不变。

## 2026-11-11 10:00 UTC+8：补充 ambersearch.de

- `cy.conf v5.32`、`cy-simple.conf v1.26`：新增 `DOMAIN-SUFFIX,ambersearch.de,🤖 AI`，覆盖主域名及全部子域名，位于远程 AI 列表与通用代理规则之前；分组与 DNS 设置不变。

## 2026-11-10 23:48 UTC+8：补充 amber.de 与 exaone.ai 本地 AI 后缀规则

- `cy.conf v5.31`、`cy-simple.conf v1.25`：MetaCubeX `category-ai-!cn.list` 暂未收录 `amber.de` 与 `exaone.ai`，已在两份配置的本地 AI 规则区补充 `DOMAIN-SUFFIX,amber.de,🤖 AI` 与 `DOMAIN-SUFFIX,exaone.ai,🤖 AI`，位于远程 AI 列表与通用代理规则之前。

## 2026-11-10 00:57 UTC+8：显式补齐 Gemini 移动端与共享登录接口

- `cy.conf v5.30`、`cy-simple.conf v1.24`：补齐 Bard、移动端语音、Play/API、共享账号鉴权与图片/静态资源显式规则，统一走原 `🌐 Google`，置于宽泛 AI 分类与可选广告规则之前。
- 用户清单中的域名原本已被 Google 后缀规则覆盖，新增精确条目用于清晰维护与优先级保护，不能据此确认手机故障原因。
- 保留 Google 独立 NovixLink VPS 分组，并标注首页台湾节点不会改变此组出口。保持 WeatherKit 路由/重写、MITM、IPv6 与 block-quic 设置；不添加 no-resolve 域名参数、宽泛关键字或新模块。
- 本地校验配置中的规则顺序与分组；实际 Gemini/Live 仍需手机核对新连接记录。

## 2026-11-09 15:41 UTC+8：Google 改为单层独立 VPS 分组

- `cy.conf v5.29`：Google 与邮件、AI 并列，使用相同的 NovixLink 筛选与 URL 测试参数，独立自动选择 VPS 协议节点。
- `cy-simple.conf v1.23`：Google 保留单层手选，只纳入 NovixLink VPS 节点；原 AI/邮件手选组保持。
- 删除 `🌐 Google 节点` 子组及 Google 到 AI/PROXY/节点池的嵌套选择；需要其他地区出口时使用其他配置文件。
- Google / YouTube / Gemini 继续共用 Google 组；规则、DNS、邮件、其他 AI 和公司/国内直连均未改动，不嵌入私密订阅。

## 2026-11-09 15:27 UTC+8：Google 公司出口可手动切换

- Google / YouTube / Gemini 共用新增 `🌐 Google` 选择组，初始首选原 `🤖 AI`；本机已配置 VPS 时默认走 VPS，仓库的 `VPS_URL` 保持为空。
- 可在公司组选择主代理或其他节点，切换 Google 出口时其他 AI 与邮件仍使用原组。Gemini 主程序和辅助进程统一进入 Google 组。
- MetaCubeX google / google-deepmind / youtube 分类与本地兜底配合，Google AI 分类先于宽泛 AI 分类；完整脚本的普通 Google 兜底保留原广告拦截优先级。
- 其他 AI（含 Grok）、邮件、公司/国内明确直连、DNS 和 WebRTC/QUIC 设计保持。邮件、明确直连与其他独立进程仍是优先例外；纯 IP、未收录域名和已建立连接需在客户端另行验证。

## 2026-11-09：Google 全域名统一固定 VPS 出口（客户端待实测）

- 版本：`cy.conf v5.27`、`cy-simple.conf v1.21`；头部与 `#!name` 一致，最后更新时间统一为 `2026-11-09 12:21 UTC+8`。
- 补齐已合并 Google 分流改动遗漏的版本元数据及说明；本次不再修改配置项或规则，不嵌入私密订阅。
- `cy.conf`、`cy-simple.conf`：在 AI 规则后增加 Google 常用域名本地兜底及 MetaCubeX `classical/google.list`，统一发送到现有 `🤖 AI` 分组。
- `cy.conf`：原 Loyalsoldier `google.txt` 子集的策略由 `PROXY` 调整为 `🤖 AI`，避免旧规则从常规代理组访问 Google。
- 保留邮件独立组、其他海外网站主代理组、中国/公司直连及既有 DNS/QUIC 设置。简约版仍需手动选择 NovixLink VPS 节点。
- 远程规则仅覆盖规则集已收录的 Google 域名；不保证 IP 直连或所有第三方嵌入服务统一出口。需要客户端实测。

本文件记录本目录配置的历史变更，按来源文件分节。历史记录描述当时的修改，当前行为以对应配置为准。后续更新在这里补充，不再累积到配置注释中。

## 2026-11-05 日志整理

- 将三份配置中的头部历史及行内版本、日期记录迁移到本文件；保留用途、使用方法和当前逻辑说明。
- 本次只整理注释，配置内容和功能版本号保持不变。

## cy.conf

### 2026-11-09 15:41 UTC+8 v5.29

- Google 简化为与邮件、AI 并列的独立 VPS 分组；移除节点池与嵌套选择，规则和其他分组保持。

### 2026-11-09 15:27 UTC+8 v5.28

- 新增 Google 公司选择组及独立节点池，Google/YouTube/Gemini 共用出口；默认首选原 AI，其他 AI 与邮件原组保持；不嵌入私密订阅。

### 2026-11-09 12:21 UTC+8 v5.27

- Google 常用域名兜底及完整 `google.list` 统一走 `🤖 AI`；补齐上次合并遗漏的头部版本、`#!name` 和最后更新时间，客户端待实测。

### 2026-11-06 v5.26

- 新增 `DOMAIN,http-intake.logs.us5.datadoghq.com,🤖 AI`，让指定 Claude 日志入口与 Claude 共用 AI 出口；只匹配此完整域名。
- 核对 `api.anthropic.com`、`bridge.claudeusercontent.com`、`downloads.claude.ai`、`platform.claude.com`：已分别被现有 `anthropic.com`、`claudeusercontent.com`、`claude.ai`、`claude.com` 后缀规则覆盖，继续走「🤖 AI」。

### 2026-11-06 v5.25

- 删除 MEXC / Bybit（含欧盟站及相关 API / CDN）共 43 条专用域名规则；交易所按通用分流处理，未命中其他规则时由 `FINAL,PROXY` 兜底。
- 更新配置说明和章节编号；PayPal 仍保留原有支付服务规则。
- 补充 Mistral 拦截排查：去广告模块规则优先于配置文件；模块中的 `ad*` 拦截需要在模块内删除或停用，单改 `cy.conf` 不能覆盖。

### 2026-11-06 v5.24

- 排查 `admin.mistral.ai`：配置没有 `ad*` 通配符拦截，`mistral.ai` 已优先匹配到「🤖 AI」；可选广告规则集继续默认关闭。
- 删除 `weixin`、`wechat`、`qpic` 三条宽泛关键词直连规则，保留现有明确域名后缀，避免无关域名仅因包含这些字符而提前直连。
- 删除 `mexc`、`bytick`、`bybit` 三条宽泛关键词代理规则，保留现有交易所域名后缀和精确域名。
- 补充广告规则维护说明：避免使用 `ad*` 等前缀一刀切拦截，启用广告列表时保持业务域名优先。

### 原头部更新记录

- 最新改动 2026-11-05 v5.23：邮件与 AI 改为自动测速组，只纳入名称含 NovixLink 的自建 VPS 节点（排除信息节点），每 300 秒测试并选择延迟最低的节点。
- 2026-11-05 v5.22：Google 账号登录域名 accounts.google.com 精确匹配并走 AI 组。
- 2026-11-05 v5.21：新增手选组「🤖 AI」（与「📧 邮件」一致，排除信息节点，手动选自建 VPS 节点）；# 4) AI 服务静态域名改走「🤖 AI」，并挂载 MetaCubeX 每日自动更新的 category-ai-!cn.list 纯域名规则集（无 IP 规则，不触发本地 DNS）。
- 2026-11-05 v5.20：新增手选组「📧 邮件」（排除信息节点，手动选自建 VPS 节点）；imap / smtp / pop.gmail.com → 📧 邮件，放在 VPS / 腾讯 ASN 规则之后、其余规则之前。
- 2026-11-05 v5.19：删除交易所专用手选组；MEXC / Bybit / PayPal 共 49 条规则改走 PROXY（跟随首页手选节点）。
- 2026-11-05 v5.18：交易所专用组的信息节点排除再加 更新|提醒|订阅|訂閱。
- 2026-11-05 v5.17：精简——删除 99 条与 Loyalsoldier direct.txt 重复的国内直连域名（保留微信/支付宝/淘宝等后备）；MEXC/Bybit/PayPal 改走新的交易所专用手选组（排除中国与美国节点），删除菲律宾/欧盟/台湾/英国/Bybit 旧组；[Host] 补微信/支付宝/淘宝系统 DNS。
- 2026-11-05 v5.16：GEOIP,CN 去掉 no-resolve→`GEOIP,CN,DIRECT`（v5.15 用 no-resolve 实测仍让微信纯 IP 连接落 FINAL；去掉后直连，实测无 DNS / WebRTC 泄漏）；IP-ASN 不变。
- 2026-11-04 v5.15：微信慢修复——加腾讯 IP-ASN 45090/132203 直连（no-resolve），FINAL 前加回 GEOIP,CN,DIRECT,no-resolve（只对纯 IP 连接生效，不触发 DNS）。
- 2026-11-04 v5.14：修正过时注释（DNS 说明、仓库地址）；头部加最后更新时间。规则不变。
- 2026-11-04 v5.13：DNS 防泄漏——删除 GEOIP,CN（会触发本地解析）；DoH 列表去空格按文档写法。
- 2026-11-04 v5.12：DNS 防泄漏——删除 IP 列表规则集（cncidr/telegramcidr），避免规则匹配时本地解析域名；中国 IP 仍由 GEOIP,CN 直连。
- 2026-11-04 v5.11：DNS 防泄漏——bypass-tun/规则去掉 198.18.0.0/15（Fake-IP 与 TUN DNS 网段），dns-direct-system 关闭。
- 2026-11-04 v5.10：DNS 防泄漏——海外 DoH 经代理(#proxy)查询，备用也经代理，禁止回退系统 DNS。
- 2026-11-04 v5.9：DNS 防泄漏——IP 规则全加 no-resolve，外网 DoH 改 1.1.1.1/8.8.8.8，去掉国内 DoH。
- 2026-11-04 v5.8：VPS 的 SSH（22 端口）走 PROXY，其余仍直连。
- 2026-11-04 v5.7：大航海机场订阅 IP 直连。
- 2026-11-03 v5.6：DNS 恢复 system 优先，修复节点全部超时；规则集改 Loyalsoldier、VPS IP 直连置顶、外网 DoH。历史版本见私有仓库 git 记录。

### 原行内版本与日期说明

- [v5.23] 只按节点名称中的 NovixLink 筛选自建 VPS（忽略大小写），并排除信息节点；节点须已导入 Shadowrocket 首页。
- [2026-11-03] 自建 VPS IP 直连（必须放在第 1 条，no-resolve），使用任何机场订阅时都能直连 VPS
- [2026-11-04] VPS SSH(22) 例外：国内直连被阻断，走 PROXY（须在 VPS 直连之前）
- [2026-11-04] 大航海机场订阅面板 IP 直连（拒绝代理连接）
- [2026-11-04] 腾讯（微信）IP 直连：微信常用 IP 直连（无域名），否则落 FINAL 走代理导致「收取中」慢；no-resolve，域名请求跳过、不触发 DNS
- [v5.20] Gmail 收发信服务器 → 📧 邮件（部分机场节点封邮件端口）；须在 google / proxy 规则集之前
- [v5.21] MetaCubeX 每日自动更新的海外 AI 域名规则集（纯域名 classical 列表，无 IP 规则，不触发本地 DNS 解析）
- [2026-11-03] 改用 Loyalsoldier（L大）surge-rules，GitHub raw release 分支，每日自动更新
- [2026-11-03] 替换原 blackmatrix7 Apple/ChinaMax/Global 列表，顺序同 Loyalsoldier README 白名单模式。
- [2026-11-03] 中国 .cn 域名用系统 DNS
- [v5.17] 国内常用 App 后备域名：系统 DNS（与 [Rule] 后备直连一致）

## cy-simple.conf

### 2026-11-09 15:41 UTC+8 v1.23

- Google 简化为与邮件、AI 并列的独立 VPS 分组；移除节点池与嵌套选择，规则和其他分组保持。

### 2026-11-09 15:27 UTC+8 v1.22

- 新增 Google 公司选择组及独立节点池，Google/YouTube/Gemini 共用出口；默认首选原 AI，其他 AI 与邮件原组保持；不嵌入私密订阅。

### 2026-11-09 12:21 UTC+8 v1.21

- Google 常用域名兜底及完整 `google.list` 统一走 `🤖 AI`；补齐上次合并遗漏的头部版本、`#!name` 和最后更新时间，客户端待实测。

### 2026-11-06 v1.20

- 与完整版一致，补充指定日志域名 `http-intake.logs.us5.datadoghq.com` 的 AI 精确分流。
- 核对 Claude API、Bridge、下载和平台域名均由现有本地后缀规则匹配到「🤖 AI」，无需依赖远程 AI 列表。

### 2026-11-06 v1.19

- 为 Mistral、ChatGPT、Claude、Gemini / AI Studio / NotebookLM、Grok、Copilot、Perplexity、OpenRouter 的常用域名补充本地 AI 分流规则，置于远程规则集之前。
- 远程 AI 列表下载失败时，已列出的服务域名仍匹配「🤖 AI」，避免落入常规代理或后续直连规则；远程列表继续补充其他域名。
- 使用精确域名或带域名边界的后缀匹配，避免 `ad*` 前缀误杀与关键词误匹配。

### 原头部更新记录

- 最新改动 2026-11-05 v1.18：Google 账号登录域名 accounts.google.com 精确匹配并走 AI 组。
- 2026-11-05 v1.17：新增手选组「🤖 AI」（与 cy.conf v5.21 相同）；挂载 MetaCubeX 每日更新的 category-ai-!cn.list 规则集走「🤖 AI」。
- 2026-11-05 v1.16：新增手选组「📧 邮件」（与 cy.conf v5.20 相同）；imap / smtp / pop.gmail.com → 📧 邮件，放在 VPS / 腾讯 ASN 规则之后、其余规则之前。
- 2026-11-05 v1.15：加微信/支付宝/淘宝等后备直连域名与对应 [Host] 系统 DNS（与 cy.conf v5.17 一致）；其余不变。
- 2026-11-05 v1.14：GEOIP,CN 去掉 no-resolve→`GEOIP,CN,DIRECT`（v5.15 用 no-resolve 实测仍让微信纯 IP 连接落 FINAL；去掉后直连，实测无 DNS / WebRTC 泄漏）；IP-ASN 不变。
- 2026-11-04 v1.13：微信慢修复——加腾讯 IP-ASN 45090/132203 直连（no-resolve），FINAL 前加回 GEOIP,CN,DIRECT,no-resolve（只对纯 IP 连接生效，不触发 DNS）。
- 2026-11-04 v1.12：修正过时注释（DNS 说明、仓库地址）；头部加最后更新时间。规则不变。
- 2026-11-04 v1.11：DNS 防泄漏——删除 GEOIP,CN（会触发本地解析）；DoH 列表去空格按文档写法。
- 2026-11-04 v1.10：DNS 防泄漏——删除 IP 列表规则集（cncidr），避免规则匹配时本地解析域名；中国 IP 仍由 GEOIP,CN 直连。
- 2026-11-04 v1.9：DNS 防泄漏——dns-direct-system 关闭。
- 2026-11-04 v1.8：DNS 防泄漏——海外 DoH 经代理(#proxy)查询，备用也经代理，禁止回退系统 DNS。
- 2026-11-04 v1.7：DNS 防泄漏——IP 规则全加 no-resolve，外网 DoH 改 1.1.1.1/8.8.8.8，去掉国内 DoH。
- 2026-11-04 v1.6：VPS 的 SSH（22 端口）走 PROXY，其余仍直连。
- 2026-11-04 v1.5：大航海机场订阅 IP 直连。
- 2026-11-03 v1.4：DNS 恢复 system 优先，修复节点全部超时；VPS IP 直连置顶、外网 DoH、block-quic。历史版本见私有仓库 git 记录。

### 原行内版本与日期说明

- [2026-11-03] 走代理的连接屏蔽 QUIC（UDP 443），强制回落 TCP，防止 UDP 绕行
- [v1.16] 邮件专用手选组：订阅全部节点（排除信息节点），在 App 里手动选一次自建 VPS 节点；iPhone 邮件 App 收 Gmail 用
- [v1.17] AI 专用手选组：订阅全部节点（排除信息节点），在 App 里手动选一次自建 VPS 节点；海外 AI 服务专用
- [2026-11-03] 自建 VPS IP 直连（必须放在第 1 条，no-resolve），使用任何机场订阅时都能直连 VPS
- [2026-11-04] VPS SSH(22) 例外：国内直连被阻断，走 PROXY（须在 VPS 直连之前）
- [2026-11-04] 大航海机场订阅面板 IP 直连（拒绝代理连接）
- [2026-11-04] 腾讯（微信）IP 直连：微信常用 IP 直连（无域名），否则落 FINAL 走代理导致「收取中」慢；no-resolve，域名请求跳过、不触发 DNS
- [v1.16] Gmail 收发信服务器 → 📧 邮件（部分机场节点封邮件端口）；须在其余规则之前
- [v1.15] 国内常用 App 后备直连（direct.txt 下载失败时仍直连；与 cy.conf v5.17 一致）
- 2.5) [v1.17] 海外 AI 服务 → 🤖 AI（MetaCubeX 每日自动更新纯域名规则集，不触发本地 DNS）
- [2026-11-03] 改为 GitHub raw（release 分支）拉取：不再用 jsDelivr @release 缓存，避免规则停更
- [2026-11-03] 中国 .cn 域名用系统 DNS
- [v1.15] 国内常用 App 后备域名：系统 DNS

## cy.conf.bak-20261014-udp

### 原头部更新记录

- v5.3.1: 直连 DNS 和备用 DNS 都锁定 system，避免直连域名回落到公网 DNS 并发。
- v5.3: 公司域名由 [Host] 锁定系统 DNS，允许私网地址，解析失败不回落代理 DNS。
- v5.2: Bybit 欧盟拆开，国内 App 提前直连，地区组回落 PROXY，UDP 不支持改直连。

