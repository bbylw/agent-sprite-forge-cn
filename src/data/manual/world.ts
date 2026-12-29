import type { DocSeed } from "../types";

export const worldDocs: DocSeed[] = [
  {
    slug: "maps",
    title: "地图：从平面到可行走",
    latin: "MAPS",
    minutes: 8,
    lede: "先用不花钱的数据把路线走通，再花钱把画面画出来。generate2dmap 覆盖会动的俯视地图、有真深度的横版关卡，以及打上真实灯光的 HD-2D 舞台。",
    blocks: [
      {
        t: "p",
        text: "很多地图工具的起点是“画一张漂亮的大图”，结果角色走两步就卡在树后、路被道具挡住、出口根本到不了。ASF 的顺序相反：平面图与碰撞先跑通，地面、道具与光再一层层叠上去。",
      },
      { t: "h", text: "会动的俯视地图：五个动作" },
      {
        t: "figure",
        src: "world/map-plan.webp",
        alt: "用五种纯色画出的俯视地图平面：土路、草地、广场、崖壁与小溪。",
        caption:
          "① 平面图由 agent 画出，用五种纯色区分地形，不调用任何生成；路线与出口先在这里改到正确。",
      },
      {
        t: "steps",
        items: [
          {
            title: "plan：先画平面图",
            meta: "不花钱",
            text: "用纯色标出土路、广场、草地、崖壁、水流与建筑占位。路径、比例与出口在这一步改到满意；后面所有画面都从它对齐。",
          },
          {
            title: "things：把会长在地图上的东西单独画",
            meta: "锚点 + 占地",
            text: "树、房子、木桶、井、路灯各自成一张透明道具图；每件道具带脚底锚点与碰撞占地。单独画才能按角色前后关系做 Y 排序。",
          },
          {
            title: "ground：照平面画地面",
            meta: "纯地面",
            text: "地面底图只画地面材质，不画站立的物件与建筑正立面。这样地表可以独立修，道具也能自由挪位置。",
          },
          {
            title: "pack / build：读成像素并组装",
            meta: "map_bundle.v2",
            text: "`top_down.py` 把地面与道具按统一网格读回，计算碰撞、可达性、出口与传送门；再加风、水、灯光、草丛让路与昼夜效果。",
          },
          {
            title: "play / film：在浏览器里走",
            meta: "单文件 HTML",
            text: "`play` 在无窗口环境跑完整条路线做自检；`film` 录制演示循环。成品是一个可以直接拖进浏览器的 HTML 文件。",
          },
        ],
      },
      {
        t: "figure",
        src: "world/map-ground.webp",
        alt: "同一张平面图被画成地面：草地、土路、石板广场、崖壁与小溪。",
        caption: "② 照着平面画地面：草地、泥土路、石板广场、崖壁与小溪。",
      },
      {
        t: "figure",
        src: "world/map-things.webp",
        alt: "洋红底上排列的十八样独立道具：木桶、木箱、篮子、花盆、蜂箱、鸟屋、稻草人等。",
        caption:
          "③ 站着的、长着的东西一样一样画，各自带锚点与碰撞占地；背景色只为提取方便，不会进入成品。",
      },
      {
        t: "figure",
        src: "world/map-in-game.webp",
        alt: "小画师走过草地木桥，桥下溪水流淌，阳光穿过树叶落在土路上。",
        caption: "④ 在游戏里：小画师走过木桥，水在流，风推动草与布，人可以走到树后。",
      },
      { t: "h", text: "同一份地图能导出到哪里" },
      {
        t: "table",
        head: ["目标", "工具", "内容", "验证程度"],
        rows: [
          [
            "单文件网页",
            "`build_scene_preview.py` / `top_down.py build`",
            "可行走地图、碰撞、风、水、灯、昼夜",
            "路线检查 + 实机运行",
          ],
          ["Tiled 1.10", "`export_tiled.py`", "图块、物件层、碰撞数据", "曾重新渲染核对"],
          ["Godot 4.3+", "`export_godot.py`", "图块与场景数据", "结构 / 解析级验证"],
          ["LDtk 1.5.3", "`export_ldtk.py`", "关卡层与实体", "结构 / 解析级验证"],
          ["`map_bundle.v2`", "`map_bundle.py` + `map_nav.py`", "碰撞、可达性、传送门", "数据校验"],
        ],
      },
      {
        t: "note",
        tone: "warn",
        title: "导出的边界",
        text: "Tiled、Godot 与 LDtk 拿到的是地面、道具、碰撞与出口等数据，**没有**网页里的风、水、灯光与昼夜。俯视地图这条路线不需要 Blender。",
      },
      { t: "h", text: "有真深度的横版关卡" },
      {
        t: "p",
        text: "传统横版关卡是几张平面背景互相滑动。`side_view.py` 让场景的每一张画同时带一张**深度图**与一张**光图**：按深度把画切成真正的像素层，再用 Blender 把整条街的光算一次。于是阳台、屋檐、灯笼会真正凸出来、投下影子，光也会落在走过的人身上。",
      },
      {
        t: "figure",
        src: "world/front-painting.webp",
        ratio: "frame",
        alt: "灯笼店的正面画，光线均匀，画在洋红底上。",
        caption:
          "第一步：同一个模型画三张完全对得上的图——均匀光的正面、灰度深度图、只留发光处的光图。",
      },
      {
        t: "steps",
        items: [
          {
            title: "ask / cut",
            meta: "正面 + 深度 + 光",
            text: "先生成正面画、深度图与光图；`cut` 按深度把画面拆成真正有前后次序的像素层，并去背。",
          },
          {
            title: "bake",
            meta: "Blender 4.2+",
            text: "`bake` 调用 Blender 把整条街的灯光与阴影烘进层里；雨夜的窗光、湿木板反光都在这里算出来。",
          },
          {
            title: "pack / build / play",
            meta: "单文件 HTML",
            text: "打包图层与行走数据，生成可横版移动、跳跃、战斗的页面；`play` 自动跑路线与跳跃段自检。",
          },
          {
            title: "film",
            text: "录制可发布的实机片段，画面与可玩页面同源。",
          },
        ],
      },
      {
        t: "figure",
        src: "world/front-in-game.webp",
        ratio: "frame",
        alt: "游戏里夜晚的灯笼店：灯笼发光，照在湿木板上，雨丝落下。",
        caption: "第二步：在游戏里，灯笼在昏暗的店面前发光、照亮湿木板；前景、中景与光分层运动。",
      },
      { t: "h", text: "HD-2D 战斗舞台" },
      {
        t: "p",
        text: "`hd2d_stage.py` 把同样的深度与光思路用于正面战斗：`render` 在 Blender 里搭建并检查舞台有没有破洞，`check` 检查舞台比例，`film` 录制实机；`hd2d_page.py` 则把同一座舞台做成能玩的 Boss 战（`layers`、`figures`、`sounds`、`build`、`play`、`film`）。Boss 的手臂或武器可以被砍断，并由 `breakable_parts.py` 预先算出每一种组合，断掉之后换一套打法。",
      },
      {
        t: "code",
        lang: "shell",
        title: "俯视地图的常用命令",
        code: `python "<generate2dmap>/scripts/top_down.py" plan  --out island-plan
python "<generate2dmap>/scripts/top_down.py" things --out island-things
python "<generate2dmap>/scripts/top_down.py" ground --out island-ground
python "<generate2dmap>/scripts/top_down.py" pack  --out island-pack
python "<generate2dmap>/scripts/top_down.py" build --out island-playable
python "<generate2dmap>/scripts/top_down.py" play  --out island-playable
python "<generate2dmap>/scripts/top_down.py" film  --out island-film

python "<generate2dmap>/scripts/map_bundle.py" validate island-pack/map_bundle.json
python "<generate2dmap>/scripts/map_nav.py" check island-pack/map_bundle.json`,
      },
      { t: "h", text: "三条路线的依赖差别" },
      {
        t: "table",
        head: ["路线", "需要", "输出"],
        rows: [
          [
            "俯视地图（可行走）",
            "生图路径 + Chrome / Edge；不需要 Blender",
            "`map_bundle.v2`、碰撞与导航、单文件 HTML、引擎导出",
          ],
          [
            "真深度横版",
            "生图路径 + Blender 4.2+ + Chrome / Edge",
            "分层带光雨景、可玩 HTML、实机视频",
          ],
          [
            "HD-2D 战斗",
            "生图路径 + 视频路径（动作）+ Blender 4.2+ + Chrome / Edge",
            "带深度与光的舞台、可玩 Boss 战、实机视频",
          ],
        ],
      },
      {
        t: "note",
        tone: "good",
        title: "先看数据，再看画面",
        text: "`map_nav` 会把不可达的格子、被道具堵死的出口与错误 portal 直接列出来。先让数据检查全绿，再开始批量生图，能省下最多时间。",
      },
      {
        t: "p",
        text: "想直接看三条完整成品长什么样、各自花了多少时间与图片，读 [可玩的游戏](/docs/playable-games)。",
      },
    ],
  },
  {
    slug: "playable-games",
    title: "可玩的游戏：一个 HTML 装下世界",
    latin: "PLAYABLE GAMES",
    minutes: 10,
    lede: "v1.0 起，agent 交付的不再只是零件：HD-2D Boss 战、有真深度的横版关卡、会动的俯视地图，成品都是 14–21 MB 的单文件 HTML。",
    blocks: [
      {
        t: "p",
        text: "三个成品来自同一套方法，但方向不同：**抬头打 Boss**、**横向穿过一条街**、**俯视走进一座岛**。它们不是模板——ASF 没有自己的固定画风，你游戏里的一块地方会先用三四种很不一样的画法各画一张，你选定之后，后面每一张图都跟着那个“画法”走。",
      },
      {
        t: "figure",
        video: "stage/giant.mp4",
        src: "stage/giant-poster.webp",
        alt: "HD-2D 石灯笼巨人 Boss 战：狐火击中巨人的手臂，手臂连同石柱断落，巨人改用蓝色火焰并改变招式。",
        caption:
          "石灯笼巨人：正面画 + 深度图 + 光图，经 Blender 算光；Boss 的手或脚可被打断，随后切换另一套打法。",
      },
      { t: "h", text: "三种可玩形态" },
      {
        t: "table",
        head: ["形态", "代表作", "核心能力", "依赖"],
        rows: [
          [
            "HD-2D Boss 战",
            "石灯笼巨人",
            "真实舞台、深度与灯光；可破坏部件改变战局；可录制成视频",
            "Blender 4.2+、生图、视频",
          ],
          [
            "真深度横版",
            "雨夜港口",
            "阳台、屋檐、灯笼真实凸出并投影；雨、风、灯光分层",
            "Blender 4.2+、生图、视频",
          ],
          [
            "会动的俯视地图",
            "小画师的一天",
            "草树布水随风动、草丛让路、夜间灯光、Y 排序遮挡",
            "只需浏览器、生图、视频",
          ],
        ],
      },
      {
        t: "figure",
        video: "stage/street.mp4",
        src: "stage/street-poster.webp",
        alt: "穿黄色雨衣的少年信差在雨夜港口奔跑，用雨伞对付青蛙和灯笼鬼；前景中景光线分层。",
        caption:
          "雨夜港口：不是几张平面图叠着滑，而是按深度切开、用 Blender 烘出灯光；湿木板与灯笼的光会落在角色身上。",
      },
      {
        t: "figure",
        video: "stage/painter-day.mp4",
        src: "stage/painter-day-poster.webp",
        alt: "戴草帽背画笔的小画师走过瀑布木桥，在草原小路上奔跑，钻进会向两旁让开的长草。",
        caption:
          "小画师的一天：俯视地图跨越昼夜与草地，物件可遮挡、角色可穿行；整组世界 4 小时 20 分做完。",
      },
      { t: "h", text: "第一个问题：你的世界长什么样" },
      {
        t: "p",
        text: "指南里没有可照抄的调色板和固定句子，只有需要你回答的问题；工具起点是普通白天与白光。所以 agent 的第一件事，是挑你世界里的一个小地方，用三四种差别很大的画法各画一张：广告颜料、三色木刻版画、上色木头玩具、毛线刺绣……你挑中一种，再把它定成整张地图的语言。",
      },
      {
        t: "figure",
        src: "world/manner-linocut.webp",
        ratio: "frame",
        alt: "雪中港口用三色木刻版画表现：黑色接缝、刻痕、留白当雪、一件橙色外套。",
        caption:
          "同一座雪中码头的一种画法：三色木刻版画。另外三种画法分别是广告颜料、木头玩具与毛线刺绣。",
      },
      {
        t: "list",
        items: [
          "同一个简短需求交给三个全新 agent：“正午的沙漠市集”“雪中的港口”“海底的城市”，分别得到 22 / 26 / 22 张图，35–37 分钟，三张画面完全不像同一款游戏。",
          "同一句话给三次，第一轮三个村子里有两个撞脸；把没说的部分改成抽签决定后，再做三次，三个完全不像。",
          "“做一座可以在浏览器里走的小岛”给三个全新 agent：海鸟的岛、整座盖瓦的岛、拆船铁板搭的墓园岛——每个都是先出四张画法供选。",
        ],
      },
      { t: "h", text: "做出来一个可以玩的场景，要花多少" },
      {
        t: "stats",
        items: [
          ["约 2 小时", "港口街景 + Boss：136 张图、19 段视频"],
          ["4 小时 20 分", "小画师：四张地图 + 4 分半故事，112 张图、15 段视频"],
          ["不到 3 小时", "沙漠图书馆第二场 Boss 战"],
          ["29 分钟", "新 agent 只看指南做出第三条街（12 张图，无 Boss）"],
        ],
      },
      {
        t: "p",
        text: "以上全部没有 API 费用，用的是 Codex 与 Grok 的订阅。小画师的地图和故事、Boss 的招式、对话与音效是各游戏自己的脚本；**ASF 提供的是场景、光、动态与让画面动起来的那套工具**，敌人和剧情仍需要单独设计。",
      },
      { t: "h", text: "攻击动作不再破图" },
      {
        t: "p",
        text: "视频模型生成攻击时常见糊脸、衣服烂成色块、多出弧线。`pixel_motion.py` 会自己标出破掉的帧，只让模型重画那几张，其余保持视频原本；重画后的帧再按 sprite 自己的网格读回。实测 12 张里有 4 张破掉，现在是 12 张全部完整。目前这套机制只在**攻击动作**上验证过，走路与待机尚未。",
      },
      { t: "h", text: "从哪里开始" },
      {
        t: "code",
        lang: "text",
        title: "会动的俯视地图",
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
      { t: "h", text: "它的边界，要先说清楚" },
      {
        t: "list",
        items: [
          "**是网页，不是 Godot / Unity 工程**：图可以搬进引擎，俯视地图能以 `map_bundle` 数据搬过去；光影与风暂时搬不走。",
          "**验证环境很窄**：完整流程只在一台 Windows 11、RTX 4090 的 Chrome 与 Edge 上跑过；Linux、macOS、Safari、Firefox 与真机手机尚未完整验证。",
          "**引擎导出多为解析级验证**：Tiled 曾重新渲染核对；Godot 4.3+ 与 LDtk 1.5.3 目前只验证到结构与解析；导出的网页也不是引擎项目。",
          "**手、脸、武器仍需肉眼检查**：QA 能测滑步、色数与尺寸，测不出“好不好看”。",
          "**额度与时间会波动**：4 小时做完的村子，不代表每个项目都能同样快；先把地图平面与镜头切好，再开始花钱画图，是最省时间的做法。",
        ],
      },
      {
        t: "note",
        tone: "note",
        title: "想先做一个小场景？",
        text: "不要一上来就做整款游戏。先用 `generate2dmap` 做一间房、一条街或一座小岛：把平面、碰撞、镜头高度和昼夜定好，确认角色站在场景里比例舒服，再加第二块区域和敌人。",
      },
    ],
  },
];
