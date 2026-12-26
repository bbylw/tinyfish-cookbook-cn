/**
 * TinyFish Cookbook 的结构化内容。
 * 数据对齐 tinyfish-io/tinyfish-cookbook 的 main 分支。
 */

export type Billing = 'free' | 'metered';

export interface Endpoint {
  index: string;
  name: string;
  host: string;
  tagline: string;
  desc: string;
  bestFor: string;
  speed: string;
  billing: Billing;
  features: string[];
  sample: string;
}

export interface Feature {
  title: string;
  desc: string;
  mark: string;
}

export interface Integration {
  id: string;
  label: string;
  title: string;
  desc: string;
  code: string;
  lang: string;
  href?: string;
  hrefLabel?: string;
}

export interface Recipe {
  slug: string;
  path: string;
  desc: string;
  demo?: string;
  featured?: boolean;
}

export interface RecipeGroup {
  id: string;
  label: string;
  en: string;
  blurb: string;
  recipes: Recipe[];
}

export interface CollectionItem {
  name: string;
  desc: string;
  place?: string;
  builder?: string;
  group?: string;
}

export interface Collection {
  id: string;
  index: string;
  title: string;
  en: string;
  period: string;
  count: number;
  unit: string;
  desc: string;
  href: string;
  items: CollectionItem[];
}

const gh = 'https://github.com/tinyfish-io/tinyfish-cookbook';

export const site = {
  name: 'TinyFish Cookbook',
  title: 'TinyFish Cookbook — 给 Agent 的网络食谱',
  description:
    '搜索实时网页、把任意 URL 读成干净的 Markdown、执行多步骤浏览器流程。四个接口，一本持续生长的食谱。',
  url: 'https://tinyfish.ndjp.net',
  github: gh,
  license: `${gh}/blob/main/LICENSE`,
  apiKey: 'https://agent.tinyfish.ai/',
  docs: 'https://docs.tinyfish.ai/',
  discord: 'https://discord.gg/tinyfish',
  contributing: `${gh}/blob/main/CONTRIBUTING.md`,
};

export const endpoints: Endpoint[] = [
  {
    index: '01',
    name: 'Search',
    host: 'api.search.tinyfish.ai',
    tagline: '为 Agent 设计的结构化网页搜索',
    desc:
      'JSON 结果，多次调用排名稳定。为 LLM 消费设计，而不是让人逐条点开蓝色链接。',
    bestFor: '任何 Agent 的检索层',
    speed: '< 0.5s',
    billing: 'free',
    features: ['结构化 JSON', '排名稳定', '面向 LLM'],
    sample: `curl "https://api.search.tinyfish.ai?query=web+automation+tools" \\
  -H "X-API-Key: $TINYFISH_API_KEY"`,
  },
  {
    index: '02',
    name: 'Fetch',
    host: 'api.fetch.tinyfish.ai',
    tagline: '任意 URL，读成干净的上下文',
    desc:
      '任意 URL 转为干净的 Markdown、JSON 或 HTML。真实全浏览器渲染，失败的 URL 不收费。',
    bestFor: '读取指定页面，喂给 LLM',
    speed: '数秒',
    billing: 'free',
    features: ['全浏览器渲染', '失败不收费', '剥离噪音'],
    sample: `curl -X POST https://api.fetch.tinyfish.ai \\
  -H "X-API-Key: $TINYFISH_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"urls": ["https://www.tinyfish.ai/"]}'`,
  },
  {
    index: '03',
    name: 'Agent',
    host: 'agent.tinyfish.ai',
    tagline: '给一个目标，让它自己走完流程',
    desc:
      '提供一个 URL 和自然语言目标。Agent 自动导航、操作，并返回干净 JSON。',
    bestFor: '多步骤流程、复杂任务、结构化提取',
    speed: '10s 至数分钟',
    billing: 'metered',
    features: ['自然语言目标', '自主导航', '结构化输出'],
    sample: `curl -N -X POST https://agent.tinyfish.ai/v1/automation/run-sse \\
  -H "X-API-Key: $TINYFISH_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"url": "https://agentql.com", "goal": "Find all subscription plans and prices. Return JSON."}'`,
  },
  {
    index: '04',
    name: 'Browser',
    host: 'browser.tinyfish.ai',
    tagline: '一台托管的云浏览器',
    desc:
      '租用一台完全托管的云浏览器，接入你自己的 Playwright 或 Selenium 脚本。',
    bestFor: '深度自定义 Agent 与脚本',
    speed: '实时',
    billing: 'metered',
    features: ['完全托管', '自带脚本', '实时连接'],
    sample: `# 通过 CDP 连接托管浏览器
playwright.chromium.connect_over_cdp(
  "wss://browser.tinyfish.ai/..."
)`,
  },
];

