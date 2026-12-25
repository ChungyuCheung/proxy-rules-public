// ===== mihomo/tun-metacubex-v4.js v4.1.7 | TUN 模式 + MetaCubeX .mrs 规则 + VPS/静态IP/机场家宽三轨解耦 + 跨平台免填 DNS（mihomo 覆写脚本·第四代）=====
// 最后更新：2026-12-25 17:25 UTC+8
// 第四代（V4）：在第三代（静态住宅链式代理与 🔗 Relay 跨机场容灾）基础上，升级为跨平台（Windows / macOS）免手填 DNS 解耦 + 本地私密配置自动合并工作流。
//   - DNS 解耦：国内公网与 direct-nameserver 走阿里/腾讯 DoH，规避 macOS TUN 下 system DNS 读空；仅公司/局域网保留 system（direct-nameserver-follow-policy: true），家里/公司自动切换；自动补齐 tun.auto-route 与 tun.dns-hijack。
//   - 免重复粘贴（推荐）：私有参数统一维护在本地 mihomo/local-secrets.json（.gitignore 忽略），双击 scripts/build-local-script.cmd 自动生成 mihomo/tun-metacubex-v4.local.js 并同步本机 Bettbox。
// 核心出口三轨解耦：
//   1) 🖥️ VPS：自建 VPS 专属分组（仅收 VPS_URLS 与自建节点，1~3 台清爽独立）
//   2) 🏡 IP Proxy：静态住宅 / ISP 链式代理组（收 IP_PROXIES，通过 🔗 Relay 前置跳板出站；🔗 Relay 可选 ⚡ Relay-Auto 最快机场或 🖥️ VPS 做前置）
//   3) 🏠 Residential：机场家宽 / 住宅 / 原生节点直出组（自动汇总当前订阅 + RELAY_URLS 全部机场中含住宅/家宽/家庭/原生的节点，无需再套 IP 代理；顶部也支持快捷跟随 🖥️ VPS / 🏡 IP Proxy 防风控出口分裂）
// 分组说明（共 10 个全英文策略组）：
//   - ⚡ Proxy：日常上网主组（默认选中 🚀 Auto 自动选线，也可手动切换当前订阅机场节点；隔离自建 VPS、RELAY_URLS、🏠 静态 IP 与信息/空行节点）
//   - 🚀 Auto：日常上网自动测速组（type: url-test，每 1800 秒/30 分钟测速，150ms 防抖优先保稳；供 ⚡ Proxy 默认选用）
//   - 🖥️ VPS：自建 VPS 独立分组（收 VPS_URLS 全部节点及自建节点，绝不混入机场节点）
//   - 🏡 IP Proxy：静态住宅 / ISP 代理组（收 IP_PROXIES，统一绑定 dialer-proxy: 🔗 Relay）
//   - 🏠 Residential：机场家宽 / 住宅 / 原生直出轨道（汇总当前订阅 + RELAY_URLS 含住宅/家宽/家庭/原生的节点，供 🤖 AI / 📧 Foxmail / 🌐 Google 选用）
//   - 📧 Foxmail：邮件组（可选 🖥️ VPS、🏡 IP Proxy、🏠 Residential、⚡ Proxy）
//   - 🤖 AI：核心业务锚点（统一承接 AI 服务、Stripe/Link 支付、人机/KYC/风控验证及主流编程 Agent 进程，可选 🖥️ VPS、🏡 IP Proxy、🏠 Residential、⚡ Proxy）
//   - 🌐 Google：Google/YouTube/Gemini 组（默认跟随 🤖 AI，可切 🖥️ VPS、🏡 IP Proxy、🏠 Residential 或 ⚡ Proxy）
//   - 🔗 Relay：静态 IP 的前置跳板选择组（默认 ⚡ Relay-Auto 自动选最快机场，也可手动切 🖥️ VPS 用自建服务器做前置）
//   - ⚡ Relay-Auto：跨机场前置跳板自动测速池（type: url-test，每 180 秒自动选当前订阅 + RELAY_URLS 中台/日/新/美/韩 ≤1 倍率最低延迟节点，超时自动切换）
// 用法：Bettbox / Clash Verge Rev / FlClash 的「覆写/脚本」里用 raw 链接导入并挂到订阅；关闭「覆写 DNS」（FlClash 还要关「追加系统 DNS」）。需开启 TUN。
// 隐私与同步安全：VPS_URLS、IP_PROXIES 与 RELAY_URLS 只在本机客户端脚本副本填写，仓库中保持为空 []（防同步到公开仓库泄露账密）。
// 更新日志：CHANGELOG.md
const PROXY = "⚡ Proxy"
const AUTO = "🚀 Auto"
const VPS = "🖥️ VPS"
const IP_PROXY = "🏡 IP Proxy"
const MAIL = "📧 Foxmail"
const AI = "🤖 AI"
const GOOGLE = "🌐 Google"
const RESIDENTIAL = "🏠 Residential"
const RELAY = "🔗 Relay"
const RELAY_AUTO = "⚡ Relay-Auto"

// ==================== 仅在本机填写（切勿提交到仓库）====================
// 1) 自建 VPS 订阅链接（Clash/mihomo 格式），逐行粘贴到下面数组，一行一条，行尾保留英文逗号。
//    想要几台填几台（10 台也支持）；留空 [] 则不加载 VPS 订阅。
const VPS_URLS = [
    // "https://example.com/vps-first",
    // "https://example.com/vps-second",
]
// 可选：当前订阅自带节点中额外匹配的名称（正则片段；VPS_URLS 订阅的节点不受名称筛选，全部显示）。
const VPS_EXTRA_FILTER = ""

// 2) 静态住宅 / ISP 代理清单（链式代理：经 🔗 Relay 机场节点前置中转，支持 Oxylabs / Webshare 等服务）
//    支持格式（默认使用 HTTP CONNECT，比 SOCKS5 少 2 次跨国握手，冷建连延迟显著更低）：
//      - "服务器:端口:用户名:密码"（自动命名为 "🏠 ISP-序号 (服务器)"，默认 http）
//      - "自定义名称|服务器:端口:用户名:密码"（自定义节点名，自动补 🏠 前缀；注意自定义名中请勿再包含竖线 |）
//      - 对象格式：{ name: "🏠 US Oxylabs", type: "http", server: "disp.oxylabs.io", port: 8001, username: "user-xxx", password: "xxx" }（如需 SOCKS5 可显式设 type: "socks5"）
//    只在本机 Bettbox / Clash Verge Rev / FlClash 脚本副本里填写，切勿提交到仓库（会泄露代理账密）！
const IP_PROXIES = [
    // "US 美国 Oxylabs|disp.oxylabs.io:8001:user-your_name:your_pass",
    // "198.51.100.10:6321:your_user:your_pass",
]
// URNode 动态住宅家宽节点池（每 5 分钟自动同步：直连进 🏠 Residential，经 🔗 Relay 中转落地进 🏡 IP Proxy；仓库保持为空 ""）
const URNODE_NODES_URL = ""

// 3) 跨机场前置中转订阅池（Clash/mihomo 格式，可选）：
//    可填入多个主力/备用机场订阅链接，节点仅汇入 🔗 Relay 参与最低延迟自动选择与跨机场故障切换，
//    不会混入日常主组 ⚡ Proxy 或业务组；留空 [] 则仅在当前激活订阅内自动选最低延迟节点。
const RELAY_URLS = [
    // "https://example.com/airport-backup-1",
    // "https://example.com/airport-backup-2",
]
// 可选：额外排除不支持二次转发的个别中转节点名称（正则片段，用 | 分隔，如 "台湾C|日本C"；仓库保持为空 ""）。
const RELAY_EXTRA_EXCLUDE = ""
// =====================================================================

// 🔗 Relay 前置中转节点筛选规则（筛选台/日/新/美/韩 ≤1 倍率优质专线节点，排除 >1 倍率、家宽、香港、IPv6、信息公告与 🏠 住宅节点自身）
const RELAY_FILTER =
    "(?i)(台湾|台灣|日本|新加坡|美国|美國|韩国|韓國|Taiwan|Japan|Singapore|United\\s*States|America|Korea|\\b(TW|JP|SG|US|USA|KR)\\b)"
