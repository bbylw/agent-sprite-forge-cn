import type { DocSeed } from "../types";

export const referenceDocs: DocSeed[] = [
  {
    slug: "routes-keys",
    title: "路由、供应商与 API key",
    latin: "ROUTES & KEYS",
    minutes: 7,
    lede: "每一张图、每一段视频都经过 route_media.py：先付费 API（如果配置了密钥），再本机已登录的 CLI，最后才是代码绘制。每次调用都留一条账。",
    blocks: [
      {
        t: "p",
        text: "ASF 不绑定任何一家模型。`generate2dmedia` 把所有生成请求收口到一条路由上，并在返回结果里写明这次实际走了哪条路。你可以在配置里调整供应商优先级与模型，也可以在什么都没配的情况下直接用本机 CLI 订阅额度。",
      },
      { t: "h", text: "路由顺序" },
      {
        t: "table",
        head: ["顺序", "路由", "图像", "视频", "什么时候用"],
        rows: [
          [
            "1",
            "**API**：你配置的密钥",
            "OpenAI、Google Gemini、xAI、BytePlus Seedream、fal.ai（参考图编辑）",
            "xAI、BytePlus Seedance、fal.ai（Kling v3、Veo 3.1、Luma、MiniMax、Wan、Vidu、LTX）",
            "只要配置了密钥就走，不再逐次询问",
          ],
          [
            "2",
            "**本机 CLI**：已登录的 Codex / Antigravity / Grok",
            "Codex `image_gen`（最多 8 张参考图）→ Antigravity 生图 → Grok 单张生图或编辑",
            "Grok 图生视频（ACP 模式，6 秒或 10 秒）",
            "没有密钥，或所有 API 因账号原因被拒（无 key、鉴权、额度、限流）时；只用订阅额度",
          ],
          [
            "3",
            "**代码绘制**（`codeart2d`）",
            "代码画像素、矢量、特效、图块",
            "骨骼动画",
            "最后退路：完全没有可用路由（`no-route`，退出码 3），或你明确要求用代码画",
          ],
        ],
      },
      {
        t: "note",
        tone: "warn",
        title: "三条不可越过的规则",
        text: "内容审核拒绝（moderation refusal），或任何可能已经产生费用的结果，**不会**自动换一条路由重试。本机 CLI 路线永不读取 API key；每个供应商只读自己的密钥，不会借用别家的。",
      },
      { t: "h", text: "支持的 API 供应商" },
      {
        t: "table",
        head: ["供应商", "密钥变量", "图像", "视频", "备注"],
        rows: [
          [
            "OpenAI",
            "`OPENAI_API_KEY`",
            "生成与编辑，16 张参考图，原生 alpha",
            "不支持",
            "默认模型 `gpt-image-2.5-sunburst`",
          ],
          [
            "Google Gemini",
            "`GOOGLE_API_KEY` 或 `GEMINI_API_KEY`",
            "生成与编辑，14 张参考图",
            "不支持",
            "Pro 模型适合主角母图；带 SynthID 水印",
          ],
          [
            "xAI",
            "`XAI_API_KEY`",
            "生成与编辑，5 张参考图",
            "1–15 秒，480p–1080p，可固定末帧",
            "草稿可用 Lite 模型",
          ],
          [
            "BytePlus ModelArk",
            "`ARK_API_KEY`",
            "Seedream 生成与编辑，10 张参考图",
            "Seedance，4–15 秒，可固定末帧",
            "需先激活模型；不处理真实人脸",
          ],
          [
            "fal.ai",
            "`FAL_KEY`",
            "参考图编辑（Nano Banana 2 / Pro、Seedream 5、GPT Image 2）",
            "Kling v3、Veo 3.1、Luma Ray 3.2、MiniMax H3、Wan 3.0、Vidu Q3、LTX-2.5",
            "每个精选模型都可固定末帧；Veo / LTX 会把静帧补成 16:9 并记录裁切框",
          ],
        ],
      },
      {
        t: "p",
        text: "每个模型的能力上限都会先与 `capabilities.json` 核对；不支持的请求会说明原因后跳过，或自动调整并注明（例如把视频时长吸附到模型支持的档位）。所有输出片段都会去掉音轨。",
      },
      { t: "h", text: "密钥放在哪里" },
      {
        t: "p",
        text: "每个供应商只从环境变量或一份用户级配置文件读取自己的密钥，环境变量优先。配置文件永远不放在项目目录里。",
      },
      {
        t: "table",
        head: ["系统", "配置文件位置"],
        rows: [
          ["Windows", "`%APPDATA%\\agent-sprite-forge\\config.json`"],
          [
            "macOS / Linux",
            "`~/.config/agent-sprite-forge/config.json`（或 `$XDG_CONFIG_HOME/agent-sprite-forge/config.json`）",
          ],
        ],
      },
      {
        t: "code",
        lang: "json",
        title: "config.json 示例（每个字段都可省略）",
        code: `{
  "OPENAI_API_KEY": "sk-...",
  "GEMINI_API_KEY": "...",
  "XAI_API_KEY": "xai-...",
  "ARK_API_KEY": "...",
  "FAL_KEY": "key-id:key-secret",
  "providers": {
    "order": { "image": ["gemini", "openai"], "video": ["byteplus"] }
  }
}`,
      },
      {
        t: "note",
        tone: "note",
        title: "保护密钥",
        text: "密钥只在进程内读取：不会打印、写日志、拼进命令行或传给子进程。macOS / Linux 上建议 `chmod 600` 配置文件。",
      },
      { t: "h", text: "本机 CLI 路由" },
      {
        t: "list",
        items: [
          "**Codex CLI**：内置 `image_gen`，支持最多 8 张参考图；无密钥时图像首选。",
          "**Antigravity CLI（`agy`）**：内置图像生成，支持参考图编辑，不做视频。安装后在自己的终端里打开一次完成登录。可用 `--route antigravity-cli` 指定。",
          "**Grok CLI**：支持单张生图、参考图编辑，以及 ACP 模式的图生视频（6 秒或 10 秒）；是目前唯一的本机视频路由。",
        ],
      },
      { t: "h", text: "花费记录与预算上限" },
      {
        t: "p",
        text: "每一次调用——无论是付费 API 还是本机额度——都会在 `<project>/.forge/ledger.jsonl` 写入一行：估价、供应商任务 id、产物 sha256；每个输出目录还保留一份 `job.json`。",
      },
      {
        t: "code",
        lang: "shell",
        title: "查账与限额",
        code: `python "<generate2dmedia>/scripts/media_ledger.py" summary

# 运行工具时附加预算上限
... --budget-usd 5 --max-calls 40

# 环境变量硬上限
export FORGE_MAX_PAID_REQUESTS=40
export FORGE_SESSION_IMAGES=120
export FORGE_SESSION_VIDEOS=20`,
      },
      {
        t: "note",
        tone: "warn",
        title: "没有默认上限",
        text: "除非你显式设置 `--budget-usd`、`--max-calls` 或上面几个环境变量，否则付费路由不会因为花费自动停下。正式批量生成前先跑一次 `forge_doctor.py` 与 `resolve`，确认走的是你以为的那条路。",
      },
    ],
  },
  {
    slug: "skills-tools",
    title: "技能与工具清单",
    latin: "SKILLS & TOOLS",
    minutes: 8,
    lede: "五个技能、几十个 Python 脚本。你不需要记住每个命令：agent 会按 SKILL.md 的路由表调用；但知道每段由谁负责，排错会快很多。",
    blocks: [
      {
        t: "p",
        text: '所有脚本都位于 `skills/<技能名>/scripts/`，从你的项目根目录运行，例如 `python "<技能目录>/generate2dsprite/scripts/pixel_edit.py" ...`。在 Codex 里，`codeart2d` 与 `generate2dmedia` 设为仅显式调用，其余三个技能内部会路由到它们。',
      },
      { t: "h", text: "五个技能" },
      {
        t: "table",
        head: ["技能", "适合什么", "主要产物"],
        rows: [
          [
            "`generate2dsprite`",
            "母图、角色、生物、道具、图标、特效；关键姿势动作、会转物件、八方向",
            "`master.json`、对齐帧、带 tick 与事件的 clips、调色板、QA、Aseprite / Godot 导出",
          ],
          [
            "`video2dsprite`",
            "从一张母图生成整套动作；或处理单段现成视频",
            "去背、登记、循环或重定时后的帧；`animation.json` 3.0、透明 WebM、打包 MP4、PNG 回退",
          ],
          [
            "`generate2dmap`",
            "俯视与横版地图、图块、道具包、视差、HD-2D 舞台",
            "`map_bundle.v2`、碰撞与导航检查、Tiled / Godot / LDtk 导出、HTML 预览",
          ],
          [
            "`generate2dmedia`",
            "所有图像与视频生成的统一路由；五家 API 与本机 CLI",
            "带路由凭据与账本行的媒体文件",
          ],
          [
            "`codeart2d`",
            "精确调色板像素、平面矢量、特效、自动图块、布局与视差；最后退路或按要求使用",
            "精确色帧、`fx.v1` 运行时、无缝图块、可玩包、`codeart-meta.json`",
          ],
        ],
      },
      { t: "h", text: "按阶段找工具" },
      {
        t: "table",
        head: ["阶段", "核心脚本", "负责什么"],
        rows: [
          [
            "母图与设计",
            "`master_still.py`、`key_poses.py`、`palette_tool.py`",
            "生成三版母图、核准、垫边；把每个动作姿势画在设计旁边并按同一网格读回；OKLab 调色板与锁定",
          ],
          [
            "文字画动作",
            "`painted_motion.py`、`pixel_motion.py`",
            "关键姿势、补间、逐只手重画、滑步检查、合并 clips；以及把视频帧读回像素网格并标出破损帧",
          ],
          [
            "会转物件 / 八方向",
            "`solid_forms.py`、`eight_ways.py`、`breakable_parts.py`",
            "形体 → 贴图 → 任意角度 + 法线 + 碎片；五面画八方向并加入地图；Boss 可断部件的所有组合",
          ],
          [
            "整套动作",
            "`sprite_set.py`、`finish_frames.py`、`gait_loop.py`、`retime.py`、`animation_review.py`",
            "`plan / run / review / accept / retake / report`；完成与调色板锁定；实测步态循环；单次动作重定时；候选帧分类",
          ],
          [
            "打包与引擎",
            "`engine_export.py`、`validate_animation.py`、`export_engine.py`、`assemble_frames.py`",
            "`animation.json` 3.0、透明 WebM、打包 MP4、移动端档位、解码校验；Aseprite / Godot 导出；无损帧包",
          ],
          [
            "像素专项",
            "`pixel_look.py`、`pixel_reduce.py`、`sheet_qc.py`、`scale_frames.py`",
            "按参考图生成 1× cast / pose / view；整数像素网格缩色；切格前找溢出；整套动作统一缩放与根点",
          ],
          [
            "俯视地图",
            "`top_down.py`、`map_bundle.py`、`map_nav.py`、`build_scene_preview.py`",
            "平面 / 道具 / 地面 / 打包 / 页面 / 自检 / 录像；地图数据校验；碰撞、可达性与传送门；单文件可走 HTML",
          ],
          [
            "横版与 HD-2D",
            "`side_view.py`、`hd2d_stage.py`、`hd2d_pictures.py`、`hd2d_page.py`",
            "横版按深度切层与烘光；HD-2D 舞台渲染、检查与录像；把舞台做成可玩 Boss 战",
          ],
          [
            "地图导出",
            "`export_tiled.py`、`export_godot.py`、`export_ldtk.py`",
            "Tiled 1.10、Godot 4.3+、LDtk 1.5.3",
          ],
          [
            "媒体路由",
            "`route_media.py`、`media_providers.py`、`cli_media.py`、`forge_doctor.py`、`media_ledger.py`",
            "统一解析并调用图像 / 视频路由；五家 API 适配器；本机 CLI；体检；账本汇总",
          ],
          [
            "代码绘制",
            "`render_pixelspec.py`、`svg_render.py`、`rig_animate.py`、`fx_build.py`、`autotile_build.py`",
            "PixelSpec 渲染与 QA；SVG 渲染与骨骼；六种特效预设；无缝图块；布局与周期视差",
          ],
        ],
      },
      { t: "h", text: "所有工具的共同约定" },
      {
        t: "list",
        items: [
          "每个工具都有 `--help`，先看参数再调用，不靠记忆拼命令。",
          "输出总是写到**新的输出文件夹**，不会覆盖旧目录；重跑等于多一版可对比的结果。",
          "标准输出是一行 JSON，方便 agent 与脚本读取；错误原因写在同一行里。",
          "退出码：`1` 失败；`3` 没有可用生成路由；`4` 已产出文件但 QA 未通过，需要人工检查。",
          "绝大多数工具会写 `job.json` 或 `CREDITS.txt`；使用 pixelfx 特效时请保留 `CREDITS.txt` 并在游戏里署名。",
        ],
      },
      { t: "h", text: "目录结构" },
      {
        t: "code",
        lang: "text",
        title: "源码目录",
        code: `agent-sprite-forge/
  .claude-plugin/        plugin.json、marketplace.json（Claude Code）
  skills/
    generate2dsprite/    SKILL.md、agents/openai.yaml、references/、scripts/
    video2dsprite/
    generate2dmap/
    generate2dmedia/
    codeart2d/           examples/ 含展示页的每一份 spec
  shared/                共享模块与 JSON schema（会同步进各 skill）
  tools/                 install_skills.py、vendor_sync.py、check_links.py
  tests/                 pytest 与 node 测试
  docs/                  专题文档、实测与限制
  src/                   展示素材
  CHANGELOG.md
  LICENSE
  THIRD_PARTY_NOTICES.md`,
      },
      {
        t: "code",
        lang: "shell",
        title: "维护与验证（仅贡献代码时需要）",
        code: `python tools/install_skills.py --check --host codex
python tools/vendor_sync.py
python tools/check_links.py
python -m pip install -r requirements-dev.txt
python -m pytest -q
node --test "tests/js/*.test.mjs"`,
      },
      {
        t: "note",
        tone: "note",
        title: "SKILL.md 才是路由表",
        text: "具体的分支判断、参数与何时降级，都写在各技能的 `SKILL.md` 与 `references/` 里。这份清单用于建立全局地图；实际调用以当前版本的技能说明为准。",
      },
    ],
  },
  {
    slug: "prompts",
    title: "提示词库",
    latin: "PROMPTS",
    minutes: 8,
    lede: "可以直接抄的起手式。把方括号换成你的世界，没写的部分 agent 会追问；你也可以一次说全，让第一版更接近目标。",
    blocks: [
      {
        t: "p",
        text: "这些提示词都假设技能已安装、已开新会话。句式尽量保持“用哪个技能 + 对什么素材 + 要什么结果 + 先给我看什么”。明确“先给我看三版/六张关键姿势再继续”，能避免一口气跑偏。",
      },
      { t: "h", text: "角色：一张母图 → 整套动作" },
      {
        t: "code",
        lang: "text",
        title: "先母图，再整套动作",
        code: `Use $generate2dsprite to make a master still of [who] for a 2D [kind of game], side view, facing
right. Show me three takes. Then use $video2dsprite to turn the one I approve into idle, run,
attack and hurt, and export it for Godot.`,
      },
      { t: "h", text: "动作：没有视频路线，用文字画" },
      {
        t: "code",
        lang: "text",
        title: "关键姿势画动作",
        code: `Use $generate2dsprite on my finished sprite hero.png and let the image model design an attack
from key drawings, no video clip: [what happens, from the wind-up to the way back to standing,
and what each hand does]. Show me the six key drawings before you go on.`,
      },
      {
        t: "code",
        lang: "text",
        title: "推荐三家组合：视频给运动，Codex 重画，Claude 检查",
        code: `Use $video2dsprite and $generate2dsprite on my finished sprite hero.png: [the move, from the
wind-up to the way back to standing]. Take the movement from a Grok clip, then have Codex paint
every drawing clean on the sprite's own dots. Show me the frames you chose before you paint.`,
      },
      { t: "h", text: "会转、会受光、会碎的物件" },
      {
        t: "code",
        lang: "text",
        title: "会转的物件",
        code: `Use $generate2dsprite to make [two or three things] that turn, take light and break,
in the manner of style.png, as my game sees them from above at a slant.`,
      },
      { t: "h", text: "八方向角色" },
      {
        t: "code",
        lang: "text",
        title: "俯视地图用的小人",
        code: `Use $generate2dsprite to make a small top-down character in eight directions, standing and
walking: [who, clothes, one distinguishing prop]. Build a simple jointed body first, then
paint the five views on its shape. Keep the same height and palette in every direction.`,
      },
      { t: "h", text: "真像素：照参考图做 1× sprite" },
      {
        t: "code",
        lang: "text",
        title: "跟随参考图的像素画风",
        code: `Use $generate2dsprite with pixel_look on my approved design [design.png]. Make a 1x master
that follows the reference style [style.png] at a planned height of [80] px. Show me the ruler
and the redrawn picture on the character's own grid before reading it back.`,
      },
      { t: "h", text: "地图与游戏" },
      {
        t: "code",
        lang: "text",
        title: "会动的俯视地图，可在浏览器里走",
        code: `Use $generate2dmap to make a living map from above that I can walk through in the browser:
[a place], [when], made of [two or three materials]. Only there one finds [three things].`,
      },
      {
        t: "code",
        lang: "text",
        title: "HD-2D Boss 战",
        code: `Use $generate2dmap to make an HD-2D boss battle I can play in the browser: [who] against
[what], in [where and when]. [Which parts of it] can break off, and then it fights in another
way. First show me four manners to choose from.`,
      },
      {
        t: "code",
        lang: "text",
        title: "有真深度的横版街景",
        code: `Use $generate2dmap to make a side-scrolling level I can play in the browser: [a street or
place], [time of day and weather]. First show me four different manners for the same small
place, and build the level only after I choose one.`,
      },
      { t: "h", text: "明确控制路由与花费" },
      {
        t: "code",
        lang: "text",
        title: "指定本机路由与预算",
        code: `Use $generate2dsprite with --route antigravity-cli (or codex-cli) and --budget-usd 0.
Make the master still of [who] at [96] px tall. Check forge_doctor first and tell me which
route will run before generating anything.`,
      },
      { t: "h", text: "方括号里该写什么" },
      {
        t: "table",
        head: ["占位符", "建议写法", "例子"],
        rows: [
          [
            "`[who]`",
            "身份 + 1–2 个醒目特征 + 一件道具",
            "a young swordswoman with a teal hood and one steel sword",
          ],
          ["`[kind of game]`", "玩法与视角", "side-view action game / top-down farming RPG"],
          [
            "`[what happens]`",
            "从起手到收招，写清哪只手做什么",
            "she crouches, leaps forward, brings the blade overhead and lands",
          ],
          [
            "`[a place]`",
            "地点 + 时间 + 2–3 种材质",
            "a shrine courtyard at dusk, stone steps and red maple",
          ],
          [
            "`[which parts]`",
            "能被破坏的具体部位与后果",
            "its left arm; after it breaks it breathes blue fire",
          ],
        ],
      },
      { t: "h", text: "让第一版更稳的五个习惯" },
      {
        t: "list",
        ordered: true,
        items: [
          "**要求先看再继续**：母图三选一、关键姿势六张先看、四张画法先挑——这几道闸门能省下最多返工。",
          "**给尺寸与视角**：写“80 px 高、侧视朝右、HD 或 1× 像素”，比“高清像素风”有效得多。",
          "**动作写到双手**：说清哪只手举刀、哪只手扶柄、前冲多少；不要只写“帅气地攻击”。",
          "**先定画风参考**：有一张 `style.png` 就明确提“in the manner of style.png”，并先看它生成的画法样张。",
          "**明确引擎与导出**：说要 Godot 4、Aseprite 还是单文件 HTML；不同目标会影响工具链与帧规格。",
        ],
      },
      {
        t: "note",
        tone: "warn",
        title: "生成前确认权利",
        text: "不要描摹、也不要提示生成不属于你的角色或真人。你生成的图与视频遵循所用模型供应商的条款，而不是代码的 MIT 授权。",
      },
    ],
  },
  {
    slug: "limits",
    title: "已知限制",
    latin: "KNOWN LIMITS",
    minutes: 8,
    lede: "哪些已经验证、哪些只验证了一半、哪些还没试过。把边界写在前面，比让工具在项目里翻车更省时间。",
    blocks: [
      {
        t: "note",
        tone: "warn",
        title: "先记住一句话",
        text: "QA 数字不等于视觉通过。工具能测滑步、色数、尺寸、帧序与接缝，但测不出“手画成了六指”或“这张脸不好看”。手、脸、武器轮廓必须人眼放大逐帧检查。",
      },
      { t: "h", text: "验证到哪一步" },
      {
        t: "table",
        head: ["领域", "已验证", "只验证一部分或未验证"],
        rows: [
          [
            "整体环境",
            "一台 Windows 11、RTX 4090、Python 3.13；Chrome 与 Edge",
            "Linux、macOS、Safari、Firefox、真机手机均未完整验证",
          ],
          [
            "角色与整套动作",
            "母图、去背、登记、循环、重定时、Aseprite / Godot 导出结构",
            "部分引擎导出只做到解析级；Godot 导入没有全部实机验证",
          ],
          [
            "真像素与 pixel looks",
            "80 px 弓箭手三法对比、四名 1× 角色战斗、168 张画",
            "更多屏幕尺寸、更多像素密度、更多画风组合",
          ],
          [
            "文字画动作",
            "石狮、跳劈、推车水井、小铁匠；五组实际在 Godot 4.5.1 读入",
            "脚步与待机暂未用文字画动作做；手和脸仍需人眼",
          ],
          [
            "会转物件 / 八方向",
            "推车水井、船炮 32 角度 16 碎片、小铁匠与太空人八方向",
            "复杂细长结构易出黑点或断点；左右翻转会交换非对称细节",
          ],
          [
            "地图与可玩场景",
            "俯视地图、横版街景、HD-2D Boss 的实机运行与录像；Tiled 重渲染",
            "Godot / LDtk 导出只到解析级；网页的光、风、水导不出去",
          ],
          [
            "引擎工程",
            "可玩 HTML 与 Aseprite / Godot 导出文件",
            "可玩页面不是 Godot / Unity 工程；敌人、对话、剧情是各游戏自己的脚本",
          ],
        ],
      },
      { t: "h", text: "视频与帧返修" },
      {
        t: "list",
        items: [
          "`pixel_motion.py` 目前只在**攻击动作**上验证过破损帧的自动标出与重画；走路与待机还没有。",
          "标记为 `torn` 的帧是“需要放大看一眼”，不是“直接丢掉”；`firstFrameDiffers` 偏大本身不算错误。",
          "没有视频路线时无法走图生视频；Grok 是唯一的本机视频路由，也可接 xAI、BytePlus 或 fal.ai 的付费视频。",
          "内容审核拒绝或可能已扣费的失败不会自动切换路由重试，需要你改提示词或素材后手动重来。",
        ],
      },
      { t: "h", text: "三条新路线各自的坑" },
      {
        t: "cards",
        items: [
          {
            meta: "文字画动作",
            title: "模型仍会走样",
            text: "初版关键姿势的腿可能比 sprite 长；可能多画一只手；可能整排画小。大小、格线和滑步工具会报，手和脸要自己看。只有 Grok 时不要用，改走视频路线。",
          },
          {
            meta: "会转物件",
            title: "细长部件最脆弱",
            text: "炮管、旗杆、烟囱在转角处容易留黑点或断点；背光面缺少贴图信息时会偏平。请在 `page` 中转完整一圈再收工。",
          },
          {
            meta: "八方向",
            title: "翻转会换边",
            text: "画五面、翻三面意味着单肩包、歪帽子、头盔反光会左右换边。角色高度较大时不建议用八方向小图，应单独设计各方向。",
          },
        ],
      },
      { t: "h", text: "代码绘制与媒体路由" },
      {
        t: "list",
        items: [
          "`codeart2d` 是最后退路：只有当完全没有生成路由，或你明确要求代码绘制时才会用；所有代码产物都会明确标注来源。",
          "付费 API 路由没有默认金额上限，除非设置 `--budget-usd`、`--max-calls` 或 `FORGE_MAX_PAID_REQUESTS` 等。",
          "API 供应商能力会变；工具会在发送前与 `capabilities.json` 核对，但遇到模型下线或配额变化仍需更新技能版本。",
          "本机 CLI 依赖你已登录的 Codex、Antigravity 或 Grok，版本更新可能改变行为；遇到异常先用 `forge_doctor.py` 检查。",
        ],
      },
      { t: "h", text: "还没验证，不代表不能用" },
      {
        t: "p",
        text: "官方验证集中在一台 Windows 机器上，是因为那是最先跑通整条流水线的环境，不代表其他系统一定失败。如果你在 macOS、Linux 或手机浏览器上尝试，建议先用一个小角色、一张小地图跑完整条流程，保留 `job.json` 与日志，再逐步放大规模。",
      },
      {
        t: "note",
        tone: "good",
        title: "先小后大",
        text: "最稳的上手顺序：一张 48–80 px 的静态母图 → 一个 idle → 一个攻击动作 → 一张小俯视地图 → 才是一个可玩场景。每一步都检查 JSON、放大看帧、再继续。",
      },
    ],
  },
  {
    slug: "releases",
    title: "版本记录",
    latin: "RELEASES",
    minutes: 6,
    lede: "从 0.4 的大升级到 1.1.3 的八处小修：一条从“能做 sprite”到“能交付可玩游戏”的版本线。",
    blocks: [
      {
        t: "p",
        text: "当前手册同步到 **v1.1.3（2026-12-28）**。完整英文变更日志与每个版本的发布说明在官方项目页：[CHANGELOG.md](https://github.com/0x0funky/agent-sprite-forge/blob/main/CHANGELOG.md) 与 [Releases](https://github.com/0x0funky/agent-sprite-forge/releases)。",
      },
      { t: "h", text: "版本时间线" },
      {
        t: "table",
        head: ["版本", "日期", "主题", "要点"],
        rows: [
          [
            "**1.1.3**",
            "2026-12-28",
            "八处小修，来自五位贡献者",
            "帧序号按数值排序、`pixel_edit` 始终写 PNG、背景适配尺寸修复、PowerShell BOM、hibit 边缘孤点、缩放重名保护、`--reject-edge-touch`、`--upload-url`",
          ],
          [
            "1.1.2",
            "2026-12-28",
            "更好读的 README 与各家 AI 对照",
            "README 从 1,490 行收回一页；专题移到 `docs/`；新增《选哪家 AI》对照与三件套分工",
          ],
          [
            "1.1.1",
            "2026-12-27",
            "只用 Grok 也能做整套动作",
            "明确 Grok 仅用视频路线；补充先读角色手脚、地面攻击与冲刺的提示词；工具与默认值未变",
          ],
          [
            "1.1.0",
            "2026-12-27",
            "用说的做动作、会转的东西、八个方向",
            "新增 `painted_motion.py`、`solid_forms.py`、`eight_ways.py` 与法线 / 碎片 / 单页调试",
          ],
          ["1.0.2", "2026-12-26", "iPhone 上变成黑色的房子", "修复可玩页面在 iOS 上的渲染问题"],
          ["1.0.1", "2026-12-25", "去不掉的粉色残边", "修复抠图后残留的洋红边"],
          [
            "**1.0.0**",
            "2026-12-24",
            "从一个角色到能玩的游戏",
            "HD-2D Boss 战、有真深度的横版关卡、会动的俯视地图；单文件 HTML 交付",
          ],
          [
            "0.8.0",
            "2026-12-07",
            "做游戏学到的，与像素道具读回",
            "把游戏经验收回工具；像素道具与物件读回",
          ],
          [
            "0.7.0",
            "2026-12-05",
            "AI 图转真像素",
            "按计划身高制作尺子，模型在角色自己的格子上重画再逐格读回",
          ],
          [
            "0.6.0",
            "2026-11-13",
            "pixel looks 与宿主 API",
            "照参考图生成 1× sprite；FFT 找格子；一母图派生 cast / pose / view",
          ],
          [
            "0.5.0",
            "2026-11-07",
            "hibit 画风",
            "平涂 AI 图压成真正单色板像素画，加入 pixelfx 特效路线",
          ],
          ["0.4.0", "2026-10-06", "大升级", "整套动作、去背、循环、重定时、引擎导出全面成形"],
        ],
      },
      { t: "h", text: "v0.4 的硬指标" },
      {
        t: "table",
        head: ["指标", "升级前", "升级后"],
        rows: [
          ["每帧颜色", "594–709", "16–19"],
          ["孤立像素", "732", "75"],
          ["漏 key 像素", "7,780", "0"],
          ["145 帧处理耗时", "271 s", "44 s"],
        ],
      },
      {
        t: "p",
        text: "这组数字来自 v0.4 的实测记录，也是后面所有版本“让工具把关”的起点：抠图、去孤点、统一调色板、批量处理，全都由确定性代码完成。",
      },
      { t: "h", text: "v1.1.3：八处小修的具体内容" },
      {
        t: "list",
        items: [
          "**帧 10 排在帧 9 后面**：`animation_review.py`、`gait_loop.py`、`retime.py`、`engine_export.py` 过去把 `sheet-1.png` 到 `sheet-16.png` 按字符串读成 1、10、11……现在按数值排序；带前导零的文件名保持原顺序。",
          "**`pixel_edit.py apply` 总是写 PNG**：以前 WebP 会按原名有损写出，几乎每个像素都变；JPEG 会直接报错。现在 JSON 的 `file` 字段写明实际文件。",
          "**`conform_background.py --mode ground-fit`** 修复部分尺寸（如 1536×1024 到 1920×1080）报“box offset can't be negative”的问题。",
          "**Windows PowerShell 5.1 保存的编辑文件**带 BOM 时 `pixel_edit.py` 也能读取。",
          "**HiBit 也会清理画面边缘的孤点**，不再只清理内部。",
          "**`pixel_reduce.py --upscale` 不再重名覆盖**：遇到 `hero.png` 与 `hero@2x.png` 会停下并指出冲突。",
          "**`--reject-edge-touch` 尊重 `--allow-source-edge-touch`**：人工看过的原始格可以碰边，成品帧不行。",
          "**新增 `route_media.py video --upload-url`**：为不留存的 xAI 团队指定视频上传地址；只记录主机与地址哈希。该参数只对 API 路由有效，且只用模拟服务器验证过，没有发起付费调用。",
        ],
      },
      { t: "h", text: "版本号怎么读" },
      {
        t: "list",
        items: [
          "**主版本（1.x）**：交付形态变化。1.0 从零件到可玩游戏；1.1 增加文字动作、会转物件与八方向。",
          "**次版本（x.1）**：能力包。每个次版本都尽量保持旧流程与默认值不变。",
          "**补丁（x.x.N）**：修 bug 与文档补充。1.1.1 只改指南，1.1.2 只改文档，1.1.3 全是小修。",
        ],
      },
      {
        t: "note",
        tone: "note",
        title: "同步说明",
        text: "这份手册依据 v1.1.3（2026-12-28）公开资料整理，最后同步于 2026-12-29。若你安装的版本更新，请以对应版本的指南与 CHANGELOG 为准。",
      },
    ],
  },
];