export const features: Feature[] = [
  {
    mark: '⌗',
    title: '任意网站变成 API',
    desc: '把没有 API 的网站，变成可编程的数据源，不用逆向接口。',
  },
  {
    mark: '⌁',
    title: '自然语言目标',
    desc: '一个 URL 加一句 plain English，换回结构化 JSON。',
  },
  {
    mark: '▤',
    title: '真实浏览器流程',
    desc: '多步骤表单、筛选、日历和动态内容，都在真实浏览器里完成。',
  },
  {
    mark: '◐',
    title: '内置隐身',
    desc: '轮换代理和隐身配置随接口提供，不另收费用。',
  },
  {
    mark: '⌘',
    title: 'Vault 凭据记忆',
    desc: '面向 Agent 的凭据与会话记忆，覆盖需要登录的工作流。',
  },
  {
    mark: '◉',
    title: '生产级可观测性',
    desc: '每次运行都有完整日志和调试信息，问题有迹可循。',
  },
  {
    mark: '∷',
    title: 'Token 高效',
    desc: 'Fetch 会剥离导航、脚本和 Cookie 横幅，不为垃圾 HTML 付费。',
  },
  {
    mark: '✦',
    title: '一个密钥',
    desc: '同一个密钥、同一个控制台，支撑从搜索到浏览器的全部调用。',
  },
];

export const integrations: Integration[] = [
  {
    id: 'rest',
    label: 'REST',
    title: 'REST API',
    desc: '直接通过 HTTP 调用 Search、Fetch 和 Agent。',
    lang: 'bash',
    code: `curl "https://api.search.tinyfish.ai?query=web+automation+tools" \\
  -H "X-API-Key: $TINYFISH_API_KEY"`,
    href: 'https://docs.tinyfish.ai/',
    hrefLabel: '阅读接口文档',
  },
  {
    id: 'mcp',
    label: 'MCP',
    title: 'MCP Server',
    desc: '填入 Claude Code、Cursor、Codex、ChatGPT 桌面版或任何支持 MCP 的客户端。',
    lang: 'json',
    code: `{
  "mcpServers": {
    "tinyfish": { "url": "https://mcp.tinyfish.ai" }
  }
}`,
  },
  {
    id: 'cli',
    label: 'CLI',
    title: 'CLI',
    desc: '结果写入文件系统，而不是塞进模型的上下文窗口。Token 更低，输出更稳定。',
    lang: 'bash',
    code: `npm install -g @tiny-fish/cli
tinyfish auth login
tinyfish search query "web automation tools"
tinyfish fetch content get https://example.com`,
  },
  {
    id: 'skill',
    label: 'SKILL',
    title: 'Agent Skill',
    desc: '一行命令安装。教 Agent 什么时候用 Search、Fetch 或 Agent，以及怎么调用。',
    lang: 'bash',
    code: `npx skills add github.com/tinyfish-io/tinyfish-cookbook --skill use-tinyfish

# API 参考型 skill
npx skills add github.com/tinyfish-io/tinyfish-cookbook --skill tinyfish-api`,
    href: 'https://skills.sh/tinyfish-io/tinyfish-cookbook/use-tinyfish',
    hrefLabel: '在 skills.sh 查看',
  },
  {
    id: 'sdk',
    label: 'SDK',
    title: 'Python / TypeScript SDK',
    desc: '两套 SDK 都覆盖 Search、Fetch、Browser、Agent 和 Vault，能力完全对等。',
    lang: 'bash',
    code: `pip install tinyfish          # Python
npm install @tiny-fish/sdk    # TypeScript`,
  },
];

