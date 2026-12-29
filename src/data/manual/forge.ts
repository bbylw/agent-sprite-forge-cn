import type { DocSeed } from "../types";

export const forgeDocs: DocSeed[] = [
  {
    slug: "pipeline",
    title: "六步流程：从一句话到资产",
    latin: "PIPELINE",
    minutes: 8,
    lede: "先核准母图，再扩成整套动作，最后由确定性工具量、修、打包。中途每一步都有能打开检查的产物，不会一口气跑到底才发现方向错了。",
    blocks: [
      {
        t: "p",
        text: "一条完整的资产线永远是同一个节奏：你描述需求，agent 规划并问你缺的参数；先给一版你能点头的母图；再沿某条路线扩展；工具负责对齐、循环、计时与验收；最后输出引擎或网页能读的文件。",
      },
      {
        t: "steps",
        items: [
          {
            title: "把需求说清楚",
            meta: "你 + agent",
            text: "说清角色是谁、游戏类型、视角与朝向、要哪些动作、最终进哪个引擎。缺尺寸、帧数或动作清单时，agent 会先问，而不是盲画。",
          },
          {
            title: "核准母图（master still）",
            meta: "master_still.py",
            text: "生图路径先出三版母图，你挑一版或让它改；核准后写入 master.json，之后的姿势、动作与配色都从这张图长出来。",
          },
          {
            title: "选定扩展路线",
            meta: "按目标分流",
            text: "整套动作默认一动作一段视频；只有文字路线时用关键姿势画动作；俯视地图与可玩场景交给 generate2dmap。",
          },
          {
            title: "工具逐关处理",
            meta: "sprite_set.py / video2dsprite.py",
            text: "去背、找格子、对位、锁色、挑循环、重定时；只有画坏的帧才重画，其余保持原样。每道关都有指标和记录。",
          },
          {
            title: "打包与校验",
            meta: "engine_export.py",
            text: "写入 animation.json 3.0、透明 WebM、打包 MP4 与 PNG 回退；再解码校验每帧是否完整。",
          },
          {
            title: "进引擎或网页",
            meta: "Aseprite / Godot / HTML",
            text: "导出 Aseprite JSON 或 Godot SpriteFrames；可玩场景直接输出单文件 HTML，在浏览器里行走、战斗与录像。",
          },
        ],
      },
      { t: "h", text: "路线怎么选" },
      {
        t: "table",
        head: ["你想要的", "默认路线", "什么时候换路线"],
        rows: [
          [
            "一张母图 → 整套动作（idle / 走 / 跑 / 攻击 / 跳 / 受击）",
            "`video2dsprite` + `sprite_set.py`，一动作一段视频",
            "只有 Grok 时仍走这条，用它的图生视频",
          ],
          [
            "一个明确动作，没有视频路线",
            "`generate2dsprite` + `painted_motion.py`，文字先出关键姿势",
            "想要完全掌控节奏、前冲距离与定格时也选它",
          ],
          [
            "一个动作已有现成视频",
            "`video2dsprite.py` 单段处理",
            "视频模型把某几帧画坏时，用 `pixel_motion.py` 标出并只重画那些帧",
          ],
          ["会转、会受光、会碎的物件", "`solid_forms.py`", "需要 32 个角度、法线贴图或碎片时"],
          [
            "俯视地图里的八向小人",
            "`eight_ways.py` → `top_down.py`",
            "只需横版大角色时走普通 sprite 流程",
          ],
          [
            "角色走进地图、可以玩的场景",
            "`generate2dmap`：`top_down.py` / `side_view.py` / `hd2d_stage.py`",
            "地图文件改一行即可替换角色",
          ],
        ],
      },
      {
        t: "code",
        lang: "text",
        title: "整套动作的起手提示词",
        code: `Use $generate2dsprite to make a master still of [who] for a 2D [kind of game], side view, facing
right. Show me three takes. Then use $video2dsprite to turn the one I approve into idle, run,
attack and hurt, and export it for Godot.`,
      },
      {
        t: "figure",
        video: "pipeline/aria-scene.mp4",
        src: "pipeline/aria-scene-poster.webp",
        ratio: "frame",
        alt: "Aria 跑过生成的草原背景，刺出一剑后继续奔跑。",
        caption:
          "一张母图（本机 Codex CLI 生成）→ 每个动作一段 Grok 图生视频 → 六个动作；场景中的每一帧都来自实机运行。",
      },
      { t: "h", text: "工具在量什么，修什么" },
      {
        t: "list",
        items: [
          "**软抠图与边缘**：去掉背景时保留半透明头发与衣角，再按调色板收敛，避免残留彩边。",
          "**对位与登记**：同一动作的帧落在同一基线，画布只增不裁，不让角色被切头切脚。",
          "**循环与步态**：走、跑、待机按实测步幅与接缝挑选循环；不合适的候选会被降级或要求重录。",
          "**时间与事件**：每段动作写成 60 Hz tick，带收招、命中、停顿与过渡；不是简单平均分配。",
          "**单帧返修**：`pixel_edit.py` 只改指定格；`pixel_motion.py` 标出视频模型画坏的帧，`finish --again` 用重画结果替换。",
        ],
      },
      { t: "h", text: "产物长什么样" },
      {
        t: "table",
        head: ["文件", "内容", "给谁用"],
        rows: [
          ["`master.json`", "核准母图、画布、比例与采样网格", "后续所有工具"],
          ["`animation.json` 3.0", "动作、帧、tick、事件、循环点、资源清单", "网页运行时与导出器"],
          [
            "透明 WebM / 打包 MP4 / PNG",
            "网页与视频工具用的动作资源",
            "Playwright、游戏页面、社媒导出",
          ],
          ["Aseprite JSON / SpriteFrames", "帧矩形、时长、动作映射", "Aseprite、Godot 4"],
          ["`.forge/ledger.jsonl`", "每次生成的路由、估价与产物 sha256", "成本核对与复现"],
        ],
      },
      {
        t: "code",
        lang: "shell",
        title: "典型工具调用（按实际技能目录替换）",
        code: `python "<generate2dsprite>/scripts/master_still.py" prompt --out hero-master
python "<generate2dsprite>/scripts/master_still.py" generate --takes 3
python "<generate2dsprite>/scripts/master_still.py" approve --take 2

python "<video2dsprite>/scripts/sprite_set.py" plan --master hero-master/master.json --actions idle,run,attack,hurt
python "<video2dsprite>/scripts/sprite_set.py" run
python "<video2dsprite>/scripts/sprite_set.py" review
python "<video2dsprite>/scripts/sprite_set.py" accept`,
      },
      {
        t: "note",
        tone: "note",
        title: "退出码也是信息",
        text: "所有工具默认打印一行 JSON。退出码 1 表示失败；3 表示当前没有任何生成路由；4 表示已经产出结果但 QA 未通过，仍可打开来检查，不要直接当成可用资产。",
      },
      {
        t: "note",
        tone: "warn",
        title: "别把“文件写出来了”当成“引擎能读”",
        text: "Godot、Tiled、LDtk 等导出中，一部分只做到结构或解析级验证；Aseprite 与部分引擎项目曾在实机打开过。真正进项目前请自己导入一次，并检查帧序、锚点与循环点。",
      },
      { t: "h", text: "为什么不让 agent 一把梭" },
      {
        t: "p",
        text: "AI 模型擅长造型与想法，不擅长保持 60 帧里同一只手不抖、不滑步、不忽然变大。流程把“画”和“量”拆开：模型只负责它擅长的画面；所有坐标、色数、时长、基线与循环都由 Python 工具计算。于是每次返工只修真正坏的那一格，而不是整段重来。",
      },
      {
        t: "p",
        text: "下一步：想用文字设计动作，读 [画出来的动作](/docs/painted-motion)；想维持整套动作的视频路线，读 [真像素与画风](/docs/pixel-styles) 里的 `pixel_motion.py` 一节。",
      },
    ],
  },
  {
    slug: "painted-motion",
    title: "画出来的动作",
    latin: "PAINTED MOTION",
    minutes: 8,
    lede: "以前每个动作都要从一段视频开始。v1.1 起，生图模型可以直接读文字设计动作：先画六个关键姿势，再把每一张画到角色自己的像素格上。",
    blocks: [
      {
        t: "figure",
        src: "pipeline/fox-poses.webp",
        ratio: "strip",
        fit: "contain",
        alt: "狐耳女剑士跳劈的六个关键姿势：蹲低、蓄势、起跳、举刀、劈落、收势，每格都有编号。",
        caption:
          "从左到右、从上到下：六个关键姿势定义重心、持刀手与前冲距离；工具先看结构，再让模型补中间画。",
      },
      {
        t: "p",
        text: "这条路线适合做**单动作**：跳劈、踏地、挥锤、飞踢。它不需要视频模型，也不需要骨骼绑定；生图模型看着已经核准的 sprite，先画关键姿势，再画关键姿势之间的格子，工具把这些全部收敛到你的 sprite 自己的大小、颜色和像素。",
      },
      {
        t: "note",
        tone: "note",
        title: "先判断你该不该用这条路",
        text: "只有 Grok 时不要用文字画动作——官方实测它不会严格照着形状图画，应改走图生视频路线。没有视频路线、或想精确控制节奏与前冲距离时，文字画动作最合适。",
      },
      { t: "h", text: "四步拆解" },
      {
        t: "steps",
        items: [
          {
            title: "照文字画六个关键姿势",
            meta: "6 个姿势 · 记号色",
            text: "模型参考做好的 sprite，读你描述的动作，先画出六个决定重心与节奏的瞬间。手套与袖子会临时涂上记号色（例如一蓝一黄、一紫一青），这样近的手和远的手不会在后续混淆。",
          },
          {
            title: "把每一张画到自己的格子上",
            meta: "1 格 = 1 像素",
            text: "工具先把画布与尺寸调到 sprite 的规格，再让模型在同样的格子上重画干净。腿部或手臂是否变长、整张是否画小，都会在这一步被检查出来。",
          },
          {
            title: "逐只手放大，重画细节",
            meta: "26 只手一次通过",
            text: "握刀的手最容易糊成一块。工具把每只手单独裁出来放大再画一次；记号色之后换回原本的红色袖口与手套，只重画不对的那几张。",
          },
          {
            title: "补齐中间画并定时间",
            meta: "88×94 · 1.1 秒",
            text: "关键姿势之间补上中间画，13 张图解里留下真正对得上节奏的 7 张完成稿；工具对齐脚底基线、计算滑步、写入每张的停留时间与事件。",
          },
        ],
      },
      {
        t: "figure",
        src: "pipeline/move-4.webp",
        ratio: "strip",
        fit: "contain",
        alt: "跳劈完成后的像素帧表：站立、蹲低、起跳、半空举刀、劈下、低身落地、再站起，衣服恢复为红色。",
        caption:
          "完成：13 张画排成一张可切分的 sprite sheet。工具把记号色换回原色、让脚踩在地上，并排好每张停多久。",
      },
      { t: "h", text: "实测数字" },
      {
        t: "table",
        head: ["角色或物件", "动作", "生成的图", "成品与备注"],
        rows: [
          [
            "石狮",
            "走路 + 踏地",
            "17 张",
            "四条腿用四种记号色，近腿与远腿全程不交换；成品 15 张走路 / 1.23 秒、13 张踏地 / 1.03 秒、12 张成品",
          ],
          ["狐耳女剑士", "跳劈", "13 张", "成品 7 张，88×94，1.1 秒，前冲 67 像素"],
          ["小铁匠", "八方向站走", "7 张", "56 行高；配合 `eight_ways.py`"],
          ["女巫（只用 Codex）", "挥扫把", "5 张", "13 格，11 分钟；收招时扫把略短"],
          ["机器人（只用 Antigravity）", "举锤砸下", "2 张", "8 格，23 分钟；额度用完后未补中间画"],
        ],
      },
      {
        t: "p",
        text: "每张生成大约花一分钟；丢掉的和试画的都算进上面的数字。整个流程只需要一条**生图路径**（例如 Codex CLI 订阅），不需要视频，也不需要 Blender。",
      },
      { t: "h", text: "工具各自负责哪一段" },
      {
        t: "table",
        head: ["子命令", "作用"],
        rows: [
          ["`painted_motion.py ask`", "把动作写成生图模型的指令：关键姿势、补间、单处返修或换腿"],
          [
            "`painted_motion.py read`",
            "找到画里的格子，把每一张缩到 sprite 大小与调色板，并警告过大、过小、缺肢或多肢",
          ],
          ["`painted_motion.py hands`", "裁出每一只手放大重画，重画后贴回"],
          ["`painted_motion.py check`", "量滑步与抖动，标出不合格的帧"],
          [
            "`painted_motion.py join`",
            "写入 `clips.json`：每帧时间、事件与过渡，与视频路线共用后续工具",
          ],
        ],
      },
      {
        t: "code",
        lang: "text",
        title: "让 agent 直接按新路线做",
        code: `Use $generate2dsprite on my finished sprite hero.png and let the image model design an attack
from key drawings, no video clip: [what happens, from the wind-up to the way back to standing,
and what each hand does]. Show me the six key drawings before you go on.`,
      },
      { t: "h", text: "你会拿到什么" },
      {
        t: "list",
        items: [
          "一张张画与 `clips.json`：时间和事件格式与视频路线一致，后续检查页、Aseprite、Godot、网页游戏都能接着用。",
          "五组用新做法完成的角色实际在 Godot 4.5.1 里读入过；可玩页面也能直接加载。",
          "如果同时生成了法线贴图或碎片（会转的物件、八方向），会一并附在输出目录。",
          "失败或需要重画的帧单独保存在输出目录中，方便放大对照，不会被悄悄丢掉。",
        ],
      },
      {
        t: "note",
        tone: "warn",
        title: "会出什么错",
        text: "生图模型仍会走样：初版关键姿势的腿比 sprite 长、有一张多出一只手、有一排整个画小。大小、格线和滑步工具会报出来；手和脸必须自己放大逐帧看。",
      },
      {
        t: "note",
        tone: "note",
        title: "不是新发明，但程序是新的",
        text: "先画关键姿势再补中间画与动画一样古老；裁出手部重画也是常规修正手法。ASF 提供的是把这套流程自动化的程序、指南与实测，不主张这些美术手法的发明权。",
      },
    ],
  },
  {
    slug: "solid-forms",
    title: "会转、会受光、会碎的物件",
    latin: "SOLID FORMS",
    minutes: 7,
    lede: "一张图变成 32 个角度，带法线贴图与碎片。推车、水井、宝箱、大炮：灯绕到哪里，光就照到哪里；被击中时，碎成一块块。",
    blocks: [
      {
        t: "figure",
        video: "stage/things.mp4",
        src: "stage/things-poster.webp",
        alt: "条纹棚子的小吃推车和红屋顶的水井在石板广场上旋转，一盏灯绕着它们走；随后散成碎片又合起来。",
        caption:
          "两样东西各只用了一张图：每个角度、光影与碎片都由几何形体推导；灯和影子为实机效果。",
      },
      {
        t: "p",
        text: "角色可以靠左右翻转省一半工作，道具不行：推车要能转到任何一面，夜里一盏灯经过时木板与铜壶要有明暗变化，被打一下还要能散开。`solid_forms.py` 把这件事拆成“搭形体 → 贴一张画 → 由形体算其余”。",
      },
      {
        t: "stats",
        items: [
          ["32", "个角度，任意面可连续旋转"],
          ["16", "块碎片，可独立散开与复位"],
          ["22 + 8", "推车与水井的素面基本体"],
          ["1", "张直视角贴图作为起点"],
        ],
      },
      { t: "h", text: "三步做法" },
      {
        t: "steps",
        items: [
          {
            title: "用简单立体搭出素面形状",
            meta: "推车 22 个 / 水井 8 个",
            text: "agent 先用盒子、圆柱、薄板搭出正面、侧面与顶面。此时只有形状与朝向，没有木板、铁钉或青苔；每个部件都知道自己属于谁。",
          },
          {
            title: "生图模型只画一张直视角贴图",
            meta: "1 张图",
            text: "模型按素面形状画上材质：木板、铁钉、条纹棚子、屋瓦、青苔与铜壶。只画直视图，不需要每个角度都重新生成。",
          },
          {
            title: "读回形体，其余全部由程序推导",
            meta: "read / turn / break",
            text: "`read` 把画上的颜色贴回对应的立体面；`turn` 生成任意数量角度并附法线贴图；`break` 把物件切成可拼回的碎片；`slices` 输出平面层；`page` 生成一个能转、能打光、能打碎的单文件 HTML。",
          },
        ],
      },
      {
        t: "table",
        head: ["子命令", "输出", "用途"],
        rows: [
          ["`solid_forms.py show`", "素面形体与朝向图", "给 agent 核对结构"],
          ["`solid_forms.py ask`", "生图指令", "让模型按形体画直视角材质"],
          ["`solid_forms.py read`", "带方向属性的像素面", "把贴图收回立体"],
          ["`solid_forms.py turn`", "任意角度帧 + 法线贴图", "游戏里的灯光与旋转"],
          ["`solid_forms.py slices`", "按深度切开的平面层", "给只能叠层的引擎"],
          ["`solid_forms.py break`", "碎片集合", "被击碎、散开、复位"],
          ["`solid_forms.py page`", "单文件 HTML 调试页", "检查每个角度、灯光与碎片"],
        ],
      },
      { t: "h", text: "实测：只用 Codex 做一门船炮" },
      {
        t: "p",
        text: "在 v1.1 的独立测试里，一个新 agent 只用 Codex（GPT-6.3 Astra）和说明书，把一张船用大炮图变成 **32 个角度与 16 块碎片**，用时 6 分钟。它能随灯转动发亮，也能打散再拼回；成品炮管上留了几个小黑点，需要人眼复核。",
      },
      {
        t: "table",
        head: ["项目", "实测结果", "备注"],
        rows: [
          [
            "推车 + 水井",
            "3 张图（含试画与弃稿）",
            "推车 22 个基本体、水井 8 个；轮廓保留 0.95–1.0",
          ],
          ["船上的大炮", "1 张图 → 32 角度 + 16 碎片，6 分钟", "只用 Codex；炮管有少量黑点"],
          ["需要什么", "一条生图路径", "不需要视频路径，也不需要 Blender"],
        ],
      },
      {
        t: "code",
        lang: "text",
        title: "起手提示词",
        code: `Use $generate2dsprite to make [two or three things] that turn, take light and break,
in the manner of style.png, as my game sees them from above at a slant.`,
      },
      { t: "h", text: "放进游戏时注意什么" },
      {
        t: "list",
        items: [
          "**透视要统一**：素面形体搭好之后不要中途改俯视角，否则法线方向与贴图会对不上。",
          "**用 `page` 先验收**：转一圈看背面有没有空洞，再拖动灯看高光是否跳变，最后打碎看碎片有没有悬空。",
          "**法线贴图是附加项**：只叠层的引擎可以不用法线，直接用 `slices` 的平面层做简单明暗。",
          "**同一场景风格要一致**：大炮与推车若来自不同色调的提示词，放在同一盏灯下会像两个游戏；先定一张 style 参考图。",
        ],
      },
      {
        t: "note",
        tone: "warn",
        title: "仍需人眼检查的地方",
        text: "细长部件（炮管、旗杆、烟囱）在转动时最容易出现断点或黑点；背光面如果原贴图没有信息，程序只能按形体推导，可能偏平。务必在 `page` 里转完整一圈再收工。",
      },
    ],
  },
  {
    slug: "eight-ways",
    title: "八方向角色",
    latin: "EIGHT WAYS",
    minutes: 6,
    lede: "给俯视地图用的小角色：一个角色，八个方向，站着和走路。画五面，另外三面左右翻转；每一步的头和脸都是同一个。",
    blocks: [
      {
        t: "figure",
        video: "stage/ways.mp4",
        src: "stage/ways-poster.webp",
        alt: "戴红头巾的小铁匠围成一圈，同时朝八个方向行走站立，一盏灯在中央绕行。",
        caption: "小铁匠：56 行高，7 张设计图，生成站立与走路两套八方向动作，并附法线贴图。",
      },
      {
        t: "p",
        text: "俯视地图里，角色不能只有正面、背面与侧面。`eight_ways.py` 先用简单关节身体定出方向与姿态，让生图模型照着画，再按身体部位逐格读回像素；需要时直接交给 `top_down.py`，只改地图文件里的一行，就能把角色换进会动的地图。",
      },
      { t: "h", text: "四步做法" },
      {
        t: "steps",
        items: [
          {
            title: "搭一个有关节的简单身体",
            text: "agent 用基础体搭出角色比例与八个朝向的关节姿态；比例、头身比与朝向在这里定死，不交给模型发挥。",
          },
          {
            title: "生图模型画五个面",
            text: "只画五个方向（例如下、左下、左、左上、上）；另外三个方向由左右翻转得到。所有面共享同一套配色、头饰和服装细节。",
          },
          {
            title: "按身体部位逐格读回",
            text: "工具按头、躯干、四肢分块从画里读出像素，把每一格锁回 sprite 自己的网格与调色板；站立与走路分别生成，头和脸始终是同一个人。",
          },
          {
            title: "导出与放进地图",
            text: "输出八方向站走片段与法线贴图；`top_down.py` 会把整套动作装进俯视地图，并保留方向切换时的脚步对齐。",
          },
        ],
      },
      { t: "h", text: "实测数字" },
      {
        t: "table",
        head: ["项目", "数字", "备注"],
        rows: [
          ["小铁匠", "56 行高，7 张设计图", "8 个方向；站立与走路；附法线贴图"],
          [
            "太空人（只用 Codex）",
            "6 张图，8 分钟",
            "8 方向站走；头盔反光左右会换边，属可接受小瑕疵",
          ],
          ["机器人（只用 Antigravity）", "2 张图，23 分钟", "关键姿势之间没有补画，额度耗尽"],
          ["需要什么", "一条生图路径", "不需要视频，不需要 Blender"],
        ],
      },
      {
        t: "code",
        lang: "shell",
        title: "工具链",
        code: `python "<generate2dsprite>/scripts/eight_ways.py" show --out blacksmith-form
python "<generate2dsprite>/scripts/eight_ways.py" ask  --out blacksmith-ask
python "<generate2dsprite>/scripts/eight_ways.py" read --out blacksmith-read
python "<generate2dsprite>/scripts/eight_ways.py" join --out blacksmith-ways

# 放进会动的俯视地图时，修改地图的角色配置指向新 sprite
python "<generate2dmap>/scripts/top_down.py" build --out village`,
      },
      { t: "h", text: "什么时候值得用" },
      {
        t: "list",
        items: [
          "俯视或斜俯视 RPG、生活模拟、战术游戏里需要自由走向的小角色。",
          "希望每个方向都能被场景里的灯照亮：法线贴图让它在夜里有体积。",
          "角色高度较小（约 40–80 行像素）时效果最好；过大的主角建议改用完整 sprite 流程分别做各方向大图。",
          "同一个角色换装或换材质时，优先重跑 `ask` 而不是手改八个方向，以保持各面一致。",
        ],
      },
      {
        t: "note",
        tone: "warn",
        title: "常见瑕疵",
        text: "左右翻转会让不对称细节换边，例如头盔反光、单肩包或歪戴的帽子。设计时尽量让这些小细节左右对称，或在提示词里明确“非对称元素放在对称不影响观感的位置”。",
      },
      {
        t: "code",
        lang: "text",
        title: "起手提示词",
        code: `Use $generate2dsprite to make a small top-down character in eight directions, standing and
walking: [who, clothes, one distinguishing prop]. Build a simple jointed body first, then
paint the five views on its shape. Keep the same height and palette in every direction.`,
      },
    ],
  },
  {
    slug: "pixel-styles",
    title: "真像素与三种画风",
    latin: "PIXEL STYLES",
    minutes: 10,
    lede: "真像素不是把 AI 图缩小。它是让模型在角色自己的格子上再画一次，再逐格读回 1× 像素；同一条思路还有照参考图走的 pixel looks 与平涂转像素的 hibit。",
    blocks: [
      {
        t: "p",
        text: "AI 模型无法直接摆放真像素：图一缩小边缘就发软、颜色上万、小眼睛化成灰；直接说“pixel art”，格子大小又不统一，一个格子里挤好几种颜色。ASF 的办法很直接——让图像模型在**角色自己的像素网格**上再画一次，旁边放一把由母图做成的等比尺子，然后逐格读回。",
      },
      { t: "h", text: "同一名 80 px 弓箭手：三种结果" },
      {
        t: "table",
        head: ["做法", "颜色数", "边缘 / 格子", "眼睛"],
        rows: [
          ["直接缩小", "1,419 色", "31% 的像素半透明，边缘发虚", "消失"],
          [
            "让 AI 直接画“像素风”",
            "75,873 色",
            "在它自己的格子上，38% 的格子含多种颜色",
            "模糊成一团",
          ],
          ["ASF v0.7", "48 色", "每格恰好一色，描边封闭", "白 + 两格绿色的整格眼睛"],
        ],
      },
      {
        t: "figure",
        src: "pixel/kael-picture.webp",
        ratio: "square",
        fit: "contain",
        alt: "银发剑士 Kael 的原始生成图，造型完整、明暗丰富，但含 88,410 种颜色。",
        caption:
          "起点：一张很好的 AI 插画。角色本身有 88,410 种颜色，直接缩到 33×55 会留下 1,033 色与 413 个柔边像素。",
      },
      {
        t: "figure",
        src: "pixel/kael-plain-resize.png",
        alt: "直接缩小到 33×55 的 Kael：眼睛糊成一团，边缘带半透明杂色。",
        fit: "contain",
        mat: "paper",
        caption:
          "直接缩小（nearest / bilinear）：33×55，1,033 色，413 个柔边像素；放大后轮廓发虚、五官不清。",
      },
      {
        t: "figure",
        src: "pixel/kael-master.png",
        alt: "ASF v0.7 读回的 Kael 母图：33×55、48 色、0 柔边像素，眼睛与腰带清晰。",
        fit: "contain",
        mat: "paper",
        caption:
          "ASF v0.7 读回：33×55、48 色、0 柔边像素、2.5 KB；每格一色，眼睛与腰带都由整格像素构成。",
      },
      { t: "h", text: "v0.7 的四步" },
      {
        t: "steps",
        items: [
          {
            title: "先批准一张设计母图",
            meta: "任意画风",
            text: "按平常流程得到角色母图：造型、明暗和配色都在。这张图不需要长得像素。",
          },
          {
            title: "把母图做成一把等高尺子",
            meta: "hibit 或 pixel 模式",
            text: "`pixel_look.py` 把母图缩到你计划的高度（例如 80 px），生成带像素感的尺子图，显示时放大 3×。尺子不调用任何生成。",
          },
          {
            title: "模型照尺子在网格上重画",
            meta: "ask-redraw / redraw",
            text: "把尺子与设计并排交给图像模型，让它在角色自己的格子上重新画清楚；眼睛被明确要求画成整格像素，太小的格子则要求整张脸用整格。",
          },
          {
            title: "逐格读回母图",
            meta: "每格一色",
            text: "`read` 把重画结果按网格读回：每格取一个平涂色、封闭描边，得到 1× 母图与 `master.json`。之后姿势、视角、动作都从这张母图长出来。",
          },
        ],
      },
      {
        t: "table",
        head: ["v0.6 → v0.7 同一设计、同一模型", "v0.6.0", "v0.7.0"],
        rows: [
          ["80 px 弓箭手的身高", "图片说了算：这次 100 px（复制了 13 行）", "按计划 80 px"],
          ["80 px 弓箭手的眼睛", "没有", "一格白 + 两格绿"],
          ["免费“像素图”网格找对的比例", "2 / 4（有一张读成一半大小）", "4 / 4"],
          ["守护者待机：与 sprite 不同的格子", "44%", "10%"],
          ["盘龙待机：两帧之间身体变化的格子", "12.9%", "4.6%"],
          ["攻击头部留白（60×57 角色）", "11 格，刀尖出画", "37 格"],
          ["挑出的攻击帧里刀被切掉", "3 / 6", "0 / 6"],
        ],
      },
      { t: "h", text: "pixel looks：跟着参考图走的 1× 小人" },
      {
        t: "p",
        text: "`pixel_look.py` 是为“我想做出像参考图那样的 1× sprite”准备的。它用 FFT 与梳状滤波器找出参考图自己的像素网格，再让同一个母图派生 cast、pose、view 等整套资产；`pixel_motion.py` 则把图生视频的每一帧读回这张 sprite 的网格与调色板。",
      },
      {
        t: "list",
        items: [
          "**战斗实测**：四名 1× 角色，身高从 33×55 到 87×86，共 14 套动作、168 张画；以 1× 渲染、2× 显示，背景是 384×216、40 色的生成画。",
          "**待机呼吸**：身体锁定在 sprite 自己的像素上，只有头发、飘带、天线、尾巴随视频摆动；待机至少循环 1 秒。",
          "**动作留白**：攻击动作会自动在头顶留出半个身高的空间，脚放低，避免刀或锤出画。",
          "**按尺寸规划**：先定每个角色在屏幕上的显示高度与占比，用 `lineup` 并排看尺子，再决定画多大。",
        ],
      },
      {
        t: "figure",
        video: "world/pixel-battle.mp4",
        src: "world/pixel-battle-poster.webp",
        alt: "四名 1× 真像素角色在石砌庭院里战斗：剑士、法师、骷髅骑士与冰龙，动作干净利落。",
        caption:
          "pixel looks 战斗演示：四名 1× 角色、14 套动作、168 张画，1× 渲染、2× 显示；背景是一张 384×216 生成画。",
      },
      { t: "h", text: "hibit：把平涂 AI 图变成像素画" },
      {
        t: "p",
        text: "v0.5 的 hibit 是更早、更轻的一条路线：适合平涂、色块清晰的 AI 插画。它用多数投票降采样、纸感切边与明暗映射，把图压到 480×270 附近的单一调色板，常用于背景板与静态道具。没有安装 pixelfx 时，特效走图像路线；装上 Node 18+ 与自行克隆的 [pixelfx](https://github.com/patch-gg/pixelfx) 后，可以生成更干净的像素特效。",
      },
      {
        t: "note",
        tone: "note",
        title: "三种路线怎么挑",
        text: "要真正的 1× 可动角色：选 v0.7 / pixel looks。只要静态像素背景或大色块插画：选 hibit 更省时间。只想要一张好看的像素风插画但不上网格：让模型直接画，但请接受颜色成千上万、格子不统一。",
      },
      {
        t: "note",
        tone: "warn",
        title: "像素不是万能遮羞布",
        text: "工具能保证每格一色、色数收敛、柔边为零，但无法判断眼睛是否对称、角色是否好看。请总是放大 4× 以上检查脸、手与武器轮廓，再把多个角色并排看比例与配色是否属于同一个世界。",
      },
    ],
  },
];