const RELAY_EXCLUDE =
    "(?i)(^🏠|^🔗|家庭|家宽|家寬|住宅|Residential|Oxylabs|Webshare|NovixLink|RackNerd|倍率|(^|[^0-9.])(1\\.[1-9][0-9]*|[2-9][0-9]*(\\.[0-9]+)?)\\s*(x|倍)($|[^a-z0-9])|(^|[^a-z0-9]|ip)x\\s*(1\\.[1-9][0-9]*|[2-9][0-9]*(\\.[0-9]+)?)($|[^0-9])|IPv6|到期|剩余|剩餘|已用|过期|過期|有效期|长期有效|長期有效|永久有效|官网|官網|官方|短地址|最新地址|地址发布|续费|續費|续订|續訂|订阅|訂閱|套餐|重置|流量|距离|距離|网址|網址|客服|防失联|失联|失聯|故障|维护|維護|更新|提醒|通知|公告|使用前|无法使用|無法使用|重新导入|重新導入|请切换|請切換|卡顿|卡頓|稳定性|穩定性|普通节点|普通節點|不保证|不保證|周期|週期|测速|測速|延迟|延遲|无脑|無腦|群组|群組|频道|頻道|教程|优惠|優惠|返利|邀请|邀請|充值|购买|購買|香港|Hong\\s*Kong|\\bHK\\b|expire|traffic|remaining|reset|renew|notice|update|website|ㅤ)"

const RULE_CDN = "https://raw.githubusercontent.com/Loyalsoldier/clash-rules/release"
const MRS_BASE = "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo"

const NODE_FILTER =
    "(?i)(到期|剩余|剩餘|已用|过期|過期|有效期|长期有效|長期有效|永久有效|官网|官網|官方|短地址|最新地址|地址发布|续费|續費|续订|續訂|订阅|訂閱|套餐|重置|流量|距离|距離|网址|網址|客服|防失联|失联|失聯|故障|维护|維護|更新|提醒|通知|公告|使用前|无法使用|無法使用|重新导入|重新導入|请切换|請切換|卡顿|卡頓|稳定性|穩定性|普通节点|普通節點|不保证|不保證|周期|週期|测速|測速|延迟|延遲|无脑|無腦|群组|群組|频道|頻道|教程|优惠|優惠|返利|邀请|邀請|充值|购买|購買|expire|traffic|remaining|reset|renew|notice|update|website|ㅤ)"

// 🏠 Residential 机场家宽/住宅/原生节点筛选正则（跨当前订阅 + RELAY_URLS 汇总筛选，自动排除信息节点与 🏠 静态 IP 代理本身）
const RESIDENTIAL_FILTER =
    "(?i)(住宅|家宽|家寬|家庭|原生|Residential|Homeport|\\bISP\\b)"

// Windows 移动热点默认网段（ICS 固定网关 192.168.137.1/24）：从 TUN 路由层排除，防止开启 strict-route 时拦截手机 DHCP 获取 IP 与热点通信
const TUN_ROUTE_EXCLUDE_CIDRS = [
    "192.168.137.0/24",
]

// ---- 自定义高优先级规则 ----
const CUSTOM_RULES = [
    'DOMAIN-SUFFIX,brightdata.com,' + PROXY,
    'DOMAIN-SUFFIX,oxylabs.io,' + PROXY,
]

// Anthropic IPv6 拒绝（整段 /32 覆盖原两个 /48 子段，防 IPv6 绕过触发 Claude 风控封号）
const ANTHROPIC_IPV6_REJECT_RULES = [
    "IP-CIDR6,2607:6bc0::/32,REJECT,no-resolve",
]

// play.googleapis.com：拒绝 language_server.exe / agy.exe 进程访问
const PLAY_GOOGLEAPIS_PROCESS_REJECT_RULES = [
    "AND,((DOMAIN,play.googleapis.com),(PROCESS-NAME,language_server.exe)),REJECT",
    "AND,((DOMAIN,play.googleapis.com),(PROCESS-NAME,agy.exe)),REJECT",
]

// Foxmail / MailX 进程与 Gmail 收发信服务器，固定走 MAIL 组
const MAIL_PROCESSES = ["Foxmail.exe", "mailx-desktop.exe", "mailx-mcp.exe"]
const MAIL_EXACT_DOMAINS = ["imap.gmail.com", "smtp.gmail.com", "pop.gmail.com"]
const MAIL_SUFFIX_DOMAINS = ["googlemail.com"]

// AI 桌面与编程 Agent 独立进程：走 AI 组（不含通用浏览器/VSCode/node、本地模型下载器 ollama/LM Studio 及高频自更新网关 magpie）
const AI_PROCESSES = [
    // 官方桌面客户端与核心 CLI
    "ChatGPT.exe",
    "Claude.exe",
    "claude.exe",
    "codex.exe",
    "codex-command-runner.exe",
    "codex-code-mode-host.exe",
    "codex-computer-use-swift.exe",
    "copilot.exe",
    "Grok Bot.exe",
    "Perplexity.exe",
    // Today AI 桌面客户端（Windows / macOS）
    "Today.exe",
    "today.exe",
    "Today AI.exe",
    "Today",
    // Meta Muse（Microsoft Store: Facebook.Muse）
    "Muse.Root.exe",
    "Muse.ChromeHost.exe",
    "Muse.FileWorker.exe",
    // 并行多 Agent 编排工作台与桌面 Agent 宿主
    "Alma.exe",
    "alma-server.exe",
    "alma.exe",
    "Croli.exe",
    "croli-server.exe",
    "croli-cli.exe",
    "croli-mcp.exe",
    "croli-computer-helper.exe",
    "Herdr.exe",
    "herdr.exe",
    "T3 Code (Beta).exe",
    "T3 Code.exe",
    "星尘.exe",
    "Orca.exe",
    "orca.exe",
    "Paseo.exe",
    "paseo.exe",
    "OpenCode.exe",
    "opencode-cli.exe",
    "opencode.exe",
    "Nimbalyst.exe",
    "Crystal.exe",
    "Superset.exe",
    "Paradev.exe",
    "Conductor.exe",
    "Claudia.exe",
    "Opcode.exe",
    "Hermes.exe",
    "Mira.exe",
    "Mirasim.exe",
    // AI 原生 IDE 与 Agentic 终端
    "Cursor.exe",
    "cursor-tunnel.exe",
    "Devin.exe",
    "devin.exe",
    "Windsurf.exe",
    "language_server_windows_x64.exe",
    "Kiro.exe",
    "Zed.exe",
    "PearAI.exe",
    "Void.exe",
    "Aide.exe",
    "warp.exe",
    "Warp.exe",
    // 独立 CLI 编程 Agent 与轻量 AI 客户端
    "GooseDesktop.exe",
    "goose.exe",
    "goosed.exe",
    "amp.exe",
    "droid.exe",
    "kilo.exe",
    "aider.exe",
    "crush.exe",
    "plandex.exe",
    "codebuff.exe",
    "ChatWise.exe",
    "chatwise.exe",
    "Chatbox.exe",
    // 移动端包名
    "com.anthropic.claude",
    "com.openai.chatgpt",
    "ai.today.android.app",
    "com.huihe.today",
]

// 支付与风控专属进程（Google 钱包与 Stripe Link：与 🤖 AI 共用同一出口防风控分裂）
const PAYMENT_RISK_PROCESSES = [
    "com.google.android.apps.walletnfcrel",
    "com.stripe.link.android",
]

// PayPal 生态 App 进程/包名（Android / 桌面端）：固定走 🖥️ VPS
const PAYPAL_PROCESSES = [
    "com.paypal.android.p2pmobile",
    "com.paypal.merchant.client",
    "com.paypal.here",
    "com.venmo",
    "com.xoom.android.app",
    "com.zettle.android",
]

// PayPal 生态域名与支付网关后缀：固定走 🖥️ VPS（置于直连 cn 与广告拦截 reject 之前）
const PAYPAL_SUFFIX_DOMAINS = [
    "paypal.com",
    "paypalobjects.com",
    "paypal.me",
    "paypal.cn",
    "py.pl",
    "paypal-communication.com",
    "paypal-community.com",
    "paypal-corp.com",
    "paypal-credit.com",
    "paypal-mktg.com",
    "paypal-notify.com",
    "paypal-portal.com",
    "paypal-prepaid.com",
    "paypal-rewards.com",
    "paypal-search.com",
    "paypal-shopping.com",
    "paypal-status.com",
    "paypal-support.com",
    "paypal-techsupport.com",
    "paypalhere.com",
    "paypalgivingfund.org",
    "paypalinc.com",
    "paypalsdk.com",
    "paypal.com.hk",
    "paypal.com.sg",
    "paypal.com.tw",
    "paypal.co.uk",
    "paypal.de",
    "paypal.fr",
    "paypal.jp",
    "paypal.ca",
    "paypal.com.au",
    "braintree-api.com",
    "braintreegateway.com",
    "braintreepayments.com",
    "venmo.com",
    "xoom.com",
    "hyperwallet.com",
    "zettle.com",
    "izettle.com",
]