export const featured: Recipe[] = [
  {
    slug: 'tinyskills',
    path: 'tinyskills',
    desc: '把文档、GitHub、Stack Overflow 和开发者博客，整合成一份可直接使用的 SKILL.md。',
    demo: 'https://cookbook-tinyskills.vercel.app/',
    featured: true,
  },
  {
    slug: 'silicon-signal',
    path: 'silicon-signal',
    desc: '半导体供应链追踪器，覆盖生命周期、可得性和交期信号。',
    demo: 'https://cookbook-silicon-signal.vercel.app/',
    featured: true,
  },
  {
    slug: 'viet-bike-scout',
    path: 'viet-bike-scout',
    desc: '用并行浏览器 Agent，对比越南各城市的摩托车租赁价格。',
    demo: 'https://cookbook-viet-bike-scout.vercel.app/',
    featured: true,
  },
  {
    slug: 'openbox-deals',
    path: 'openbox-deals',
    desc: '跨 8 家零售商的实时开箱和翻新优惠聚合器。',
    demo: 'https://cookbook-openbox-deals.vercel.app/',
    featured: true,
  },
  {
    slug: 'tutor-finder',
    path: 'tutor-finder',
    desc: '面向多个平台的竞争性考试 AI 导师发现工具。',
    demo: 'https://cookbook-tutor-finder.vercel.app/',
    featured: true,
  },
  {
    slug: 'summer-school-finder',
    path: 'summer-school-finder',
    desc: '发现并对比全球大学的暑期学校项目。',
    demo: 'https://cookbook-summer-school-finder.vercel.app/',
    featured: true,
  },
  {
    slug: 'saigon-happy-hour-sniper',
    path: 'saigon-happy-hour-sniper',
    desc: '数秒内找到西贡的欢乐时光优惠。',
    demo: 'https://saigon-happy-hour-sniper.vercel.app/',
    featured: true,
  },
  {
    slug: 'worldcup-briefing',
    path: 'worldcup-briefing',
    desc: '用 Search 发现比赛视频，用 VideoDB 把片段剪成足球集锦。',
    demo: 'https://worldcup-briefing.vercel.app',
    featured: true,
  },
];

