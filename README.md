# TinyFish Cookbook

<a href="https://agent.tinyfish.ai/">
  <img width="100%" alt="Search 与 Fetch 现已免费" src=".github/assets/banner.png" />
</a>

<div align="center">

[官网](https://tinyfish.ai/) · [文档](https://docs.tinyfish.ai/) · [Discord](https://discord.gg/tinyfish) · [许可证](LICENSE) · [X](https://x.com/Tiny_Fish) · [LinkedIn](https://www.linkedin.com/company/tinyfish-ai/) · [Threads](https://www.threads.com/@tinyfish_ai/) · [Instagram](https://www.instagram.com/tinyfish_ai/)

</div>

---

> **Search 与 Fetch 现已免费**
>
> TinyFish 的 **Search** 与 **Fetch 接口**现已向所有人免费开放，提供充足的速率限制，无需信用卡。同一个密钥、同一个控制台、同一组支撑生产负载的接口。[获取密钥](https://agent.tinyfish.ai/)

---

## 关于这份食谱

欢迎来到 **TinyFish Cookbook**！这是一份持续生长的食谱、演示与自动化合集，全部构建在 TinyFish 之上——面向 AI Agent 的网络层。

如果你的 Agent 需要搜索实时网页、把页面干净地读下来、跑完一段多步骤浏览器流程，或者访问一个没有开放 API 的网站，就从这里开始。

## 四个接口

TinyFish 提供四个接口，从毫秒级检索一直覆盖到完全托管的浏览器自动化。**Search** 与 **Fetch** 免费。

| 接口 | 作用 | 适合 | 速度 | 计费 |
|------|------|------|------|------|
| **Search** &nbsp; `api.search.tinyfish.ai` | 为 Agent 打造的快速结构化网页搜索：JSON 结果，多次调用排名稳定。 | 任何 Agent 的开箱即用检索层。为 LLM 消费设计，而不是让人逐条点开蓝色链接。 | < 0.5s | **免费** |
| **Fetch** &nbsp; `api.fetch.tinyfish.ai` | 任意 URL 转为干净的 Markdown / JSON / HTML。真实全浏览器渲染。失败的 URL 免费。 | 读取指定页面，把干净内容喂给 LLM。可直接替代 Firecrawl、原生 LLM fetch 或手写 Playwright。 | 数秒 | **免费** |
| **Agent** | 提供一个 URL 和自然语言目标。Agent 自动导航、操作，并返回干净的 JSON。 | 多步骤流程、复杂任务、结构化数据提取。 | 约 10 秒至数分钟 | 按量计费 |
| **Browser** | 租用一台完全托管的云浏览器，接入你自己的 Playwright 或 Selenium 脚本。 | 需要深度定制的 Agent 与脚本。 | 实时 | 按量计费 |

## 为什么选择 TinyFish？

- **任意网站变成 API**：把没有 API 的网站，变成可编程的数据源。
- **自然语言目标**：发送一个 URL 加一句 plain English，换回结构化 JSON。
- **真实浏览器自动化**：多步骤流程、表单、筛选、日历和动态内容，都在真实浏览器里完成。
- **内置隐身**：轮换代理和隐身配置随接口提供，不额外收费。
- **Vault**：面向 Agent 的凭据与会话记忆，覆盖需要登录的流程（1Password JIT、加密会话复用）。
- **生产级可观测性**：每次运行都有完整日志和调试信息。
- **Token 高效**：Fetch 会剥离导航、脚本和 Cookie 横幅，不再为垃圾 HTML 支付 token。

## 使用 TinyFish 的方式

一个 API 密钥。无论你在哪里构建，都可以直接使用。

### REST API

```bash
# Search
curl "https://api.search.tinyfish.ai?query=web+automation+tools" \
  -H "X-API-Key: $TINYFISH_API_KEY"

# Fetch
curl -X POST https://api.fetch.tinyfish.ai \
  -H "X-API-Key: $TINYFISH_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"urls": ["https://www.tinyfish.ai/"]}'

# Agent（流式）
curl -N -X POST https://agent.tinyfish.ai/v1/automation/run-sse \
  -H "X-API-Key: $TINYFISH_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://agentql.com", "goal": "Find all subscription plans and prices. Return JSON."}'
```

### MCP Server

把服务器 URL 填进 Claude Code、Cursor、Codex、ChatGPT 桌面版，或任何支持 MCP 的客户端。

```json
{
  "mcpServers": {
    "tinyfish": { "url": "https://mcp.tinyfish.ai" }
  }
}
```

### CLI

```bash
npm install -g @tiny-fish/cli
tinyfish auth login
tinyfish search query "web automation tools"
tinyfish fetch content get https://example.com
```

CLI 会把结果写入文件系统，而不是塞进模型的上下文窗口。Token 更低，输出更稳定。

### 脚本

用几个可复制的小脚本，把 TinyFish 放进日常工具。

| 脚本 | 说明 |
|------|------|
| [Raycast TinyFish Search](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/scripts/raycast-tinyfish-search) | 在 Raycast 里搜索网页，拿到格式化后的结果 URL、标题和摘要 |

### Agent Skill

一行命令安装。支持 Claude Code、Codex、Cursor、OpenCode、Antigravity 以及其他编码 Agent。这个 Skill 会教你的 Agent **什么时候**用 Search、Fetch 或 Agent，以及**怎么**调用它们。

```bash
npx skills add github.com/tinyfish-io/tinyfish-cookbook --skill use-tinyfish
```

在 [skills.sh/tinyfish-io/tinyfish-cookbook/use-tinyfish](https://skills.sh/tinyfish-io/tinyfish-cookbook/use-tinyfish) 查看。

想自己构建集成？`tinyfish-api` Skill 会把 API 参考交给你的编码 Agent：该调用 TinySearch、TinyFetch 还是 TinyAgent，请求和响应字段，错误处理与常见错误。

```bash
npx skills add github.com/tinyfish-io/tinyfish-cookbook --skill tinyfish-api
```

### SDK

```bash
pip install tinyfish              # Python
npm install @tiny-fish/sdk        # TypeScript
```

两套 SDK 都覆盖 Search、Fetch、Browser、Agent 和 Vault，能力完全对等。

### 已经接好的地方

查看 [Integrations](https://www.tinyfish.ai/integrations)。

## 食谱

每个文件夹都是一个独立项目。下面按用途分类，而不是按实现方式。

### 精选（在线演示）

这些食谱使用最新的 TinyFish SDK，并且已经部署了可以直接打开的在线演示。

| 食谱 | 说明 | 在线演示 |
|------|------|----------|
| [viet-bike-scout](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/viet-bike-scout) | 使用并行浏览器 Agent 对比越南各城市的摩托车租赁价格 | [演示](https://cookbook-viet-bike-scout.vercel.app/) |
| [tutor-finder](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/tutor-finder) | 面向多个平台的竞争性考试 AI 导师发现 | [演示](https://cookbook-tutor-finder.vercel.app/) |
| [openbox-deals](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/openbox-deals) | 跨 8 家零售商的实时开箱与翻新优惠聚合器 | [演示](https://cookbook-openbox-deals.vercel.app/) |
| [silicon-signal](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/silicon-signal) | 追踪半导体供应链的生命周期、可得性与交期信号 | [演示](https://cookbook-silicon-signal.vercel.app/) |
| [summer-school-finder](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/summer-school-finder) | 发现并对比全球大学的暑期学校项目 | [演示](https://cookbook-summer-school-finder.vercel.app/) |
| [tinyskills](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/tinyskills) | 多源 AI 技能指南生成器，抓取文档、GitHub 与开发者博客，整合成一份 SKILL.md | [演示](https://cookbook-tinyskills.vercel.app/) |
| [saigon-happy-hour-sniper](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/saigon-happy-hour-sniper) | 数秒内找到西贡的欢乐时光优惠 | [演示](https://saigon-happy-hour-sniper.vercel.app/) |
| [worldcup-briefing](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/worldcup-briefing) | AI 足球集锦：用 TinyFish Search 发现比赛画面，用 VideoDB 剪辑成片 | [演示](https://worldcup-briefing.vercel.app) |

### AABW 越南黑客松示例

为 [Agentic AI Build Week（AABW）](https://aabw.genaifund.ai/) 黑客松构建——2026 年 7 月 8 日至 12 日，胡志明市。完整赛道映射见[赛道说明](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/AABW_Vietnam_Hackathon_Samples/README.md)。

| 食谱 | 赛道 | 在线演示 |
|------|------|----------|
| [fareguard](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/AABW_Vietnam_Hackathon_Samples/fareguard) | 出行（Tasco）、航空（Vietjet） | [演示](https://fareguard.vercel.app/) |
| [finsight](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/AABW_Vietnam_Hackathon_Samples/finsight) | 金融服务 I（Shinhan）、金融服务 II（GoTymeX） | [演示](https://finsight.vercel.app/) |
| [founder-mode](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/AABW_Vietnam_Hackathon_Samples/founder-mode) | 创始人模式（GenAI Fund） | [演示](https://founder-mode-brown.vercel.app/) |
| [market-pulse](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/AABW_Vietnam_Hackathon_Samples/market-pulse) | 零售（Phong Vu）、零售与酒店（Guardian） | [演示](https://marketpulse-gray.vercel.app/) |
| [monai](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/AABW_Vietnam_Hackathon_Samples/monai) | 餐饮（KFC） | [演示](https://mon-ai-alpha.vercel.app/) |
| [rateradar](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/AABW_Vietnam_Hackathon_Samples/rateradar) | 金融服务 I（Shinhan）、金融服务 II（GoTymeX） | [演示](https://rateradar-teal.vercel.app/) |

### Bounty Drop 001 获奖作品

第一季 [TinyFish Student](https://tinyfish.ai/students) 与 [Ambassador](https://tinyfish.ai/ambassadors) 计划 Bounty Drop 的 12 个获奖作品：职位搜索、AI 搜索审计、品牌指南生成器和 iMessage 助手。查看[全部获奖作品](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/Bounty_Drop_001_Winners/README.md)。

### Bounty Drop 002 获奖作品

第二季 Bounty Drop 的 13 个获奖作品：在官方注册处核验执照、为没有 API 的网站构建 MCP Server、房产档案、网页版本历史，以及一个数据导出工具。查看[全部获奖作品](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/Bounty_Drop_002_Winners/README.md)。

### TinySet + TinyResearch 发布悬赏获奖作品

TinySet 与 TinyResearch 发布悬赏的四个获奖作品：TinySet 上的投资人发现器和表格僵尸检查器，TinyResearch 上的声明溯源工具和执照对比工具。查看[全部获奖作品](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/TinySet_TinyResearch_Launch_Bounty_Winners/README.md)。

### 12 Days of Agents

一天一个小生意任务，交给 AI Agent 完成，并封装成 Skill：竞品价格、结账测试、线索发现、供应商对比、表单外联、评论提醒等等。查看[全部 12 天](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/12_Days_Of_Agents/README.md)。

### Hire Your Agency

把一个小生意需要的整个营销团队做成 Skill：一个先了解业务、再给出汇报的线索角色，以及 Paid Ads、SEO 与 AI 搜索、网页编辑、市场情绪和社交媒体角色。查看[整个团队](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/Hire_Your_Agency/README.md)。

### 购物与优惠

| 食谱 | 说明 |
|------|------|
| [bestbet](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/bestbet) | 跨博彩平台对比体育投注赔率 |
| [game-buying-guide](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/game-buying-guide) | 并行对比 10 个游戏平台的视频游戏价格 |
| [lego-hunter](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/lego-hunter) | 跨 15+ 家零售商寻找稀有乐高库存，带价格和可得性分析 |
| [openbox-deals](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/openbox-deals) | 实时聚合开箱和翻新优惠 |
| [waifu-deal-sniper](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/waifu-deal-sniper) | 面向手办收藏者的 Discord 机器人，监控 AmiAmi、Mercari、Solaris Japan |
| [wing-command](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/wing-command) | 鸡翅追踪器，按口味偏好找到附近最好的鸡翅 |

### 旅行、住宿与本地生活

| 食谱 | 说明 |
|------|------|
| [stay-scout-hub](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/stay-scout-hub) | 面向会展和活动的跨站住宿搜索 |
| [viet-bike-scout](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/viet-bike-scout) | 对比越南各城市的摩托车租赁价格 |
| [district-rent-shark](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/district-rent-shark) | 越南租房市场情报，加上社区步行友好度评分 |
| [restaurant-comparison-tool](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/restaurant-comparison-tool) | 基于 Google Maps 的餐厅事前安全与过敏原情报 |
| [saigon-happy-hour-sniper](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/saigon-happy-hour-sniper) | 西贡实时欢乐时光优惠聚合器 |

### 研究与市场情报

| 食谱 | 说明 |
|------|------|
| [research-sentry](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/research-sentry) | 语音优先的学术研究副驾，扫描 ArXiv、PubMed 等来源 |
| [silicon-signal](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/silicon-signal) | 半导体供应链与交期信号 |
| [competitor-analysis](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/competitor-analysis) | 实时竞品定价情报面板 |
| [competitor-scout-cli](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/competitor-scout-cli) | 用自然语言研究竞品功能决策的 CLI |
| [logistics-sentry](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/logistics-sentry) | 追踪港口拥堵和承运商风险 |
| [tenders-finder](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/tenders-finder) | 跨多个门户发现新加坡政府招标 |

### 教育与探索

| 食谱 | 说明 |
|------|------|
| [tutor-finder](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/tutor-finder) | 面向竞争性考试的 AI 导师发现 |
| [summer-school-finder](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/summer-school-finder) | 对比全球大学的暑期学校项目 |
| [scholarship-finder](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/scholarship-finder) | 从官方来源拉取实时数据的奖学金发现 |

### 开发者工具

| 食谱 | 说明 |
|------|------|
| [code-reference-finder](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/code-reference-finder) | 从 GitHub 和 Stack Overflow 找到任意代码片段的真实用法 |
| [fast-qa](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/fast-qa) | 无代码 QA 测试平台，支持并行测试和实时浏览器预览 |
| [strands-tinyfish-mcp](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/strands-tinyfish-mcp) | 通过托管 MCP Server，给 Strands Agent 接上 TinyFish 搜索与读取能力 |
| [tinysearch-nextjs-starter](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/tinysearch-nextjs-starter) | 起步模板：Next.js + Vercel AI SDK 聊天应用，已把 TinySearch 和 TinyFetch 接成工具 |
| [tinyskills](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/tinyskills) | 从文档、GitHub 和开发者博客生成完整的 SKILL.md 指南 |
| [tinyfish-browser-quickstarts](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/tinyfish-browser-quickstarts) | 通过 CDP 把 Playwright、Puppeteer、browser-use、Stagehand，以及 Playwright 和 Chrome DevTools MCP Server 接到 TinyFish 远程浏览器 |

### 金融与决策

| 食谱 | 说明 |
|------|------|
| [loan-decision-copilot](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/loan-decision-copilot) | 跨银行和地区的贷款对比 |

### 生活方式与健康

| 食谱 | 说明 |
|------|------|
| [anime-watch-hub](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/anime-watch-hub) | 找到阅读或观看喜欢的漫画与动画的网站 |
| [pharmacy-panic](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/pharmacy-panic) | 实时对比越南主要连锁药店的药品价格 |

> 每周都有新食谱。查看 [CONTRIBUTING.md](https://github.com/tinyfish-io/tinyfish-cookbook/blob/main/CONTRIBUTING.md)，提交你的作品。

### n8n 工作流

预构建的 n8n 工作流，导入 JSON 即可运行。

| 工作流 | 说明 |
|--------|------|
| [Competitor Scout](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/N8N_WorkFlows/Competitor%20Scout%20CLI) | 用 OpenAI 规划、TinyFish 收集证据，研究竞品功能决策 |
| [Web Research Agent](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/N8N_WorkFlows/Web%20Research%20Agent) | 用 TinyFish 抓取任意网站，并把摘要保存到 Notion 的聊天机器人 |
| [Daily Product Hunt Tracker](https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/N8N_WorkFlows/Daily%20Product%20Hunt%20Tracker) | 定时把 Product Hunt 每日前 5 名推送到 Telegram 的工作流 |

## 快速开始

### 1. 获取 API 密钥

在 [agent.tinyfish.ai](https://agent.tinyfish.ai/) 注册。无需信用卡。Search 与 Fetch 开箱即用，且免费。

### 2. 运行第一个任务

#### cURL

```bash
curl -N -X POST https://agent.tinyfish.ai/v1/automation/run-sse \
  -H "X-API-Key: $TINYFISH_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://agentql.com",
    "goal": "Find all AgentQL subscription plans and their prices. Return result in json format"
  }'
```

#### Python

```python
import json, os, requests

response = requests.post(
    "https://agent.tinyfish.ai/v1/automation/run-sse",
    headers={
        "X-API-Key": os.getenv("TINYFISH_API_KEY"),
        "Content-Type": "application/json",
    },
    json={
        "url": "https://agentql.com",
        "goal": "Find all AgentQL subscription plans and their prices. Return result in json format",
    },
    stream=True,
)

for line in response.iter_lines():
    if line:
        line_str = line.decode("utf-8")
        if line_str.startswith("data: "):
            event = json.loads(line_str[6:])
            print(event)
```

#### TypeScript

```typescript
const response = await fetch("https://agent.tinyfish.ai/v1/automation/run-sse", {
  method: "POST",
  headers: {
    "X-API-Key": process.env.TINYFISH_API_KEY,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    url: "https://agentql.com",
    goal: "Find all AgentQL subscription plans and their prices. Return result in json format",
  }),
});

const reader = response.body.getReader();
const decoder = new TextDecoder();

while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  console.log(decoder.decode(value));
}
```

> 想把本地 demo 分享给朋友？用 [tinyfi.sh](https://tinyfi.sh/)——免费，而且足够简单。

## Star 历史

<p align="center">
  <a href="https://www.star-history.com/#tinyfish-io/tinyfish-cookbook&type=date">
    <img src="https://api.star-history.com/svg?repos=tinyfish-io/tinyfish-cookbook&type=date&legend=top-left" alt="Star History Chart">
  </a>
</p>

## 贡献者

<a href="https://github.com/tinyfish-io/tinyfish-cookbook/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tinyfish-io/tinyfish-cookbook" />
</a>

用 TinyFish 做出了很酷的东西？我们想把它放进来。完整说明见[贡献指南](https://github.com/tinyfish-io/tinyfish-cookbook/blob/main/CONTRIBUTING.md)。

## 社区与支持

- [Discord](https://discord.gg/tinyfish)：提问、分享你在构建的东西、随便聊聊。
- [文档](https://docs.tinyfish.ai/)
- [tinyfish.ai](https://tinyfish.ai/)

## 法律声明

这个项目是分享 TinyFish 产品相关衍生作品、代码示例与最佳实践的社区空间。使用这里的材料，即表示你理解并同意以下内容：

- **“按现状”提供**：这里分享的所有代码、脚本和文档均按“现状”和“现有可用”提供。对于社区贡献内容的准确性、可靠性或安全性，TinyFish 不作任何明示或暗示的保证。
- **没有维护义务**：TinyFish 没有义务监控、更新或修复社区贡献的衍生作品中的 bug、错误或安全漏洞。
- **用户责任**：在生产环境使用任何代码之前，你需自行审查和测试。使用这些衍生作品的风险由你自行承担。
- **责任限制**：对于因使用或无法使用这个项目中的内容而产生的任何索赔、损害或其他责任，包括但不限于系统故障、数据丢失或安全漏洞，TinyFish 概不负责。

> 说明：社区贡献不代表 TinyFish 的官方观点或受支持的产品。

---

<img src="https://github.com/user-attachments/assets/2cf004f0-0065-4f21-9835-12ac693964f1" width="100%" />