// Claude 第三方入口精确匹配，优先于 Google 规则集和通用第三方分流。
const CLAUDE_EXACT_DOMAINS = [
    "api-iam.intercom.io",
    "nexus-websocket-a.intercom.io",
    "us5.datadoghq.com",
    "us.sentry.io",
    "siftscience.com",
    "fcmtoken.googleapis.com",
    "http-intake.logs.us5.datadoghq.com",
]

// 海外 AI 高频静态域名兜底（配合每日自动更新的 MetaCubeX category-ai-!cn.mrs 规则集，固定走 AI 组）
const AI_EXACT_DOMAINS = [
    "copilot.microsoft.com",
    "copilot-proxy.githubusercontent.com",
    "alma-relay.yetoneful.workers.dev",
    // Meta Muse / Meta AI 登录认证与专用 API 域（防 WebView2 出口分裂，不误伤常规 facebook.com / meta.com 浏览）
    "auth.meta.com",
    "od.auth.meta.com",
    "accountscenter.meta.com",
    "meta.graph.meta.com",
    "shortwave.facebook.com",
]

const AI_SUFFIX_DOMAINS = [
    "chatgpt.com",
    "openai.com",
    "openaiapi.com",
    "oaiusercontent.com",
    "oaistatic.com",
    "sora.com",
    "ai.com",
    "chat.com",
    "ant.dev",
    "anthropic.com",
    "anthropic.com.cdn.cloudflare.net",
    "anthropic.auth0.com",
    "anthropic.team",
    "anthropic-com.ghost.io",
    "servd-anthropic-website.b-cdn.net",
    "browser-intake-us5-datadoghq.com",
    "antspace.dev",
    "chatbotclaude.com",
    "clau.de",
    "claude.ai",
    "claude.app",
    "claude.com",
    "claude.dev",
    "claude.new",
    "claude.site",
    "claudeacademy.com",
    "claudemcpclient.com",
    "claudemcpcontent.com",
    "claudepages.dev",
    "claudestudio.com",
    "claudeusercontent.com",
    "modelcontextprotocol.io",
    "featuregates.org",
    "statsigapi.net",
    "statsig.com",
    "x.ai",
    "grok.com",
    "grok.x.com",
    "copilot.cloud.microsoft",
    "githubcopilot.com",
    // 编程 Agent、多 Agent 编排工作台与 AI 原生 IDE
    "alma.now",
    "croli.net",
    "herdr.dev",
    "yansu.app",
    "t3.codes",
    "t3.chat",
    "orca.dev",
    "onorca.dev",
    "stably.ai",
    "paseo.sh",
    "opencode.ai",
    "models.dev",
    "nimbalyst.com",
    "crystl.dev",
    "vibekanban.com",
    "superset.sh",
    "paradev.io",
    "conductor.build",
    "agentsroom.dev",
    "codeagentswarm.com",
    "terragonlabs.com",
    "cursor.com",
    "cursor.sh",
    "cursorapi.com",
    "windsurf.com",
    "codeium.com",
    "devin.ai",
    "devinenterprise.com",
    "cognition.ai",
    "kiro.dev",
    "ampcode.com",
    "sourcegraph.com",
    "augmentcode.com",
    "factory.ai",
    "f7i.ai",
    "cline.bot",
    "roocode.com",
    "kilo.ai",
    "continue.dev",
    "supermaven.com",
    "tabnine.com",
    "qodo.ai",
    "codium.ai",
    "blackbox.ai",
    "zed.dev",
    "warp.dev",
    "pearai.app",
    "trypear.ai",
    "voideditor.com",
    "aide.dev",
    "trae.ai",
    "codebuff.com",
    "aider.chat",
    "plandex.ai",
    "openhands.dev",
    "all-hands.dev",
    "pieces.app",
    // 云端全栈构建与通用自主 Agent
    "v0.dev",
    "v0.app",
    "bolt.new",
    "lovable.dev",
    "replit.com",
    "replit.dev",
    "manus.im",
    "genspark.ai",
    // Agent MCP 枢纽、云沙盒与联网检索 API
    "smithery.ai",
    "glama.ai",
    "composio.dev",
    "e2b.dev",
    "daytona.io",
    "browserbase.com",
    "exa.ai",
    "tavily.com",
    "firecrawl.dev",
    // 桌面 AI 客户端与高速推理平台
    "chatwise.app",
    "chatboxai.app",
    "cherry-ai.com",
    "lobehub.com",
    "lobechat.com",
    "typingmind.com",
    "monica.im",
    "msty.app",
    "jan.ai",
    "anythingllm.com",
    "cerebras.ai",
    "sambanova.ai",
    "deepinfra.com",
    "baseten.co",
    "fal.ai",
    "nousresearch.com",
    "mirasim.ai",
    "perplexity.ai",
    "poe.com",
    "quora.com",
    "huggingface.co",
    "hf.co",
    "hf.space",
    "cdn-lfs.huggingface.co",
    "openrouter.ai",
    "mistral.ai",
    "meta.ai",
    "dify.ai",
    "you.com",
    "phind.com",
    "character.ai",
    "replicate.com",
    "together.ai",
    "cohere.com",
    "groq.com",
    "fireworks.ai",
    "amber.de",
    "ambersearch.de",
    "exaone.ai",
    // Today AI（主域、开发域及关联 .cn 静态/下载/制品域）
    "today.ai",
    "todayai.dev",
    "todayai.cn",
    "mytoday.cn",
]

// Anthropic IPv4 地址段（含 AS399358 官方入站网段与托管所用的 GCP 网段；均带 no-resolve 不影响域名分流）。
const AI_IP_CIDRS = [
    "34.8.0.0/16",
    "160.79.104.0/21",
    "153.61.208.0/20",
    "153.61.224.0/22",
]

// 核心支付、强人机验证与指纹检测域名：统一归口「🤖 AI」，确保与 AI 服务严格共用同一出口防风控分裂（置于广告拦截 reject 之前；与 Shadowrocket cy.conf 100% 一致）
const PAYMENT_RISK_SUFFIX_DOMAINS = [
    "stripe.com",
    "stripe.network",
    "stripecdn.com",
    "link.com",
    "link.co",
    "onelink.com",
    "withpersona.com",
    "yoti.com",
    "hcaptcha.com",
    "challenges.cloudflare.com",
    "recaptcha.net",
    "clerk.com",
    "clerk.accounts.dev",
    "siftscience.com",
    "webshare.io",
    "ipinfo.io",
]

// 通用外网内嵌组件与遥测/统计域名：走主代理「⚡ Proxy」，避免拖慢普通页面首屏（Claude 专用的 2 个 intercom 入口已在上方精确走 🤖 AI）。
// 仍置于广告拦截 reject 之前，防止开启广告拦截后脚本被拦破坏页面；与 Shadowrocket cy.conf 100% 一致。
const TELEMETRY_SUFFIX_DOMAINS = [
    "intercom.io",
    "intercomcdn.com",
    "intercomassets.com",
    "intercom-messenger.com",
    "sentry.io",
    "datadoghq.com",
    "browser-intake-datadoghq.com",
    "growthbook.io",
    "usefathom.com",
    "segment.io",
]

// 公司/内网域名: 一律直连
const COMPANY_DOMAINS = [
    "huinor.com",
    "huitone.com",
    "synology.me",
    "kunyi-gzzc.com",
    "kunyi-gz.com",
    "kunqi-dev.com",
    "kunqi-demo.com",
    "kunqi-test.com",
    "kunyi-pro",
    "kunqi-gz",
    "jiandui.online",
    "ooioo.work",
]

const IP_CHECK_DOMAINS = [
    'icanhazip.com',
    'ippure.com',
]

const MICROSOFT_AUTH_DOMAINS = [
    "login.live.com",
    "account.live.com",
    "login.microsoftonline.com",
    "login.windows.net",
    "sts.windows.net",
    "clientconfig.passport.net",
]

const MICROSOFT_AUTH_SUFFIXES = [
    "msauth.net",
    "msftauth.net",
    "msauthimages.net",
    "msftauthimages.net",
    "microsoftonline-p.com",
]

function toSuffixRules(list, policy) {
    return list.map(d => `DOMAIN-SUFFIX,${d},${policy}`)
}
function toExactRules(list, policy) {
    return list.map(d => `DOMAIN,${d},${policy}`)
}