export const recipeGroups: RecipeGroup[] = [
  {
    id: 'shopping',
    label: '购物与优惠',
    en: 'SHOPPING & DEALS',
    blurb: '把价格、库存和优惠摆到同一张桌上。',
    recipes: [
      { slug: 'bestbet', path: 'bestbet', desc: '跨博彩平台对比体育投注赔率。' },
      {
        slug: 'game-buying-guide',
        path: 'game-buying-guide',
        desc: '并行对比 10 个游戏平台的视频游戏价格。',
      },
      {
        slug: 'lego-hunter',
        path: 'lego-hunter',
        desc: '跨 15+ 家零售商寻找稀有乐高库存，带价格和可得性分析。',
      },
      {
        slug: 'openbox-deals',
        path: 'openbox-deals',
        desc: '实时聚合开箱和翻新优惠。',
        demo: 'https://cookbook-openbox-deals.vercel.app/',
        featured: true,
      },
      {
        slug: 'waifu-deal-sniper',
        path: 'waifu-deal-sniper',
        desc: '面向手办收藏者的 Discord 机器人，监控 AmiAmi、Mercari、Solaris Japan。',
      },
      {
        slug: 'wing-command',
        path: 'wing-command',
        desc: '鸡翅追踪器，按口味偏好找到附近最好的鸡翅。',
      },
    ],
  },
  {
    id: 'travel',
    label: '旅行、住宿与本地生活',
    en: 'TRAVEL & LOCAL',
    blurb: '会展、租房、餐厅和欢乐时光，都能提前摸清。',
    recipes: [
      {
        slug: 'stay-scout-hub',
        path: 'stay-scout-hub',
        desc: '面向会展和活动的跨站住宿搜索。',
      },
      {
        slug: 'viet-bike-scout',
        path: 'viet-bike-scout',
        desc: '对比越南各城市的摩托车租赁价格。',
        demo: 'https://cookbook-viet-bike-scout.vercel.app/',
        featured: true,
      },
      {
        slug: 'district-rent-shark',
        path: 'district-rent-shark',
        desc: '越南租房市场情报，加上社区步行友好度评分。',
      },
      {
        slug: 'restaurant-comparison-tool',
        path: 'restaurant-comparison-tool',
        desc: '基于 Google Maps 的餐厅事前安全与过敏原情报。',
      },
      {
        slug: 'saigon-happy-hour-sniper',
        path: 'saigon-happy-hour-sniper',
        desc: '实时聚合西贡的欢乐时光优惠。',
        demo: 'https://saigon-happy-hour-sniper.vercel.app/',
        featured: true,
      },
    ],
  },
  {
    id: 'research',
    label: '研究与市场情报',
    en: 'RESEARCH & INTEL',
    blurb: '把散落在网页上的信号，收成一份可读的报告。',
    recipes: [
      {
        slug: 'research-sentry',
        path: 'research-sentry',
        desc: '语音优先的学术研究助手，扫描 ArXiv、PubMed 等来源。',
      },
      {
        slug: 'silicon-signal',
        path: 'silicon-signal',
        desc: '半导体供应链与交期信号。',
        demo: 'https://cookbook-silicon-signal.vercel.app/',
        featured: true,
      },
      {
        slug: 'competitor-analysis',
        path: 'competitor-analysis',
        desc: '实时竞争定价情报仪表盘。',
      },
      {
        slug: 'competitor-scout-cli',
        path: 'competitor-scout-cli',
        desc: '用自然语言研究竞品功能决策的 CLI。',
      },
      {
        slug: 'logistics-sentry',
        path: 'logistics-sentry',
        desc: '追踪港口拥堵和承运商风险。',
      },
      {
        slug: 'tenders-finder',
        path: 'tenders-finder',
        desc: '跨多个门户发现新加坡政府招标。',
      },
      {
        slug: 'worldcup-briefing',
        path: 'worldcup-briefing',
        desc: '用 Search 发现比赛视频，用 VideoDB 把片段剪成足球集锦。',
        demo: 'https://worldcup-briefing.vercel.app',
        featured: true,
      },
    ],
  },
  {
    id: 'education',
    label: '教育与探索',
    en: 'EDUCATION',
    blurb: '从导师、暑期学校到奖学金，把选择摊开来比较。',
    recipes: [
      {
        slug: 'tutor-finder',
        path: 'tutor-finder',
        desc: '面向竞争性考试的 AI 导师发现工具。',
        demo: 'https://cookbook-tutor-finder.vercel.app/',
        featured: true,
      },
      {
        slug: 'summer-school-finder',
        path: 'summer-school-finder',
        desc: '对比全球大学的暑期学校项目。',
        demo: 'https://cookbook-summer-school-finder.vercel.app/',
        featured: true,
      },
      {
        slug: 'scholarship-finder',
        path: 'scholarship-finder',
        desc: '从官方来源抓取实时数据的奖学金发现工具。',
      },
    ],
  },
  {
    id: 'devtools',
    label: '开发者工具',
    en: 'DEVELOPER TOOLS',
    blurb: '给开发者的工具，也由开发者自己来点菜。',
    recipes: [
      {
        slug: 'code-reference-finder',
        path: 'code-reference-finder',
        desc: '从 GitHub 和 Stack Overflow 查找任意代码片段的真实使用示例。',
      },
      {
        slug: 'fast-qa',
        path: 'fast-qa',
        desc: '无代码 QA 测试平台，支持并行测试和实时浏览器预览。',
      },
      {
        slug: 'strands-tinyfish-mcp',
        path: 'strands-tinyfish-mcp',
        desc: '让 Strands Agent 通过托管 MCP Server 使用 TinyFish 的搜索和抓取。',
      },
      {
        slug: 'tinysearch-nextjs-starter',
        path: 'tinysearch-nextjs-starter',
        desc: 'Next.js + Vercel AI SDK 聊天应用模板，TinySearch 与 TinyFetch 已接成工具。',
      },
      {
        slug: 'tinyskills',
        path: 'tinyskills',
        desc: '从文档、GitHub 和开发者博客生成完整的 SKILL.md 指南。',
        demo: 'https://cookbook-tinyskills.vercel.app/',
        featured: true,
      },
      {
        slug: 'tinyfish-browser-quickstarts',
        path: 'tinyfish-browser-quickstarts',
        desc: '用 CDP 把 Playwright、Puppeteer、browser-use、Stagehand 和 MCP 客户端接到托管浏览器。',
      },
    ],
  },
  {
    id: 'finance',
    label: '金融与决策',
    en: 'FINANCE',
    blurb: '把利率、条款和地区差异放在同一张表里。',
    recipes: [
      {
        slug: 'loan-decision-copilot',
        path: 'loan-decision-copilot',
        desc: '跨银行和地区的贷款对比工具。',
      },
    ],
  },
  {
    id: 'lifestyle',
    label: '生活方式与健康',
    en: 'LIFESTYLE & HEALTH',
    blurb: '动画、药品和日常选择，也值得一次干净的检索。',
    recipes: [
      {
        slug: 'anime-watch-hub',
        path: 'anime-watch-hub',
        desc: '找到阅读或观看喜欢的漫画和动画的网站。',
      },
      {
        slug: 'pharmacy-panic',
        path: 'pharmacy-panic',
        desc: '实时对比越南主要连锁药店的药品价格。',
      },
    ],
  },
];

