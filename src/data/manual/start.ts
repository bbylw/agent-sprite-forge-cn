import type { DocSeed } from "../types";

export const startDocs: DocSeed[] = [
  {
    slug: "why",
    title: "为什么是 Agent Sprite Forge",
    latin: "WHY FORGE",
    minutes: 5,
    lede: "一组给 AI agent 的 2D 游戏美术技能：把一句话变成能进退、能打、能放进引擎的角色、物件、地图与整段游戏。",
    blocks: [
      {
        t: "figure",
        src: "stage/cast-4heroes.webp",
        alt: "四名真像素角色站在夕阳下的战场上：神社护卫、流浪女剑士、持锤的 Forge Bot 与戴斗笠的狸猫妖。",
        caption:
          "四名 1× 像素角色，由 v0.7 流程生成；每名 48 色，以 2× 显示，待机时身体随自己的像素呼吸。",
      },
      {
        t: "p",
        text: "Agent Sprite Forge（简称 ASF）不是另一款绘画软件，也不是一个模型。它是一组安装在编码 agent 里的 **技能包**：你在 Claude Code、Codex、Grok 或 Antigravity 里说清楚要什么，agent 负责拆解、调用生图或视频能力，剩下的苦活交给确定性的 Python 工具。",
      },
      {
        t: "stats",
        items: [
          ["5", "个技能，覆盖角色到世界"],
          ["4", "家宿主，共用一套工具"],
          ["0", "API key，也可用已登录额度"],
          ["1", "个 HTML，浏览器直接玩"],
        ],
      },
      { t: "h", text: "它替你做完的四件事" },
      {
        t: "list",
        items: [
          "**设计与拆解**：把“一个会跳劈的狐耳剑士”拆成画布尺寸、视角、母图、关键姿势与动作时间。",
          "**收敛到真资产**：去背景、找像素网格、锁调色板、闭合描边，而不是交给你一张边缘发虚的“像素风”图片。",
          "**量与节奏**：脚不能滑、循环要接上、攻击要有蓄力与停顿、每张定格该停几帧，都由工具量出来并写进数据。",
          "**打包与导出**：PNG、sprite sheet、Aseprite JSON、Godot 4、WebM 透明视频、Tiled、LDtk，或者一个能直接打开玩的单文件 HTML。",
        ],
      },
      { t: "h", text: "五种技能，各管一段" },
      {
        t: "table",
        head: ["技能", "负责什么", "你会拿到"],
        rows: [
          [
            "`generate2dsprite`",
            "角色母图、生物、道具、图标与特效；用文字画动作、会转的物件、八方向角色",
            "`master.json`、对齐帧、带时间与事件的动画片段、调色板、QA 与 Aseprite / Godot 导出",
          ],
          [
            "`video2dsprite`",
            "从一张母图生成整套动作（`sprite_set.py`），或处理一段现成视频",
            "去背、循环、重定时与完成帧；`animation.json` 3.0、透明 WebM、打包 MP4",
          ],
          [
            "`generate2dmap`",
            "俯视地图、横向卷轴、图块、道具包、视差与 HD-2D 舞台",
            "`map_bundle.v2`、碰撞与可达性检查、Tiled / Godot / LDtk 导出、可走预览",
          ],
          [
            "`generate2dmedia`",
            "所有生成请求的统一路由：五家 API 与本机 Codex / Antigravity / Grok CLI",
            "带凭据与账单行的媒体文件、路由记录",
          ],
          [
            "`codeart2d`",
            "纯代码绘制的精确调色板像素、矢量、特效与可玩布局；没有生成路由时的最后退路",
            "精确色帧、`fx.v1` 运行时、无缝图块、可玩包",
          ],
        ],
      },
      { t: "h", text: "从“零件”到“能玩的游戏”" },
      {
        t: "p",
        text: "1.0 之前，ASF 交付的是角色、动作和地图。v1.0 把这套工具整理成了三种完整成品：**HD-2D Boss 战**、拥有真深度的横向卷轴、以及会动的俯视地图。v1.1 又把“只用文字设计动作”“会转能打碎的物件”“八方向小角色”补齐了。",
      },
      {
        t: "cards",
        items: [
          {
            meta: "v1.1 · 2026-12",
            title: "用说的做动作",
            text: "生图模型先画六个关键姿势，再补中间画；不用视频，也不用骨骼，工具负责对位、换色与时间。",
          },
          {
            meta: "v1.1 · 2026-12",
            title: "会转、会受光、会散架",
            text: "一张图推导出 32 个角度、法线贴图与 16 块碎片；灯绕到哪里，光就跟到哪里。",
          },
          {
            meta: "v1.0 · 2026-12",
            title: "一个 HTML 直接玩",
            text: "战斗有真灯光，横版有真深度，俯视地图有风、有水、有灯；全部来自同一套地图与舞台工具。",
          },
        ],
      },
      {
        t: "quote",
        text: "把方括号换成你自己的世界，缺什么 agent 会问。",
        cite: "官方 README · 怎么开口",
      },
      { t: "h", text: "开始前先知道三件事" },
      {
        t: "note",
        tone: "warn",
        title: "工具能验证数字，不能替你审美",
        text: "手有没有多画一只、脸有没有走样，工具判断不了，必须放大逐帧看。QA 数字通过不等于视觉通过。",
      },
      {
        t: "note",
        tone: "warn",
        title: "可玩页面是网页，不是引擎工程",
        text: "成品是 14–21 MB 的单文件 HTML。图可以搬进引擎，俯视地图能以数据搬过去，光影与风暂时不行。官方完整流程只在一台 Windows 11、RTX 4090 的 Chrome / Edge 上验证过。",
      },
      {
        t: "note",
        tone: "note",
        title: "授权边界",
        text: "代码与文档是 MIT；你用 AI 模型生成的图和视频遵循对应供应商条款，不自动继承 MIT。请不要生成不属于你的角色或真人。",
      },
      {
        t: "p",
        text: "下一步从 [安装与运行](/docs/install) 开始；如果你在犹豫选哪家 AI，直接看 [选哪家 AI](/docs/which-ai)。",
      },
    ],
  },
  {
    slug: "install",
    title: "安装与运行",
    latin: "INSTALL",
    minutes: 6,
    lede: "四条命令装好技能与依赖，开一个新的 agent 会话，就能把第一句话交给锻炉。API key 不是必需项。",
    blocks: [
      { t: "h", text: "Claude Code：插件方式" },
      {
        t: "p",
        text: "Claude Code 用插件市场只拉取技能与清单元数据，不下载展示素材，安装最快。",
      },
      {
        t: "code",
        lang: "shell",
        title: "Claude Code 安装",
        code: `claude plugin marketplace add 0x0funky/agent-sprite-forge --sparse .claude-plugin skills
claude plugin install agent-sprite-forge@agent-sprite-forge
python -m pip install "numpy>=1.26" "Pillow>=10.1" "scipy>=1.11"`,
      },
      {
        t: "p",
        text: "`--sparse` 只检出 `.claude-plugin` 与 `skills/` 两个目录。第三行是 Python 基础依赖：NumPy、Pillow 与 SciPy；`scipy` 只在可玩页面、关键姿势、可破坏部件、画出来的动作、会转的物件与八方向角色中需要。",
      },
      { t: "h", text: "Codex、Grok、Antigravity：克隆后安装" },
      {
        t: "code",
        lang: "shell",
        title: "基础安装",
        code: `git clone https://github.com/0x0funky/agent-sprite-forge.git
cd agent-sprite-forge
python -m pip install -r requirements.txt`,
      },
      {
        t: "p",
        text: "接着按你使用的宿主选择一行安装命令；`--apply` 会备份已安装的旧副本，并写入一份 sha256 清单，之后可用 `--check` 检查是否发生漂移。",
      },
      {
        t: "code",
        lang: "shell",
        title: "写入对应宿主的技能目录",
        code: `# Codex
python tools/install_skills.py --apply --host codex

# Grok
python tools/install_skills.py --apply --host grok

# Antigravity CLI（1.5.16 或更新）
python tools/install_skills.py --apply --host agents

# 只装进某一个项目
python tools/install_skills.py --apply --host codex --dest ./my-game/.agents/skills`,
      },
      {
        t: "table",
        head: ["宿主", "参数", "默认安装位置"],
        rows: [
          ["Claude Code", "插件市场", "由 Claude Code 插件系统托管"],
          ["Codex", "`--host codex`", "Codex 用户级技能目录"],
          ["Grok", "`--host grok`", "`~/.grok/skills`"],
          ["Antigravity", "`--host agents`", "`~/.agents/skills`"],
          ["任意目录", "`--dest <folder>`", "你指定的技能文件夹"],
        ],
      },
      {
        t: "note",
        tone: "warn",
        title: "五个技能文件夹必须放在一起",
        text: "技能之间通过相对路径调用彼此的脚本。不要只复制其中一个文件夹，否则路由、共享模块与工具会找不到。",
      },
      { t: "h", text: "工具架：什么必须装，什么可选" },
      {
        t: "table",
        head: ["用途", "要求", "说明"],
        rows: [
          [
            "所有技能",
            "Python 3.10+ 与 `requirements.txt`",
            "NumPy ≥ 1.26、Pillow ≥ 10.1、SciPy ≥ 1.11",
          ],
          [
            "视频、整套动作、打包与场景循环",
            "ffmpeg 5.1+（在 `PATH` 中）",
            "需要 `libvpx-vp9` 与 `libx264`",
          ],
          [
            "生图 / 生视频",
            "任选其一：API key，或已登录的 Codex / Antigravity / Grok CLI",
            "Antigravity 只生图；Grok 可生图与图生视频",
          ],
          [
            "HD-2D 战斗、真深度横版",
            "Blender 4.2+，以及 Chrome / Edge",
            "用 `FORGE_BLENDER`、`FORGE_BROWSER` 可指定路径",
          ],
          ["会动的俯视地图", "Chrome / Edge 或 Chromium", "不需要 Blender"],
          ["pixelfx 特效路线", "Node 18+ 与自行克隆的 pixelfx", "可选；没有时特效走图像路线"],
          ["验证脚本与测试", "Node 22（可选）", "只在运行 JS 校验脚本时需要"],
        ],
      },
      { t: "h", text: "装完之后先做一次体检" },
      {
        t: "p",
        text: "开一个新的 agent 会话让技能加载，然后运行医生脚本，确认已配置的密钥（只会显示 yes / no，不打印密钥）与解析出的生成顺序。",
      },
      {
        t: "code",
        lang: "shell",
        title: "检查能力与路由",
        code: `python "<技能目录>/generate2dmedia/scripts/forge_doctor.py"
python "<技能目录>/generate2dmedia/scripts/route_media.py" resolve --kind image
python "<技能目录>/generate2dmedia/scripts/route_media.py" resolve --kind video`,
      },
      {
        t: "note",
        tone: "good",
        title: "没有 API key 也能开工",
        text: "不配置密钥时，生图依次尝试 Codex、Antigravity、Grok 的本机登录额度；视频只走 Grok 图生视频。用你自己的订阅额度，不会偷偷转成 API 计费。",
      },
      { t: "h", text: "容易踩到的四个点" },
      {
        t: "list",
        items: [
          "**装完要开新会话**：技能列表通常在会话启动时读取，旧会话里看不到新技能。",
          "**`--sparse` 与手动克隆别混用**：如果已经完整克隆，再跑一次 `install_skills.py --apply` 即可更新技能副本。",
          "**检查漂移**：运行 `python tools/install_skills.py --check --host codex`，能发现安装目录与当前版本不一致。",
          "**视频命令找不到 ffmpeg**：先确认 `ffmpeg -version` 在同一个终端里可用，且版本不低于 5.1。",
        ],
      },
      {
        t: "p",
        text: "环境就绪后，去 [六步流程](/docs/pipeline) 看一句话如何变成资产；或者直接打开 [提示词库](/docs/prompts) 挑一句开工。",
      },
    ],
  },
  {
    slug: "which-ai",
    title: "选哪家 AI",
    latin: "WHICH AI",
    minutes: 7,
    lede: "Codex、Grok、Antigravity 任意一家单独就能开工；Claude Code 很会指挥，但要配一个会画图的搭档。同一道题的五种实测放在这里。",
    blocks: [
      {
        t: "figure",
        video: "ai/fighters.mp4",
        src: "ai/fighters-poster.webp",
        ratio: "quad",
        alt: "同一招飞踢的四个版本：Codex、Grok、Claude 加 Codex、Claude 加 Codex 加 Grok，先按游戏速度播放，再慢放一次。",
        caption:
          "同一张成品 sprite、同一句“飞踢加跑步”的需求，四种配置各做一次；舞台、木桩、打击特效与慢放为展示后加。",
      },
      {
        t: "p",
        text: "官方在 2026-12-27 做了一轮对照：把同一张做好的 sprite 与同一句动作需求交给不同组合，只提供 ASF 说明书，每组做一次。它回答的是“我现在手上有什么，能做到什么程度”，不是模型排行榜。",
      },
      { t: "h", text: "同一招飞踢：五组数字" },
      {
        t: "table",
        head: ["你有的 AI", "谁负责指挥、谁负责画", "飞踢加跑步的实测"],
        rows: [
          ["**Codex**", "自己指挥、自己画", "6 张图，13 分钟"],
          ["**Grok**", "自己指挥，用它的视频模型出动作", "3 段视频，22 分钟"],
          ["**Claude Code + Codex**", "Claude 指挥，Codex 画", "12 张图，101 分钟"],
          [
            "**Claude Code + Codex + Grok**（最推荐）",
            "Grok 视频给动作依据，Codex 逐格重画，Claude 指挥并检查",
            "13 张图 + 2 段视频，65 分钟",
          ],
          [
            "**Antigravity**",
            "自己指挥、自己画；测试角色为另一台机器人",
            "2 张图，23 分钟，随后生图额度用完",
          ],
        ],
      },
      { t: "h", text: "为什么推荐三家组合" },
      {
        t: "p",
        text: "动作最难的是“动起来像真的”：纯文字画动作有时会把腿画长、多一只手；纯视频路线画风会被重绘。三件套让每种模型只做自己最强的一段——视频模型给运动参考，图像模型负责每一格的干净像素，Claude Code 负责拆解、验收与返修。",
      },
      {
        t: "code",
        lang: "text",
        title: "推荐组合的起手提示词",
        code: `Use $video2dsprite and $generate2dsprite on my finished sprite hero.png: [the move, from the
wind-up to the way back to standing]. Take the movement from a Grok clip, then have Codex paint
every drawing clean on the sprite's own dots. Show me the frames you chose before you paint.`,
      },
      {
        t: "note",
        tone: "good",
        title: "想用这个组合",
        text: "在同一台电脑上登录 Codex 与 Grok 的 CLI，然后在 Claude Code 里贴上面这段提示词。它不需要任何 API key。",
      },
      { t: "h", text: "只订一家，也能做完" },
      {
        t: "p",
        text: "“只订一家 AI 就能做”不是口号。下面两只水獭伐木工，从角色到挥斧，各由一家 AI 单独完成，给出的就是同一句话：",
      },
      {
        t: "quote",
        text: "A stout otter lumberjack in a checked shirt with a big axe, true pixel art for a side-view action game: standing and breathing, and one heavy blow with the axe.",
      },
      {
        t: "table",
        head: ["单独使用", "实测结果", "适合的起点"],
        rows: [
          ["Codex", "水獭：5 张图，13 分钟", "整套角色、用文字画动作、会转物件、八方向，一家全做"],
          ["Grok", "水獭：6 张图 + 1 段视频，30 分钟", "已有成品 sprite，用视频路线做整套动作"],
          [
            "Antigravity CLI",
            "小石灯笼：18×48 像素、15 色，约 7 分钟",
            "小物件、单张母图；视频仍需 Grok 或 API key",
          ],
        ],
      },
      {
        t: "p",
        text: "v1.1.1 补上了关键说明：**只有 Grok 的人，整套动作仍走视频路线**。Grok 不会严格照着形状图画，强行用文字画动作会走样；用它的图生视频，再由 `pixel_motion.py` 读回自己的像素网格，反而稳定。",
      },
      { t: "h", text: "按你手上的东西选" },
      {
        t: "cards",
        items: [
          {
            meta: "已经有 Claude Code",
            title: "再配一个画师",
            text: "加 Codex 最稳；做动作加 Grok 更顺。预算只够一家时，Codex 是通用性最高的画师。",
          },
          {
            meta: "只有 Codex",
            title: "直接开始",
            text: "角色、关键姿势动作、会转的物件、八方向都能做。先读 [六步流程](/docs/pipeline)。",
          },
          {
            meta: "只有 Grok",
            title: "走视频路线",
            text: "先准备一张满意的成品 sprite，再用 [整套动作](/docs/pipeline) 的视频流程生成 idle、走、跑、攻击。",
          },
          {
            meta: "有 Antigravity",
            title: "适合小件与辅助",
            text: "它既能当 agent，也能作为本机生图路由；额度有限，适合母图、修正与小物件。",
          },
        ],
      },
      {
        t: "note",
        tone: "warn",
        title: "阅读这些数字的正确方式",
        text: "每组只跑了一次，结果会随素材、提示词和当天额度波动。Claude + Codex 那组 101 分钟主要花在修图上，并不代表速度更慢；三件套也不是每次必胜。",
      },
      {
        t: "p",
        text: "想看每一次的数字与缺点，可以读官方对照文档与验证记录；想直接配置密钥或切换本机 CLI 路由，看 [路由与密钥](/docs/routes-keys)。",
      },
    ],
  },
];