const WEBRTC_STUN_TURN_PORTS =
    'OR,((DST-PORT,3478-3481),(DST-PORT,5349),(DST-PORT,19302-19309))'

// 同公司服务共用选择组；默认跟随 AI/VPS，可在客户端手选其他节点。
const GOOGLE_PROCESSES = [
    "Gemini.exe",
    "GeminiAppLauncher.exe",
    "GeminiCrashpadHandler.exe",
    "Antigravity.exe",
    "Antigravity IDE.exe",
    "agy.exe",
    "language_server.exe",
    "com.android.vending",
]
// Gemini 移动端及共享登录/资源接口：在广告规则和宽泛 AI 分类之前匹配。
const GOOGLE_AI_EXACT_DOMAINS = [
    "assistant-s3-pa.googleapis.com",
    "speechs3proto2-pa.googleapis.com",
    "play.googleapis.com",
    "www.googleapis.com",
    "apis.google.com",
    "ogs.google.com",
    "myaccount.google.com",
    "www.google.com",
    "oauth2.googleapis.com",
    "lh3.googleusercontent.com",
    "www.gstatic.com",
    "ssl.gstatic.com",
    "accounts.gstatic.com",
    "content-autofill.googleapis.com",
    "accounts.google.com",
    "ai.google.dev",
    "alkalicore-pa.clients6.google.com",
    "alkalimakersuite-pa.clients6.google.com",
    "alkalimena-pa.clients6.google.com",
    "webchannel-alkalimakersuite-pa.clients6.google.com",
    "geminiweb-pa.clients.google.com",
    "geminiweb-pa.clients6.google.com",
    "appsgenaiserver-pa.clients.google.com",
    "appsgenaiserver-pa.clients6.google.com",
    "appsgenaiserver-pa.googleapis.com",
    "cloudaicompanion.googleapis.com",
    "cloudcode-pa.googleapis.com",
    "daily-cloudcode-pa.googleapis.com",
    "notebooklm-pa.googleapis.com",
    "notebooklm.googleapis.com",
    "antigravity-pa.googleapis.com",
    "antigravity.googleapis.com",
]
const GOOGLE_AI_SUFFIX_DOMAINS = [
    "bard.google.com",
    "gemini.google.com",
    "gemini.google",
    "aistudio.google.com",
    "makersuite.google.com",
    "notebooklm.google.com",
    "notebooklm.google",
    "deepmind.google",
    "deepmind.com",
    "antigravity.google",
    "antigravity-unleash.goog",
    "generativelanguage.googleapis.com",
    "proactivebackend-pa.googleapis.com",
    "aisandbox-pa.googleapis.com",
    "aida.googleapis.com",
    "jules.google.com",
    "labs.google.com",
]
const GOOGLE_SUFFIX_DOMAINS = [
    "google.com",
    "googleapis.com",
    "gstatic.com",
    "googleusercontent.com",
    "ggpht.com",
    "googlevideo.com",
    "youtube.com",
    "youtu.be",
    "ytimg.com",
    "youtube-nocookie.com",
    "googleadservices.com",
    "google.dev",
    "gmail.com",
    "gemini.google",
    "notebooklm.google",
    "deepmind.google",
    "deepmind.com",
    "antigravity.google",
    "antigravity-unleash.goog",
]

function companyProxyGroups(vpsOn, otherProviders) {
    return [
        { name: GOOGLE, proxies: [AI, PROXY] },
    ].map((group) => ({
        ...group,
        type: "select",
        ...(vpsOn
            ? { "include-all-proxies": true, ...(otherProviders.length ? { use: otherProviders } : {}) }
            : { "include-all": true }),
        "exclude-filter": NODE_FILTER,
    }))
}

// 仅对常用 Google 域名的 UDP 443 回退 TCP；必须先于进程/域名代理规则。
function googleQuicRule() {
    const domains = GOOGLE_SUFFIX_DOMAINS.map((d) => `(DOMAIN-SUFFIX,${d})`).join(",")
    return "AND,((NETWORK,udp),(DST-PORT,443),(OR,(" + domains + "))),REJECT"
}

// 从 AI 分类中先分出 Google，避免宽泛 AI 规则抢先匹配。
function companyAiRules() {
    return [
        ...GOOGLE_AI_EXACT_DOMAINS.map((d) => "DOMAIN," + d + "," + GOOGLE),
        ...GOOGLE_AI_SUFFIX_DOMAINS.map((d) => "DOMAIN-SUFFIX," + d + "," + GOOGLE),
        "RULE-SET,google_ai," + GOOGLE,
    ]
}

// 常见域名本地兜底；完整版仍在既有广告拦截之后匹配。
function companyDomainRules() {
    return [
        ...GOOGLE_SUFFIX_DOMAINS.map((d) => "DOMAIN-SUFFIX," + d + "," + GOOGLE),
    ]
}

function companyRemoteRules() {
    return [
        "RULE-SET,youtube," + GOOGLE,
        "RULE-SET,google," + GOOGLE,
    ]
}