export const workflows: Recipe[] = [
  {
    slug: 'competitor-scout',
    path: 'N8N_WorkFlows/Competitor Scout CLI',
    desc: '用 OpenAI 规划、TinyFish 收集证据，研究竞品功能决策。',
  },
  {
    slug: 'web-research-agent',
    path: 'N8N_WorkFlows/Web Research Agent',
    desc: '抓取任意网站并把摘要保存到 Notion 的聊天机器人。',
  },
  {
    slug: 'product-hunt-tracker',
    path: 'N8N_WorkFlows/Daily Product Hunt Tracker',
    desc: '定时把 Product Hunt 每日前 5 名推送到 Telegram。',
  },
];

export const codeSamples = {
  curl: `curl -N -X POST https://agent.tinyfish.ai/v1/automation/run-sse \\
  -H "X-API-Key: $TINYFISH_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "https://agentql.com",
    "goal": "Find all subscription plans and prices. Return JSON."
  }'`,
  python: `import json, os, requests

response = requests.post(
    "https://agent.tinyfish.ai/v1/automation/run-sse",
    headers={
        "X-API-Key": os.getenv("TINYFISH_API_KEY"),
        "Content-Type": "application/json",
    },
    json={
        "url": "https://agentql.com",
        "goal": "Find all subscription plans and prices. Return JSON.",
    },
    stream=True,
)

for line in response.iter_lines():
    if line:
        text = line.decode("utf-8")
        if text.startswith("data: "):
            print(json.loads(text[6:]))`,
  typescript: `const response = await fetch("https://agent.tinyfish.ai/v1/automation/run-sse", {
  method: "POST",
  headers: {
    "X-API-Key": process.env.TINYFISH_API_KEY!,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    url: "https://agentql.com",
    goal: "Find all subscription plans and prices. Return JSON.",
  }),
});

const reader = response.body!.getReader();
const decoder = new TextDecoder();

while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  console.log(decoder.decode(value));
}`,
};

export const ticketModes = [
  {
    id: 'search',
    label: 'Search',
    order: '01',
    goal: '搜索实时网页，拿到结构化结果',
    url: 'api.search.tinyfish.ai?query=web+automation',
    steps: [
      { label: 'Search', state: 'done', time: '0.4s' },
      { label: 'Fetch', state: 'idle', time: '—' },
      { label: 'Agent', state: 'idle', time: '—' },
    ],
    output: `{
  "results": [
    { "title": "…", "url": "…", "snippet": "…" }
  ]
}`,
    note: '示例结构 / JSON',
  },
  {
    id: 'fetch',
    label: 'Fetch',
    order: '02',
    goal: '把一个没有 API 的页面读成 Markdown',
    url: 'api.fetch.tinyfish.ai  POST',
    steps: [
      { label: 'Search', state: 'done', time: '0.3s' },
      { label: 'Fetch', state: 'done', time: '1.2s' },
      { label: 'Agent', state: 'idle', time: '—' },
    ],
    output: `# Pricing
## Starter
- $0 / month
## Team
- Contact sales

<!-- nav, scripts, cookies removed -->`,
    note: '示例结构 / Markdown',
  },
  {
    id: 'agent',
    label: 'Agent',
    order: '03',
    goal: '走完多步骤流程，返回干净的 JSON',
    url: 'agent.tinyfish.ai  /v1/automation/run-sse',
    steps: [
      { label: 'Search', state: 'done', time: '0.4s' },
      { label: 'Fetch', state: 'done', time: '1.1s' },
      { label: 'Agent', state: 'running', time: '运行中' },
    ],
    output: `{
  "plans": [
    { "name": "…", "price": "…" }
  ],
  "source": "…"
}`,
    note: '示例结构 / SSE',
  },
];