function main(config) {
    if (!config || typeof config !== 'object') config = {}
    delete config['interface-name']
    if (Array.isArray(config.proxies)) {
        for (const proxy of config.proxies) {
            if (proxy && typeof proxy === 'object') {
                delete proxy['interface-name']
            }
        }
    }
    if (!config.tun || typeof config.tun !== 'object' || Array.isArray(config.tun)) {
        config.tun = {}
    }
    config.tun['auto-detect-interface'] = true
    if (config.tun['auto-route'] === undefined) {
        config.tun['auto-route'] = true
    }
    if (!Array.isArray(config.tun['dns-hijack']) || config.tun['dns-hijack'].length === 0) {
        config.tun['dns-hijack'] = ['any:53', 'tcp://any:53']
    }
    const existingRouteExcludes = Array.isArray(config.tun['route-exclude-address'])
        ? config.tun['route-exclude-address'].filter(x => typeof x === 'string' && x.trim() !== '').map(x => x.trim())
        : []
    for (const cidr of TUN_ROUTE_EXCLUDE_CIDRS) {
        if (!existingRouteExcludes.includes(cidr)) {
            existingRouteExcludes.push(cidr)
        }
    }
    config.tun['route-exclude-address'] = existingRouteExcludes
    if (Array.isArray(config.tun['inet4-route-exclude-address']) && config.tun['inet4-route-exclude-address'].length > 0) {
        for (const cidr of TUN_ROUTE_EXCLUDE_CIDRS) {
            if (!config.tun['inet4-route-exclude-address'].includes(cidr)) {
                config.tun['inet4-route-exclude-address'].push(cidr)
            }
        }
    }

    // ---- 0. 多 IP 并发建连 + TCP 保活 ----
    config["tcp-concurrent"] = true
    config["keep-alive-interval"] = 15
    config["keep-alive-idle"] = 15
    config["disable-keep-alive"] = false
    // PROCESS-NAME 规则依赖进程匹配
    if (!config["find-process-mode"] || config["find-process-mode"] === "off") {
        config["find-process-mode"] = "strict"
    }

    // ---- 1. 手动选择组 + Foxmail 组 + AI 组 + 跨机场 Relay 订阅池 ----
    // 自建 VPS provider（my-vps-1…N）与跨机场中转 provider（my-relay-1…N），均仅在本机填写时创建并与日常主组隔离
    const vpsUrls = Array.isArray(VPS_URLS) ? VPS_URLS.filter(u => typeof u === "string" && u.trim() !== "").map(u => u.trim()) : []
    const vpsProviderNames = vpsUrls.map((_, i) => "my-vps-" + (i + 1))
    const relayUrls = Array.isArray(RELAY_URLS) ? RELAY_URLS.filter(u => typeof u === "string" && u.trim() !== "").map(u => u.trim()) : []
    const relayProviderNames = relayUrls.map((_, i) => "my-relay-" + (i + 1))
    const urnodeOn = typeof URNODE_NODES_URL === "string" && URNODE_NODES_URL.trim() !== ""
    const urnodeProviders = urnodeOn ? ["my-urnode-direct", "my-urnode-relay"] : []
    const customProvidersOn = vpsUrls.length > 0 || relayUrls.length > 0 || urnodeOn
    if (customProvidersOn) {
        if (!config["proxy-providers"] || typeof config["proxy-providers"] !== "object" || Array.isArray(config["proxy-providers"])) {
            config["proxy-providers"] = {}
        }
        if (urnodeOn) {
            const urnBase = URNODE_NODES_URL.trim()
            const sep = urnBase.includes("?") ? "&" : "?"
            config["proxy-providers"]["my-urnode-direct"] = {
                type: "http",
                url: urnBase + sep + "mode=direct",
                interval: 300,
                "exclude-filter": "中转|~",
                path: "./providers/my-urnode-direct.yaml",
                "health-check": {
                    enable: true,
                    url: "https://www.gstatic.com/generate_204",
                    interval: 300,
                },
            }
            config["proxy-providers"]["my-urnode-relay"] = {
                type: "http",
                url: urnBase + sep + "mode=relay",
                interval: 300,
                "exclude-filter": "中转|~",
                override: {
                    "dialer-proxy": RELAY,
                    "additional-suffix": " ·经Relay中转",
                },
                path: "./providers/my-urnode-relay.yaml",
                "health-check": {
                    enable: true,
                    url: "https://www.gstatic.com/generate_204",
                    interval: 300,
                },
            }
        }
        vpsUrls.forEach((url, i) => {
            config["proxy-providers"][vpsProviderNames[i]] = {
                type: "http",
                url,
                // 订阅经「⚡ Proxy」（机场节点）下载：国内直连海外 VPS 的明文 http 常被重置（EOF）
                proxy: PROXY,
                interval: 86400,
                path: "./providers/" + vpsProviderNames[i] + ".yaml",
                "health-check": {
                    enable: true,
                    url: "https://www.gstatic.com/generate_204",
                    interval: 300,
                },
            }
        })
        relayUrls.forEach((url, i) => {
            config["proxy-providers"][relayProviderNames[i]] = {
                type: "http",
                url,
                proxy: PROXY,
                interval: 86400,
                path: "./providers/" + relayProviderNames[i] + ".yaml",
                "health-check": {
                    enable: true,
                    url: "https://www.gstatic.com/generate_204",
                    interval: 180,
                },
            }
        })
    }

    const otherProviders = Object.keys(config["proxy-providers"] || {}).filter(
        n => !vpsProviderNames.includes(n) && !relayProviderNames.includes(n) && !urnodeProviders.includes(n)
    )

    config["proxy-groups"] = [
        {
            name: PROXY,
            type: "select",
            // 默认首位为自动选择最快节点，其余仍可手动点选当前订阅机场节点
            proxies: [AUTO],
            // 启用 my-vps / my-relay 时，主组不纳入这些专用 provider（订阅自带的 provider 仍保留）
            ...(customProvidersOn
                ? { "include-all-proxies": true, ...(otherProviders.length ? { use: otherProviders } : {}) }
                : { "include-all": true }),
            "exclude-filter": NODE_FILTER,
        },
        // 业务组在 cyVpsSelectors 中统一重建为纯手选 select 组（含链式静态住宅节点与 VPS 节点）
        { name: MAIL, type: "select", proxies: [PROXY] },
        { name: AI, type: "select", proxies: [PROXY] },
        ...companyProxyGroups(customProvidersOn, otherProviders),
    ]

    // ---- 2. MetaCubeX meta-rules-dat (.mrs) 规则集 ----
    // Loyalsoldier → MetaCubeX 对应关系与 Loyalsoldier README 中的 geosite/geoip 一致。
    const mrs = (behavior, kind, name, key) => ({
        type: "http",
        behavior,
        format: "mrs",
        url: MRS_BASE + "/" + kind + "/" + name + ".mrs",
        path: "./ruleset/meta/" + kind + "-" + key + ".mrs",
        interval: 86400,
        proxy: PROXY,
    })

    config["rule-providers"] = {
        reject: mrs("domain", "geosite", "category-ads-all", "reject"),
        icloud: mrs("domain", "geosite", "icloud@cn", "icloud"),
        apple: mrs("domain", "geosite", "apple@cn", "apple"),
        ai: mrs("domain", "geosite", "category-ai-!cn", "ai"),
        google: mrs("domain", "geosite", "google", "company-google"),
        google_ai: mrs("domain", "geosite", "google-deepmind", "company-google-deepmind"),
        youtube: mrs("domain", "geosite", "youtube", "company-youtube"),
        proxy: mrs("domain", "geosite", "geolocation-!cn", "proxy"),
        direct: mrs("domain", "geosite", "cn", "direct"),
        private: mrs("domain", "geosite", "private", "private"),
        gfw: mrs("domain", "geosite", "gfw", "gfw"),
        "tld-not-cn": mrs("domain", "geosite", "tld-!cn", "tld-not-cn"),
        telegramcidr: mrs("ipcidr", "geoip", "telegram", "telegramcidr"),
        cncidr: mrs("ipcidr", "geoip", "cn", "cncidr"),
        lancidr: mrs("ipcidr", "geoip", "private", "lancidr"),
        // 进程名规则 (PROCESS-NAME)，MetaCubeX 无 mrs 等价（mrs 只支持 domain/ipcidr），保留 Loyalsoldier。
        applications: {
            type: "http",
            behavior: "classical",
            format: "yaml",
            url: RULE_CDN + "/applications.txt",
            path: "./ruleset/loyalsoldier/applications.yaml",
            interval: 86400,
            proxy: PROXY,
        },
    }
    const microsoftAuthDomainRules = toExactRules(MICROSOFT_AUTH_DOMAINS, "DIRECT")
    const microsoftAuthSuffixRules = toSuffixRules(MICROSOFT_AUTH_SUFFIXES, "DIRECT")

    // ---- 3. 主规则，丢弃订阅自带 rules ----
    config.rules = [
        "IP-CIDR,127.0.0.0/8,DIRECT,no-resolve",
        "IP-CIDR,10.0.0.0/8,DIRECT,no-resolve",
        "IP-CIDR,172.16.0.0/12,DIRECT,no-resolve",
        "IP-CIDR,192.168.137.0/24,DIRECT,no-resolve",
        "IP-CIDR,192.168.0.0/16,DIRECT,no-resolve",
        "IP-CIDR,100.64.0.0/10,DIRECT,no-resolve",
        "IP-CIDR,169.254.0.0/16,DIRECT,no-resolve",

        "IP-CIDR6,::1/128,DIRECT,no-resolve",
        "IP-CIDR6,fc00::/7,DIRECT,no-resolve",
        "IP-CIDR6,fe80::/10,DIRECT,no-resolve",
        ...ANTHROPIC_IPV6_REJECT_RULES,
        ...PLAY_GOOGLEAPIS_PROCESS_REJECT_RULES,

        googleQuicRule(),
        // 独立应用进程优先匹配（Google / AI / 支付风控同 AI 出口 / PayPal）
        ...GOOGLE_PROCESSES.map(p => `PROCESS-NAME,${p},${GOOGLE}`),
        ...AI_PROCESSES.map(p => `PROCESS-NAME,${p},${AI}`),
        ...PAYMENT_RISK_PROCESSES.map(p => `PROCESS-NAME,${p},${AI}`),
        ...PAYPAL_PROCESSES.map(p => `PROCESS-NAME,${p},${VPS}`),

        // Foxmail 与 Gmail 收发信服务器走 MAIL 组（置于其他规则之前）
        ...MAIL_PROCESSES.map(p => `AND,((PROCESS-NAME,${p}),(NOT,((GEOIP,CN,no-resolve)))),${MAIL}`),
        ...toExactRules(MAIL_EXACT_DOMAINS, MAIL),
        ...toSuffixRules(MAIL_SUFFIX_DOMAINS, MAIL),

        WEBRTC_STUN_TURN_PORTS + ',' + PROXY,
        WEBRTC_STUN_TURN_PORTS + ',REJECT',

        ...CUSTOM_RULES,
        ...toSuffixRules(PAYPAL_SUFFIX_DOMAINS, VPS),

        ...toSuffixRules(IP_CHECK_DOMAINS, PROXY),
        ...toSuffixRules(COMPANY_DOMAINS, "DIRECT"),
        ...microsoftAuthDomainRules,
        ...microsoftAuthSuffixRules,

        "DOMAIN-SUFFIX,windows.com,DIRECT",
        "DOMAIN-SUFFIX,windowsupdate.com,DIRECT",
        "DOMAIN-SUFFIX,msftconnecttest.com,DIRECT",
        "DOMAIN-SUFFIX,msftncsi.com,DIRECT",
        "DOMAIN-SUFFIX,microsoftapp.net,DIRECT",
        "DOMAIN-SUFFIX,s-microsoft.com,DIRECT",
        "DOMAIN-SUFFIX,msedge.net,DIRECT",
        "DOMAIN-SUFFIX,msocdn.com,DIRECT",

        // Claude 指定主机优先走 AI，常规 Google 和 Residential 规则随后匹配。
        ...toExactRules(CLAUDE_EXACT_DOMAINS, AI),
        ...companyAiRules(),
        ...toExactRules(AI_EXACT_DOMAINS, AI),
        ...toSuffixRules(AI_SUFFIX_DOMAINS, AI),
        "RULE-SET,ai," + AI,
        ...AI_IP_CIDRS.map(c => "IP-CIDR," + c + "," + AI + ",no-resolve"),
        ...toSuffixRules(PAYMENT_RISK_SUFFIX_DOMAINS, AI),
        ...toSuffixRules(TELEMETRY_SUFFIX_DOMAINS, PROXY),
        "DOMAIN-SUFFIX,discord.com," + PROXY,
        "DOMAIN-SUFFIX,discordapp.com," + PROXY,
        "DOMAIN-SUFFIX,discordapp.net," + PROXY,
        "DOMAIN-SUFFIX,discord.gg," + PROXY,
        "DOMAIN-SUFFIX,discord.media," + PROXY,
        "DOMAIN-SUFFIX,discordstatus.com," + PROXY,
        "DOMAIN-SUFFIX,discordcdn.com," + PROXY,

        "RULE-SET,applications,DIRECT,no-resolve",
        "RULE-SET,private,DIRECT",
        "RULE-SET,reject,REJECT",
        // 保留广告拦截优先级，常用公司域名在此兜底。
        ...companyDomainRules(),
        "RULE-SET,icloud,DIRECT",
        "RULE-SET,apple,DIRECT",
        ...companyRemoteRules(),
        "RULE-SET,proxy," + PROXY,
        "RULE-SET,direct,DIRECT",
        "RULE-SET,lancidr,DIRECT,no-resolve",
        "RULE-SET,cncidr,DIRECT,no-resolve",
        "RULE-SET,gfw," + PROXY,
        "RULE-SET,tld-not-cn," + PROXY,
        "RULE-SET,telegramcidr," + PROXY + ",no-resolve",

        "GEOIP,LAN,DIRECT,no-resolve",
        "GEOIP,CN,DIRECT,no-resolve",
        "MATCH," + PROXY,
    ]

    // ---- 4. DNS ----
    const dns = {}
    dns.enable = true
    dns["enhanced-mode"] = "fake-ip"
    dns["fake-ip-range"] = "198.18.0.1/16"
    dns.nameserver = ["https://8.8.8.8/dns-query#" + PROXY, "https://8.8.4.4/dns-query#" + PROXY]
    dns["direct-nameserver"] = CY_NODE_DOH.slice()
    dns["direct-nameserver-follow-policy"] = true
    dns["default-nameserver"] = ["223.5.5.5", "119.29.29.29"]
    dns["proxy-server-nameserver"] = CY_NODE_DOH.slice()
    dns["cache-algorithm"] = "arc"
    dns["use-system-hosts"] = true

    const filter = []
    for (const d of COMPANY_DOMAINS) {
        const item = "+." + d
        if (!filter.includes(item)) filter.push(item)
    }
    for (const item of ["+.lan", "localhost", "+.local", "+.home.arpa"]) {
        if (!filter.includes(item)) filter.push(item)
    }
    dns["fake-ip-filter"] = filter

    const policy = {}
    const LAN_DNS = "system"
    for (const d of COMPANY_DOMAINS) policy["+." + d] = LAN_DNS
    for (const item of ["+.lan", "+.local", "+.home.arpa"]) policy[item] = LAN_DNS
    policy["+.cn"] = CY_NODE_DOH.slice()
    dns["nameserver-policy"] = policy

    config.dns = dns
    return cyVpsSelectors(cyHarden20261103(config))
}

// 解析 IP_PROXIES，生成绑定 dialer-proxy: 🔗 Relay 的 http/socks5 静态住宅/ISP 代理节点（默认 http 省去 2 次握手 RTT）
function cyParseIpProxies(list) {
    if (!Array.isArray(list)) return []
    const out = []
    list.forEach((raw) => {
        if (!raw) return
        if (typeof raw === "object") {
            const server = String(raw.server || "").trim()
            const port = Number(raw.port)
            if (!server || !Number.isFinite(port) || port <= 0) return
            const baseName = raw.name ? String(raw.name).trim() : `🏠 ISP-${out.length + 1} (${server})`
            const name = baseName.startsWith("🏠") ? baseName : `🏠 ${baseName}`
            const node = {
                name,
                type: raw.type ? String(raw.type).trim() : "http",
                server,
                port,
                "dialer-proxy": raw["dialer-proxy"] || RELAY,
            }
            if (raw.username !== undefined && raw.username !== "") node.username = String(raw.username)
            if (raw.password !== undefined && raw.password !== "") node.password = String(raw.password)
            out.push(node)
            return
        }
        if (typeof raw !== "string") return
        let text = raw.trim()
        if (!text) return
        let customName = ""
        if (text.includes("|")) {
            const splitIndex = text.indexOf("|")
            customName = text.slice(0, splitIndex).trim()
            text = text.slice(splitIndex + 1).trim()
        }
        const parts = text.split(":")
        if (parts.length < 2) return
        const server = parts[0].trim()
        const port = Number(parts[1].trim())
        const username = parts[2] !== undefined ? parts[2].trim() : ""
        const password = parts.slice(3).join(":").trim()
        if (!server || !Number.isFinite(port) || port <= 0) return
        const baseName = customName || `🏠 ISP-${out.length + 1} (${server})`
        const name = baseName.startsWith("🏠") ? baseName : `🏠 ${baseName}`
        const node = {
            name,
            type: "http",
            server,
            port,
            "dialer-proxy": RELAY,
        }
        if (username) node.username = username
        if (password) node.password = password
        out.push(node)
    })
    return out
}