export const collections: Collection[] = [
  {
    id: 'aabw',
    index: '01',
    title: 'AABW 越南黑客松',
    en: 'AGENTIC AI BUILD WEEK',
    period: '2026.07 · 胡志明市',
    count: 6,
    unit: '个作品',
    desc: '为 Agentic AI Build Week 构建的六个真实用例，覆盖出行、航空、金融、零售和餐饮。',
    href: `${gh}/tree/main/AABW_Vietnam_Hackathon_Samples`,
    items: [
      { name: 'fareguard', desc: '企业差旅成本控制，追踪越南航空与 OTA 的实时票价。', group: '出行 / 航空' },
      { name: 'finsight', desc: '越南 B2B 市场情报：租赁、竞品定价、SME 贷款与监管简报。', group: '金融服务' },
      { name: 'founder-mode', desc: '面向越南创业者的加速器与资助申请副驾。', group: '创始人模式' },
      { name: 'market-pulse', desc: '越南电子零售情报，跟踪竞品价格和补货提醒。', group: '零售' },
      { name: 'monai', desc: '越南餐饮趋势情报：菜单缺口、预测、区域对比与供应商发现。', group: '餐饮' },
      { name: 'rateradar', desc: '每天扫过 5 家主要银行的越南利率对比。', group: '金融服务' },
    ],
  },
  {
    id: 'bounty-001',
    index: '02',
    title: 'Bounty Drop 001',
    en: 'STUDENT & AMBASSADOR BOUNTIES',
    period: '第一季 · 12 个获奖作品',
    count: 12,
    unit: '个获奖作品',
    desc: '学生与大使在 18 天内交出的真实 Agent：职位搜索、AI 搜索审计、品牌指南和 iMessage 助手。',
    href: `${gh}/tree/main/Bounty_Drop_001_Winners`,
    items: [
      { group: '职位搜索', place: '1st', name: 'Openings', builder: 'Nicolas Dangg', desc: '读取数百条实时职位，去重、排序，并在每次重扫时标记新职位。' },
      { group: '职位搜索', place: '2nd', name: 'FirstRole', builder: 'Hamdan Esmail', desc: '诚实的职位结果，带清楚的空状态、失败状态、安全与成本控制。' },
      { group: '职位搜索', place: '3rd', name: 'Job Finder', builder: 'PunyBanner', desc: '一句 plain English，搜索 6 个招聘平台的职位页。' },
      { group: 'AI 搜索审计', place: '1st', name: 'What AI Sees', builder: 'PunyBanner', desc: '展示 AI 爬虫眼中的页面，Search、Fetch、Agent、Browser 各司其职。' },
      { group: 'AI 搜索审计', place: '2nd', name: 'SignalScope', builder: 'Chethan V. Tippani', desc: '对比 Google 展示的内容和 AI 工具实际提取的内容。' },
      { group: 'AI 搜索审计', place: '3rd', name: 'PageProof', builder: 'Himanshu Kumar', desc: '十项谨慎检查，默认安全：每个请求都校验，支出有上限。' },
      { group: '品牌指南', place: '1st', name: 'BrandKit', builder: 'Aditya Kumar', desc: '从一个名字或 URL 生成完整品牌指南，可导出到 Figma、Tailwind 和 CSS。' },
      { group: '品牌指南', place: '2nd', name: 'Brand Guide Generator', builder: 'Krishna Kanojiya', desc: '品牌指南加设计 token，带保存历史和多个真实品牌测试。' },
      { group: '品牌指南', place: '3rd', name: 'Brand Guide Generator', builder: 'Edward', desc: '一分钟内读出 GOV.UK 的真实品牌色和字体，也能用于任意品牌。' },
      { group: 'iMessage 助手', place: '1st', name: 'Scout', builder: 'Arya Pradhan', desc: '学习副驾，在截止日期前发消息提醒，背后是 Search、Fetch 和 Agent。' },
      { group: 'iMessage 助手', place: '2nd', name: 'Lodge', builder: 'Hamdan Esmail', desc: '发送课程大纲链接，换回待办、日程和安静时段。' },
      { group: 'iMessage 助手', place: '3rd', name: 'Sage', builder: 'Vivek Salwan', desc: '转发可疑短信，它会检索实时网页判断骗局，并附上来源。' },
    ],
  },
  {
    id: 'bounty-002',
    index: '03',
    title: 'Bounty Drop 002',
    en: 'SECOND DROP · 13 WINNERS',
    period: '第二季 · 13 个获奖作品',
    count: 13,
    unit: '个获奖作品',
    desc: '把官方注册处、没有 API 的网站、房产记录和网页历史，做成 Agent 可以调用的工具。',
    href: `${gh}/tree/main/Bounty_Drop_002_Winners`,
    items: [
      { group: 'TinyVerify', place: '1st', name: 'TinyVerify', builder: 'Ambar', desc: '在官方注册处核验医生、承包商或公司，并持续监控记录变化。' },
      { group: 'TinyVerify', place: '2nd', name: 'Verity', builder: 'Deepankar Patel', desc: '核验执照和公司注册，然后跟踪真实发生的变更。' },
      { group: 'TinyVerify', place: '3rd', name: 'Standing', builder: 'Hamdan Esmail', desc: '用一个状态词回答，附截图和 6 个官方注册处的来源链接。' },
      { group: 'Site to MCP', place: '1st', name: 'Stacks', builder: 'Vivek Salwan', desc: '把公共图书馆网站变成 14 个带类型的 MCP 工具。' },
      { group: 'Site to MCP', place: '2nd', name: 'Falaj', builder: 'Hamdan Esmail', desc: '远程 MCP Server，把大学网站变成 10 个工具。' },
      { group: 'Site to MCP', place: '3rd', name: 'CFP Scout', builder: 'SamDScaread', desc: '把 WikiCFP 包成 8 个带类型的工具，并回到官网核对截止日期。' },
      { group: 'Property Dossier', place: '1st', name: 'SiteSpy', builder: 'Aditya Kumar', desc: '输入西雅图、旧金山或纽约地址，挖出许可、分区、税务和学校信息。' },
      { group: 'Property Dossier', place: '2nd', name: 'Lot & Block', builder: 'Nicolas Dangg', desc: '从 7 个官方来源生成 King County 房产档案，可输出报告和 JSON。' },
      { group: 'Property Dossier', place: '3rd', name: 'TinyProperty', builder: 'AJ Kneisl', desc: '美国地址的许可、分区、税务、洪泛区和学校，每条记录都附来源。' },
      { group: 'Time Machine', place: '1st', name: 'Fineprint', builder: 'Hamdan Esmail', desc: '保存定价、费用、条款和隐私页的历史，带截图和逐词 diff。' },
      { group: 'Time Machine', place: '2nd', name: 'Time Machine', builder: 'Deepankar Patel', desc: '任意网页的版本历史：截图、文本和 diff，按日期回看。' },
      { group: 'Time Machine', place: '3rd', name: 'Pagipy', builder: 'Kunal Pandey', desc: '跟踪网站变化，提供快照、时间线和差异。' },
      { group: 'Get My Data Out', place: '1st', name: 'gmdo', builder: 'Nicolas Dangg', desc: '命令行导出 Canvas 成绩、作业和已提交文件，在真实学校账号上测试。' },
    ],
  },
  {
    id: 'launch',
    index: '04',
    title: 'TinySet + TinyResearch 发布悬赏',
    en: 'LAUNCH BOUNTIES',
    period: '2026.11 · 4 个获奖作品',
    count: 4,
    unit: '个获奖作品',
    desc: '围绕 TinySet 和 TinyResearch 的四个发布悬赏：投资人发现、表格僵尸检查、声明溯源和合规地图。',
    href: `${gh}/tree/main/TinySet_TinyResearch_Launch_Bounty_Winners`,
    items: [
      { group: 'TinySet', name: 'Funding Radar', builder: 'Sarvesh Bijawe', desc: '从近期可比交易中排序投资人，附证明、资格检查和 JSON / CSV 导出。' },
      { group: 'TinySet', name: 'Zombie Check', builder: 'Sarvesh Bijawe', desc: '审计 500 条真实职位，为每一行给出存活、放缓或僵尸的判定。' },
      { group: 'TinyResearch', name: 'Upstream', builder: 'Hamdan Esmail', desc: 'Chrome 扩展：选中一个声明，逐源追踪它从哪里来、在哪里被改写。' },
      { group: 'TinyResearch', name: 'Wayleave', builder: 'Deepankar Patel', desc: '选一个活动和 3–5 个地点，并排比较执照、费用、审批时间和续期。' },
    ],
  },
  {
    id: 'twelve-days',
    index: '05',
    title: '12 Days of Agents',
    en: 'ONE JOB A DAY',
    period: '12.08 — 12.23 · 12 个技能',
    count: 12,
    unit: '个技能',
    desc: '一天一个小生意任务，交给 Agent 完成：竞品价格、结账测试、线索发现、评论提醒等。',
    href: `${gh}/tree/main/12_Days_Of_Agents`,
    items: [
      { name: 'competitor-prices', desc: '从竞品自己的页面读出价格，做成表格。' },
      { name: 'checkout-testing', desc: '像新客户一样走一遍结账，试用优惠码，停在付款前并报告问题。' },
      { name: 'find-leads', desc: '找出符合理想客户画像的商家，附官网和公开联系方式。' },
      { name: 'compare-vendors', desc: '写一份带引用的供应商对比报告，给出前三名。' },
      { name: 'form-outreach', desc: '通过每个网站的联络或批发表单发送一次 pitch。' },
      { name: 'review-alerts', desc: '监控评论页，在新评论出现或评分变化时提醒你。' },
      { name: 'social-inbox', desc: '读取私信、评论和提及，列出询价、库存和订单问题，并起草回复。' },
      { name: 'ad-spend-check', desc: '列出广告账户里的活动、花费、点击和结果，标出没有回报的支出。' },
      { name: 'search-console-check', desc: '列出 Google 未收录的页面及原因，检查标题、描述和 canonical。' },
      { name: 'listing-fixes', desc: '找出缺描述、缺图或信息过期的商品，只修改你批准的条目。' },
      { name: 'website-edits', desc: '找出 WordPress、Squarespace 或 Wix 上的过期价格，确认后再改。' },
      { name: 'conversion-check', desc: '检查 Analytics 是否记录关键页面，找出有流量但没有转化的落地页。' },
    ],
  },
  {
    id: 'agency',
    index: '06',
    title: 'Hire Your Agency',
    en: 'A SMALL-BUSINESS TEAM',
    period: '6 个角色 · 一套技能',
    count: 6,
    unit: '个角色',
    desc: '把一整个营销团队做成技能：负责人、付费广告、SEO 与 AI 搜索、网站、市场情绪和社交媒体。',
    href: `${gh}/tree/main/Hire_Your_Agency`,
    items: [
      { name: 'Lead', desc: '了解你的生意，把任务分给正确的角色，并给你一次 stand-up。' },
      { name: 'Paid Ads', desc: '读竞品在 Meta 和 Google 的实时广告，找出浪费的预算，写周报。' },
      { name: 'SEO and AI search', desc: '检查关键页面、站点速度、Search Console 和 AI 答案，给出白话修复清单。' },
      { name: 'Web', desc: '在网站或商店里做小改动，上线前先给你看。' },
      { name: 'Market sentiment', desc: '对比你和竞品的评论，转成广告角度和脚本。' },
      { name: 'Social media', desc: '检查账号、起草一周帖子，在你点头后回复评论。' },
    ],
  },
];