// 重建业务选择组与三轨出口组（🖥️ VPS / 🏡 IP Proxy / 🏠 Residential / 🔗 Relay + ⚡ Relay-Auto）
function cyVpsSelectors(config) {
    const ipProxies = cyParseIpProxies(typeof IP_PROXIES !== "undefined" ? IP_PROXIES : [])
    const ipProxyNames = ipProxies.map(p => p.name)
    if (ipProxies.length) {
        if (!Array.isArray(config.proxies)) config.proxies = []
        config.proxies = config.proxies.filter(p => p && !ipProxyNames.includes(p.name)).concat(ipProxies)
    }

    const extra = typeof VPS_EXTRA_FILTER === "string" && VPS_EXTRA_FILTER.trim() !== "" ? "|" + VPS_EXTRA_FILTER.trim() : ""
    const vpsPattern = "NovixLink|^Novix-|RackNerd|^XUI-Direct$|^(WARP|VPNGate|Direct)-(Reality|Hy2)$" + extra
    const ipInlinePattern = "Oxylabs|Webshare"
    const excluded = new RegExp(NODE_FILTER.replace("(?i)", ""), "i")
    const vpsInlineNames = [...new Set((config.proxies || []).filter(p => p && !ipProxyNames.includes(p.name) && new RegExp(vpsPattern, "i").test(p.name) && !excluded.test(p.name)).map(p => p.name))]
    const ipInlineNames = [...new Set((config.proxies || []).filter(p => p && !ipProxyNames.includes(p.name) && !vpsInlineNames.includes(p.name) && new RegExp(ipInlinePattern, "i").test(p.name) && !excluded.test(p.name)).map(p => p.name))]

    const vpsProviderNames = Object.keys(config["proxy-providers"] || {}).filter(k => /^my-vps(-\d+)?$/.test(k))
    const relayProviderNames = Object.keys(config["proxy-providers"] || {}).filter(k => /^my-relay-\d+$/.test(k))
    const urnodeProviderNames = Object.keys(config["proxy-providers"] || {}).filter(k => /^my-urnode-(direct|relay)$/.test(k))
    const hasUrnodeDirect = urnodeProviderNames.includes("my-urnode-direct")
    const hasUrnodeRelay = urnodeProviderNames.includes("my-urnode-relay")
    const allProviders = Object.keys(config["proxy-providers"] || {})
    const vpsProviders = allProviders.filter(k => vpsProviderNames.includes(k))
    const relayProviders = allProviders.filter(k => relayProviderNames.includes(k))
    const otherProviders = allProviders.filter(k => !vpsProviderNames.includes(k) && !relayProviderNames.includes(k) && !urnodeProviderNames.includes(k))
    const hasCustomProviders = vpsProviders.length > 0 || relayProviders.length > 0 || urnodeProviderNames.length > 0
    const mainExclude = ipProxyNames.length ? NODE_FILTER.replace("(?i)(", "(?i)(^🏠|") : NODE_FILTER
    const residentialExclude = NODE_FILTER.replace("(?i)(", "(?i)(^🏠|^🔗|")

    config["proxy-groups"] = (config["proxy-groups"] || []).map(g => {
        if (!g || g.name !== PROXY) return g
        const next = Object.assign({}, g, { "exclude-filter": mainExclude })
        if (hasCustomProviders) {
            next["include-all-proxies"] = true
            delete next["include-all"]
            if (otherProviders.length) next.use = otherProviders
            else delete next.use
        }
        return next
    })

    const vpsPool = { ...(vpsProviderNames.length ? { use: vpsProviderNames } : {}), "exclude-filter": NODE_FILTER, "empty-fallback": "REJECT" }
    const relayUse = [...otherProviders, ...relayProviders]
    const relayPool = hasCustomProviders
        ? { "include-all-proxies": true, ...(relayUse.length ? { use: relayUse } : {}) }
        : { "include-all": true }
    const extraRelayEx = typeof RELAY_EXTRA_EXCLUDE === "string" && RELAY_EXTRA_EXCLUDE.trim() !== "" ? "|" + RELAY_EXTRA_EXCLUDE.trim() : ""
    const relayExclude = extraRelayEx ? RELAY_EXCLUDE.replace(/\)$/, extraRelayEx + ")") : RELAY_EXCLUDE
    const relayFilterRe = new RegExp(RELAY_FILTER.replace("(?i)", ""), "i")
    const relayExcludeRe = new RegExp(relayExclude.replace("(?i)", ""), "i")
    const hasInlineRelay = (config.proxies || []).some(p => p && p.name && relayFilterRe.test(p.name) && !relayExcludeRe.test(p.name))
    const hasRelayCandidates = hasInlineRelay || relayUse.length > 0

    const mainPool = hasCustomProviders
        ? { "include-all-proxies": true, ...(otherProviders.length ? { use: otherProviders } : {}) }
        : { "include-all": true }

    const managedGroups = [VPS, IP_PROXY, RESIDENTIAL, MAIL, AI, GOOGLE, AUTO, RELAY, RELAY_AUTO]
    config["proxy-groups"] = config["proxy-groups"].filter(g => !managedGroups.includes(g.name)).concat([
        {
            name: AUTO,
            type: "url-test",
            url: "https://www.gstatic.com/generate_204",
            interval: 1800,
            tolerance: 150,
            lazy: true,
            ...mainPool,
            "exclude-filter": mainExclude,
        },
        // 🖥️ VPS：自建 VPS 独立分组（收 VPS_URLS 与内联自建节点，绝不混入机场节点）
        { name: VPS, type: "select", ...vpsPool, proxies: [...vpsInlineNames, PROXY] },
        // 🏡 IP Proxy：静态住宅 / ISP 链式代理组（绑定 dialer-proxy: 🔗 Relay；自动汇入 URNode 经 Relay 中转落地）
        { name: IP_PROXY, type: "select", ...(hasUrnodeRelay ? { use: ["my-urnode-relay"] } : {}), proxies: [...ipProxyNames, ...ipInlineNames, VPS, PROXY] },
        // 🏠 Residential：机场家宽/住宅/原生直出组（跨当前订阅 + RELAY_URLS + URNode 直连家宽汇总筛选；顶部可快捷跟随 🖥️ VPS / 🏡 IP Proxy 防风控分裂）
        {
            name: RESIDENTIAL,
            type: "select",
            ...relayPool,
            ...(hasUrnodeDirect ? { use: [...(relayPool.use || []), "my-urnode-direct"] } : {}),
            filter: RESIDENTIAL_FILTER,
            "exclude-filter": residentialExclude,
            proxies: [VPS, IP_PROXY, PROXY],
        },
        { name: MAIL, type: "select", proxies: [VPS, IP_PROXY, RESIDENTIAL, PROXY] },
        { name: AI, type: "select", proxies: [VPS, IP_PROXY, RESIDENTIAL, PROXY] },
        { name: GOOGLE, type: "select", proxies: [AI, VPS, IP_PROXY, RESIDENTIAL, PROXY] },
        // 🔗 Relay：静态 IP 前置跳板（默认 ⚡ Relay-Auto 最快机场，也可切 🖥️ VPS 用自建服务器做前置）
        { name: RELAY, type: "select", proxies: [RELAY_AUTO, VPS, PROXY] },
        {
            name: RELAY_AUTO,
            type: "url-test",
            url: "https://www.gstatic.com/generate_204",
            interval: 180,
            tolerance: 30,
            lazy: true,
            ...(hasRelayCandidates
                ? { ...relayPool, filter: RELAY_FILTER, "exclude-filter": relayExclude }
                : { proxies: [PROXY] }),
        },
    ])
    return config
}

// =====================================================================
// 统一加固（所有 mihomo 脚本共用同一段，放在 main() 最后执行，覆盖前面的设置）
//   1) 自建 VPS IP 直连：IP-CIDR,216.36.82.250/32,DIRECT,no-resolve 放在第 1 条规则，
//      使用任何机场订阅时都能直接访问自己的 VPS（不经机场节点）。
//      RackNerd VPS（192.3.153.152）紧随其后同样直连，含 SSH(22)。
//   2) WebRTC 防泄漏：STUN/TURN 端口（3478-3481、5349、19302-19309）先走代理，
//      节点不支持 UDP 时立即 REJECT，绝不回落 DIRECT（防止暴露真实公网 IP）。
//   3) DNS 防泄漏与跨平台（Windows / macOS）TUN 兼容：
//      - 国内公网域名与通用 direct-nameserver → 国内加密 DoH（阿里 223.5.5.5 / 腾讯 1.12.12.12，按 IP 写），彻底规避 macOS TUN 下 system DNS 读空问题
//      - 公司/内网域名 + .lan/.local/.home.arpa/.internal → system（经 direct-nameserver-follow-policy: true 分流，家里/公司自动切换，无需手填 IP）
//      - 其余外网域名 → 外网加密 DoH（Google 8.8.8.8 / Cloudflare 1.1.1.1），经代理发出
//      - 不使用 fallback（避免回落到明文/国内 DNS），fake-ip 模式，关闭 IPv6 解析
//      - 机场节点域名用加密 DoH（阿里 / 腾讯，按 IP 写），节点必须直连才能解析，所以不走代理
//   4) 业务分组与住宅代理：由 cyVpsSelectors 重建为纯手选组；支持 VPS_URLS 与 IP_PROXIES 双轨并行。
// =====================================================================
const CY_VPS_IP_RULE = "IP-CIDR,216.36.82.250/32,DIRECT,no-resolve"
// RackNerd VPS 直连（SSH(22) 例外走主选择组），紧随 VPS 规则
const CY_RACKNERD_IP_RULES = ["IP-CIDR,192.3.153.152/32,DIRECT,no-resolve"]
// 大航海机场订阅面板 IP 直连（拒绝代理连接），紧随 VPS 规则
// VPS/RackNerd SSH(22) 例外：走主选择组，置于各自直连规则之前
const CY_VPS_SSH_MATCH = "AND,((IP-CIDR,216.36.82.250/32,no-resolve),(DST-PORT,22))"
const CY_RACKNERD_SSH_MATCH = "AND,((IP-CIDR,192.3.153.152/32,no-resolve),(DST-PORT,22))"
const CY_AIRPORT_IP_RULES = ["IP-CIDR,47.242.128.61/32,DIRECT,no-resolve"]
const CY_STUN_PORTS = "OR,((DST-PORT,3478-3481),(DST-PORT,5349),(DST-PORT,19302-19309))"
const CY_FOREIGN_DOH = ["https://8.8.8.8/dns-query", "https://1.1.1.1/dns-query"]
const CY_NODE_DOH = ["https://223.5.5.5/dns-query", "https://1.12.12.12/dns-query"]
const CY_MAIL = "📧 Foxmail"
const CY_AI = "🤖 AI"
// 国内邮箱与 iCloud 邮箱服务器直连（置于 Foxmail 进程规则之前，避免被 Foxmail 组截胡）；Gmail 仍走 Foxmail 组
const CY_CN_MAIL_DOMAINS = ["88.com", "email.cn", "qq.com", "foxmail.com", "exmail.qq.com", "163.com", "126.com", "yeah.net", "188.com", "netease.com", "qiye.163.com", "sina.com", "sina.cn", "sohu.com", "139.com", "189.cn", "wo.cn", "aliyun.com", "mxhichina.com", "qiye.aliyun.com", "263.net", "21cn.com", "tom.com"]
const CY_ICLOUD_MAIL_DOMAINS = ["mail.me.com", "icloud.com"]
const CY_DIRECT_MAIL_DOMAINS = [...CY_CN_MAIL_DOMAINS, ...CY_ICLOUD_MAIL_DOMAINS]

// 在原代理规则的位置阻断 QUIC，并拒绝因节点不支持 UDP 而跳过的连接。
// 不前置全局 UDP 拒绝：先命中的公司/国内/内网 DIRECT 仍保持直连。
function cyProtectProxyRules(rules) {
    const policies = [PROXY, VPS, CY_MAIL, CY_AI, GOOGLE, RESIDENTIAL]
    const guarded = []
    for (const rule of rules) {
        const parts = rule.split(",")
        const noResolve = parts[parts.length - 1] === "no-resolve"
        if (noResolve) parts.pop()
        const policy = parts.pop()
        if (!policies.includes(policy)) {
            guarded.push(rule)
            continue
        }
        const isMatch = parts[0] === "MATCH"
        // 逻辑子条件没有策略参数；IP/RULE-SET 的 no-resolve 必须保留在条件内。
        const condition = parts.join(",") + (noResolve ? ",no-resolve" : "")
        guarded.push(
            isMatch
                ? "AND,((NETWORK,udp),(DST-PORT,443)),REJECT"
                : "AND,((NETWORK,udp),(DST-PORT,443),(" + condition + ")),REJECT",
            rule,
            isMatch
                ? "NETWORK,udp,REJECT"
                : "AND,((NETWORK,udp),(" + condition + ")),REJECT"
        )
    }
    return guarded
}

function cyHarden20261103(config) {
    let rules = Array.isArray(config.rules) ? config.rules.slice() : []
    // 过滤已有的 VPS IP 规则（可能没有 no-resolve 或位置靠后）
    rules = rules.filter((r) => !(typeof r === "string" && (/^IP-CIDR,(216\.36\.82\.250|192\.3\.153\.152|47\.242\.128\.61)\/32,/.test(r) || /^AND,\(\(IP-CIDR,216\.36\.82\.250\//.test(r))))
    const matchRule = rules.find((r) => typeof r === "string" && /^MATCH,/.test(r))
    const groups = Array.isArray(config["proxy-groups"]) ? config["proxy-groups"] : []
    let proxy = matchRule ? matchRule.split(",")[1].trim() : ""
    if (!proxy || proxy === "DIRECT" || proxy === "REJECT") proxy = groups.length ? groups[0].name : "DIRECT"

    const head = [...(proxy && proxy !== "DIRECT" ? [CY_VPS_SSH_MATCH + "," + proxy, CY_RACKNERD_SSH_MATCH + "," + proxy] : []), CY_VPS_IP_RULE, ...CY_RACKNERD_IP_RULES, ...CY_AIRPORT_IP_RULES]

    // ---- WebRTC/STUN（已有则不重复添加）----
    if (!rules.some((r) => typeof r === "string" && r.indexOf("3478") >= 0)) {
        head.push(CY_STUN_PORTS + "," + proxy, CY_STUN_PORTS + ",REJECT")
    }
    // ---- 原则：中国/公司流量永远优先直连；Foxmail 组只接剩下的海外邮件 ----
    // 公司域名（COMPANY_DOMAINS/INTRANET_DOMAINS/CUSTOM_DIRECT_DOMAINS）+ 国内邮箱合并为一个 DIRECT 区块，
    // 固定插在 SSH 例外、VPS IP、大航海 IP 之后，Foxmail/Gmail 规则之前；后面的重复规则去重。
    {
        const cyCo = []
        for (const list of [
            typeof COMPANY_DOMAINS !== "undefined" ? COMPANY_DOMAINS : [],
            typeof INTRANET_DOMAINS !== "undefined" ? INTRANET_DOMAINS : [],
            typeof CUSTOM_DIRECT_DOMAINS !== "undefined" ? CUSTOM_DIRECT_DOMAINS : [],
        ]) {
            if (Array.isArray(list)) for (const d of list) {
                const x = String(d).trim().replace(/^\+?\.|^\*\./, "").toLowerCase()
                if (x && cyCo.indexOf(x) < 0) cyCo.push(x)
            }
        }
        const hasFox = head.concat(rules).some((r) => typeof r === "string" && /PROCESS-NAME,Foxmail\.exe/.test(r))
        const block = [...cyCo, ...(hasFox ? CY_DIRECT_MAIL_DOMAINS : [])].map((d) => "DOMAIN-SUFFIX," + d + ",DIRECT")
        const uniq = block.filter((r, i) => block.indexOf(r) === i)
        rules = rules.filter((r) => uniq.indexOf(r) < 0)
        head.splice(head.indexOf(CY_VPS_IP_RULE) + 1 + CY_RACKNERD_IP_RULES.length + CY_AIRPORT_IP_RULES.length, 0, ...uniq)
    }
    config.rules = cyProtectProxyRules(head.concat(rules))

    // ---- DNS ----
    const dns = Object.assign({}, config.dns || {})
    dns.enable = true
    dns.ipv6 = false
    dns["enhanced-mode"] = "fake-ip"
    if (!dns["fake-ip-range"]) dns["fake-ip-range"] = "198.18.0.1/16"
    dns["respect-rules"] = false
    const tag = proxy !== "DIRECT" ? "#" + proxy : ""
    dns.nameserver = CY_FOREIGN_DOH.map((u) => u + tag)
    delete dns.fallback
    delete dns["fallback-filter"]
    dns["direct-nameserver"] = CY_NODE_DOH.slice()
    dns["direct-nameserver-follow-policy"] = true
    dns["default-nameserver"] = ["223.5.5.5", "119.29.29.29"] // 只用来解析 DoH 主机名；上面的 DoH 都按 IP 写，实际不会用到
    dns["proxy-server-nameserver"] = CY_NODE_DOH.slice()
    dns["use-system-hosts"] = true

    const intranet = []
    const lists = [
        typeof COMPANY_DOMAINS !== "undefined" ? COMPANY_DOMAINS : [],
        typeof INTRANET_DOMAINS !== "undefined" ? INTRANET_DOMAINS : [],
        typeof CUSTOM_DIRECT_DOMAINS !== "undefined" ? CUSTOM_DIRECT_DOMAINS : [],
    ]
    for (const list of lists) {
        if (Array.isArray(list)) for (const d of list) intranet.push(String(d).trim().replace(/^\+?\.|^\*\./, "").toLowerCase())
    }
    const policy = Object.assign({}, dns["nameserver-policy"] || {})
    // 公司与局域网域名保留 system，家里/公司自动切换，无需手填内网 DNS IP
    for (const d of intranet) if (d) policy["+." + d] = "system"
    for (const d of ["+.lan", "+.local", "+.home.arpa", "+.internal"]) policy[d] = "system"
    // 国内公网与国内邮箱统一走国内加密 DoH，避免 macOS TUN 下 system DNS 读空导致断网
    policy["+.cn"] = CY_NODE_DOH.slice()
    const providers = config["rule-providers"] || {}
    const cnSet = ["cn", "direct", "CY-ChinaMax_Domain", "ChinaMax"].find((k) => providers[k] && providers[k].behavior !== "ipcidr")
    if (cnSet) {
        policy["rule-set:" + cnSet] = CY_NODE_DOH.slice()
        delete policy["geosite:cn"]
    } else {
        policy["geosite:cn"] = CY_NODE_DOH.slice()
    }
    for (const d of CY_DIRECT_MAIL_DOMAINS) policy["+." + d] = CY_NODE_DOH.slice()
    dns["nameserver-policy"] = policy

    const filter = Array.isArray(dns["fake-ip-filter"]) ? dns["fake-ip-filter"].slice() : []
    // 公司/局域网及直连邮箱域名排除 fake-ip，避免 Foxmail 长期缓存 198.18.x.x 假地址导致 4 秒 TLSv1.3 握手超时
    const directMailFilter = CY_DIRECT_MAIL_DOMAINS.map((d) => "+." + d)
    for (const item of [...intranet.filter(Boolean).map((d) => "+." + d), ...directMailFilter, "+.lan", "+.local", "+.home.arpa", "localhost"]) {
        if (!filter.includes(item)) filter.push(item)
    }
    dns["fake-ip-filter"] = filter
    config.dns = dns
    config.ipv6 = false
    return config
}
