export type MediaAsset = {
  kind: "video" | "image";
  src: string;
  poster?: string;
};

export type StageDemo = {
  id: string;
  no: string;
  name: string;
  latin: string;
  tag: string;
  caption: string;
  media: MediaAsset;
  sizes: string;
  palette: string[];
  specs: [string, string][];
};

export const stageDemos: StageDemo[] = [
  {
    id: "cast",
    no: "01",
    name: "四角色待机",
    latin: "CAST · IDLE",
    tag: "真像素 1×",
    caption: "v0.7 真像素：四个角色，用同一套像素语言呼吸。",
    media: { kind: "image", src: "stage/cast-4heroes.webp" },
    sizes: "800 × 450",
    palette: [
      "#313352",
      "#554c7c",
      "#885f79",
      "#b66e60",
      "#855263",
      "#655387",
      "#cea88e",
      "#1a1b29",
    ],
    specs: [
      ["角色", "4 个"],
      ["单角色高", "约 80 px"],
      ["调色板", "48 色"],
      ["完成", "1× 真像素"],
    ],
  },
  {
    id: "fox",
    no: "02",
    name: "狐女跳劈",
    latin: "PAINTED MOTION",
    tag: "文字画动作",
    caption: "v1.1：用文字设计的跳劈，前冲 67 像素，双脚落在同一基线。",
    media: { kind: "video", src: "stage/fox.mp4", poster: "stage/fox-poster.webp" },
    sizes: "720 × 404",
    palette: [
      "#011727",
      "#13547e",
      "#4083a5",
      "#b2c8d5",
      "#1d608a",
      "#2f678c",
      "#553645",
      "#022b4a",
    ],
    specs: [
      ["图解", "13 张"],
      ["成品", "7 张"],
      ["尺寸", "88 × 94"],
      ["时长", "1.1 s"],
    ],
  },
  {
    id: "giant",
    no: "03",
    name: "石灯笼巨人",
    latin: "HD-2D BOSS",
    tag: "浏览器可玩",
    caption: "v1.0：正面图 + 深度图 + 光图，经 Blender 算光后装进一个 HTML。",
    media: { kind: "video", src: "stage/giant.mp4", poster: "stage/giant-poster.webp" },
    sizes: "720 × 404",
    palette: [
      "#1c0d16",
      "#7b5d57",
      "#f9e2a8",
      "#6e3a3a",
      "#888180",
      "#435c72",
      "#abb5a7",
      "#352d36",
    ],
    specs: [
      ["形态", "单 HTML"],
      ["体积", "14–21 MB"],
      ["路线", "HD-2D"],
      ["语言", "浏览器直开"],
    ],
  },
  {
    id: "street",
    no: "04",
    name: "雨夜港口",
    latin: "TRUE DEPTH",
    tag: "真深度横版",
    caption: "v1.0：图生图正面 → 深度 → 光 → 可玩的雨夜码头。",
    media: { kind: "video", src: "stage/street.mp4", poster: "stage/street-poster.webp" },
    sizes: "720 × 404",
    palette: [
      "#292934",
      "#432b32",
      "#dac48f",
      "#6f5d5d",
      "#94826e",
      "#6c4440",
      "#4b3f43",
      "#192737",
    ],
    specs: [
      ["形态", "横版关卡"],
      ["路线", "真深度"],
      ["画面", "雨夜港口"],
      ["语言", "浏览器直开"],
    ],
  },
];

export const specimensIntro = {
  latin: "SPECIMEN INDEX",
  title: "五种产物，一条流水线",
  lede: "从一枚 1× 像素小人，到一整套动作、会旋转的物件、八个方向的行走，再到能走进去的地图。每一件都是真实运行、真实导出的结果。",
};

export type Specimen = {
  id: string;
  no: string;
  name: string;
  latin: string;
  short: string;
  description: string;
  media: MediaAsset;
  special?: "pixel-master";
  stats: [string, string][];
  formats: string[];
};

export const specimens: Specimen[] = [
  {
    id: "master",
    no: "01",
    name: "1× 角色母图",
    latin: "MASTER STILL",
    short: "一枚经得起放大看的真像素。",
    description:
      "从图像模型的一张画，读回 33×55 的真像素：48 色，alpha 只有 0 或 255，没有半透明柔边，只有 2.5 KB，眼睛是完整的格子。",
    media: { kind: "image", src: "pixel/kael-master.png" },
    special: "pixel-master",
    stats: [
      ["尺寸", "33 × 55"],
      ["颜色", "48 色"],
      ["柔边像素", "0"],
      ["PNG", "2.5 KB"],
    ],
    formats: ["1× PNG", "48 色", "Alpha 0 / 255"],
  },
  {
    id: "set",
    no: "02",
    name: "整套动作",
    latin: "SPRITE SET",
    short: "一张母图，长出所有动作。",
    description:
      "批准一张母图，其余动作一次生成：待机、走、跑、攻击、跳跃、受击。逐帧对关键、按测量挑选循环、修到游戏速度、锁住母图配色，再打包给 Godot、Aseprite 与网页。",
    media: { kind: "image", src: "pipeline/aria-set.webp" },
    stats: [
      ["动作", "6 套"],
      ["循环", "实测挑选"],
      ["速度", "游戏节奏"],
      ["导出", "Godot · Aseprite"],
    ],
    formats: ["PNG / WebP", "Godot SpriteFrames", "Aseprite JSON", "clips.json"],
  },
  {
    id: "things",
    no: "03",
    name: "会转的物体",
    latin: "SOLID FORMS",
    short: "推车、水井、茶壶：真的会转，也会散架。",
    description:
      "把推车、水井拆成有八面轮廓的实体，再把画出来的几面拼成会旋转、会受光、会散架的物件。轮廓保留在 .95 到 1.0 之间，Chrome 里跑到 61 fps。",
    media: { kind: "video", src: "stage/things.mp4", poster: "stage/things-poster.webp" },
    stats: [
      ["样片实体", "22 + 8"],
      ["轮廓保留", ".95 – 1.0"],
      ["视角", "八面体"],
      ["帧率", "61 fps"],
    ],
    formats: ["WebM Alpha", "PNG 序列", "Sprite sheet"],
  },
  {
    id: "ways",
    no: "04",
    name: "八个方向",
    latin: "EIGHT WAYS",
    short: "小铁匠会朝八个方向走。",
    description:
      "小铁匠按设计稿里的比例建造：大脑袋、56 行高，站立与行走覆盖八个方向。轮子、脚和影子按整格落地，再经 Godot 4.5.1 无窗口读入校验。",
    media: { kind: "video", src: "stage/ways.mp4", poster: "stage/ways-poster.webp" },
    stats: [
      ["方向", "8 向"],
      ["设计稿", "7 张"],
      ["角色高", "56 行"],
      ["校验", "Godot 4.5.1"],
    ],
    formats: ["PNG 序列", "Sprite sheet", "Godot 4"],
  },
  {
    id: "maps",
    no: "05",
    name: "会呼吸的地图",
    latin: "LIVING MAP",
    short: "地面、道具、碰撞与遮挡，全是数据。",
    description:
      "地面底图、穿着参考、道具包与锚点摆放分开生成；草、风、水、灯与树后的遮挡都由数据驱动，再导出到 Tiled、Godot 4 或 LDtk，甚至直接变成一个可行走的 HTML。",
    media: { kind: "image", src: "world/shrine-layered.webp" },
    stats: [
      ["底图", "地面层"],
      ["碰撞", "数据驱动"],
      ["遮挡", "Y 排序"],
      ["导出", "Tiled · Godot · LDtk"],
    ],
    formats: ["Tiled JSON", "Godot 4", "LDtk", "可行走 HTML"],
  },
];

export type RecipeStep = {
  title: string;
  body: string;
  media: MediaAsset;
  meta: string;
};

export type Recipe = {
  id: string;
  no: string;
  label: string;
  latin: string;
  headline: string;
  steps: RecipeStep[];
  metrics: [string, string][];
};

export const recipes: Recipe[] = [
  {
    id: "motion",
    no: "A",
    label: "文字 → 动作",
    latin: "TEXT → MOTION",
    headline: "13 张图解，留下 7 张完成稿。",
    steps: [
      {
        title: "把动作拆成关键姿势",
        body: "文字先变成 6 个关键姿势：重心在哪、哪只手先动、前冲多少格。模型只负责画，节奏交给工具。",
        media: { kind: "image", src: "pipeline/fox-poses.webp" },
        meta: "6 个关键姿势",
      },
      {
        title: "把整段动作排成像素表",
        body: "13 张图解排成一张可切分的 sprite sheet，每一帧对齐基线、读回格子、消掉多余颜色；只留下真正对得上节奏的 7 张完成稿。",
        media: { kind: "image", src: "pipeline/move-4.webp" },
        meta: "13 张图解 → 7 张完成稿",
      },
      {
        title: "补齐中间帧，进游戏",
        body: "7 张完成稿补齐中间帧并定好时长，得到 88×94 像素、1.1 秒、前冲 67 像素的一套完整跳劈。",
        media: { kind: "video", src: "stage/fox.mp4", poster: "stage/fox-poster.webp" },
        meta: "88×94 · 1.1 s",
      },
    ],
    metrics: [
      ["图解", "13 张"],
      ["成品", "7 张"],
      ["尺寸", "88 × 94"],
      ["时长", "1.1 秒"],
    ],
  },
  {
    id: "pixel",
    no: "B",
    label: "AI 图 → 真像素",
    latin: "AI ART → TRUE PIXEL",
    headline: "88,410 色的画，收敛成 48 色的母图。",
    steps: [
      {
        title: "先得到一张好画",
        body: "图像模型画的银发剑士：造型、明暗、配色都在，看起来已经很像像素画。角色本身有 88,410 种颜色。",
        media: { kind: "image", src: "pixel/kael-picture.webp" },
        meta: "原图 1254 × 1254",
      },
      {
        title: "直接缩小会毁掉像素",
        body: "缩到 33×55 后，眼睛糊成一团，边缘出现 413 个半透明像素，颜色仍有 1,033 种。",
        media: { kind: "image", src: "pixel/kael-plain-resize.png" },
        meta: "1,033 色 · 413 柔边",
      },
      {
        title: "找到它自己的格子，逐格重排",
        body: "pixel_look.py master 读出图里真实的网格，每格取一个平涂色，收敛到 48 色并封闭描边。",
        media: { kind: "image", src: "pixel/kael-master.png" },
        meta: "33×55 · 48 色 · 2.5 KB",
      },
      {
        title: "以 1× 像素进入战斗",
        body: "四个 1× 角色、14 套动作、168 张画，以 1× 渲染、2× 显示；背景是一张 40 色的生成画。",
        media: {
          kind: "video",
          src: "world/pixel-battle.mp4",
          poster: "world/pixel-battle-poster.webp",
        },
        meta: "168 张画",
      },
    ],
    metrics: [
      ["颜色", "1,033 → 48"],
      ["柔边像素", "413 → 0"],
      ["母图", "33 × 55"],
      ["单文件", "2.5 KB"],
    ],
  },
  {
    id: "world",
    no: "C",
    label: "一张画 → 游戏",
    latin: "PAINTING → WORLD",
    headline: "地面、道具、碰撞、出口，全部来自数据。",
    steps: [
      {
        title: "先定世界的轮廓",
        body: "地标、路径、出口与障碍先定下来，再决定每一层该怎么画。石神社、雨夜港口、草原孤岛，都是同一套流程的不同答案。",
        media: { kind: "image", src: "world/shrine-layered.webp" },
        meta: "地标 · 路径 · 出口",
      },
      {
        title: "地面、参考、道具分开生成",
        body: "地面底图只画地，穿着参考补齐建筑与氛围，道具各自带锚点；改一棵树，不用重画整张图。",
        media: { kind: "image", src: "world/canal-layered.webp" },
        meta: "底图 / 参考 / 道具包",
      },
      {
        title: "按脚底锚点摆进世界",
        body: "每个道具按地面线做 Y 排序，角色能走到树后、能被墙拦住；碰撞、可达性与出口都从 map_bundle.v2 计算。",
        media: { kind: "image", src: "world/meadow-godot.webp" },
        meta: "Y 排序 · 锚点摆放",
      },
      {
        title: "打包成可以直接玩的 HTML",
        body: "导出 Tiled、Godot 4、LDtk，也能直接得到一个单文件可行走预览；小画师的世界在浏览器里真的能走。",
        media: {
          kind: "video",
          src: "stage/painter-day.mp4",
          poster: "stage/painter-day-poster.webp",
        },
        meta: "单文件 · 可走",
      },
    ],
    metrics: [
      ["可玩形态", "1 个 HTML"],
      ["引擎导出", "Tiled · Godot · LDtk"],
      ["遮挡", "Y 排序"],
      ["碰撞", "数据驱动"],
    ],
  },
];

export type PixelContender = {
  id: string;
  name: string;
  latin: string;
  image: string;
  verdict: string;
  colors: number;
  colorLabel: string;
  stats: [string, string][];
};

export const pixelContenders: PixelContender[] = [
  {
    id: "shrink",
    name: "直接缩小",
    latin: "PLAIN RESIZE",
    image: "pixel/three-shrink.png",
    verdict: "1,419 种颜色，31% 的边缘像素半透明，眼睛直接消失。",
    colors: 1419,
    colorLabel: "1,419 色",
    stats: [
      ["颜色", "1,419"],
      ["半透明边缘", "31%"],
      ["眼睛", "消失"],
    ],
  },
  {
    id: "ai",
    name: "AI 画像素",
    latin: "AI ASKED FOR PIXELS",
    image: "pixel/three-ai.png",
    verdict: "75,873 种颜色，38% 的格子里挤着不止一种颜色。",
    colors: 75873,
    colorLabel: "75,873 色",
    stats: [
      ["颜色", "75,873"],
      ["多色格", "38%"],
      ["网格", "大小不一"],
    ],
  },
  {
    id: "asf",
    name: "ASF v0.7",
    latin: "GRID REDRAW",
    image: "pixel/three-asf.png",
    verdict: "48 种颜色，每格一种颜色，眼睛由完整的格子组成。",
    colors: 48,
    colorLabel: "48 色",
    stats: [
      ["颜色", "48"],
      ["每格颜色", "1 种"],
      ["眼睛", "整格清晰"],
    ],
  },
];

export const v04Proof: [string, string, string][] = [
  ["每帧颜色", "594–709", "16–19"],
  ["孤立像素", "732", "75"],
  ["漏 key 像素", "7,780", "0"],
  ["145 帧处理", "271 s", "44 s"],
];

export const playableFeatures: {
  id: string;
  tag: string;
  title: string;
  body: string;
  meta: string;
  media: MediaAsset;
  accent?: boolean;
}[] = [
  {
    id: "giant",
    tag: "HD-2D BOSS 战",
    title: "石灯笼巨人",
    body: "正面图 + 深度图 + 光图，经 Blender 算光；一个 14–21 MB 的单文件 HTML，在浏览器里真的能打。",
    meta: "港口街景 + Boss：约 2 小时 · 136 张图 · 19 段视频",
    media: { kind: "video", src: "stage/giant.mp4", poster: "stage/giant-poster.webp" },
    accent: true,
  },
  {
    id: "street",
    tag: "真深度横版",
    title: "雨夜港口",
    body: "信差穿过码头的雨夜：前景、中景、灯光分层运动，靠的是真正的深度与光图。",
    meta: "图生图正面 → 深度 → 光 → 游戏",
    media: { kind: "video", src: "stage/street.mp4", poster: "stage/street-poster.webp" },
  },
  {
    id: "battle",
    tag: "真像素战斗",
    title: "一整场 1× 战斗",
    body: "四个 1× 角色、14 套动作、168 张画，以 1× 渲染、2× 显示；白闪与淡出是演示本身的。",
    meta: "pixel looks · 四个角色 / 十四套动作",
    media: {
      kind: "video",
      src: "world/pixel-battle.mp4",
      poster: "world/pixel-battle-poster.webp",
    },
  },
  {
    id: "painter",
    tag: "会动的俯视图",
    title: "小画师的一天",
    body: "俯视地图跨越昼夜与草地，物件可遮挡、角色可穿行；整组世界 4 小时 20 分做完。",
    meta: "4 小时 20 分 · 112 张图 · 15 段视频",
    media: { kind: "video", src: "stage/painter-day.mp4", poster: "stage/painter-day-poster.webp" },
    accent: true,
  },
];

export const styleSwitcher = [
  {
    id: "poster",
    label: "海报风",
    latin: "POSTER",
    image: "world/manner-poster.webp",
    note: "色块干净，像一张旧旅行海报。",
  },
  {
    id: "linocut",
    label: "版画风",
    latin: "LINOCUT",
    image: "world/manner-linocut.webp",
    note: "刀刻线条与套色，边缘有手作的呼吸。",
  },
  {
    id: "toy",
    label: "玩具风",
    latin: "TOY",
    image: "world/manner-toy.webp",
    note: "圆润塑料感，像一套会发条的小玩具。",
  },
  {
    id: "wool",
    label: "羊毛风",
    latin: "WOOL",
    image: "world/manner-wool.webp",
    note: "针脚与绒感，把雪地画成温暖的织物。",
  },
];

export type AiRoute = {
  id: string;
  host: string;
  badge: string;
  headline: string;
  detail: string;
  stats: [string, string][];
  quadrant?: "tl" | "tr" | "bl" | "br";
  roles: {
    director: string;
    painter: string;
    video: string;
  };
  recommended?: boolean;
};

export const aiRoutes: AiRoute[] = [
  {
    id: "codex",
    host: "Codex",
    badge: "CX",
    headline: "6 张图 · 13 分钟",
    detail: "只用图片路线完成飞踢与跑步。速度最快，适合手上只有 Codex 订阅、动作也不太复杂的时候。",
    stats: [
      ["产出", "6 张图"],
      ["耗时", "13 分钟"],
      ["路线", "图片"],
    ],
    quadrant: "tl",
    roles: {
      director: "Codex",
      painter: "Codex",
      video: "未启用",
    },
  },
  {
    id: "grok",
    host: "Grok",
    badge: "GR",
    headline: "3 段视频 · 22 分钟",
    detail:
      "仅靠 Grok 也能交出整套动作：3 段图生视频里有 1 段没被采用。v1.1.1 起，一个 Grok 就够跑完整个流程。",
    stats: [
      ["产出", "3 段视频"],
      ["耗时", "22 分钟"],
      ["采用", "2 段"],
    ],
    quadrant: "tr",
    roles: {
      director: "Grok",
      painter: "未启用",
      video: "Grok",
    },
  },
  {
    id: "claude-codex",
    host: "Claude Code + Codex",
    badge: "CC + CX",
    headline: "12 张图 · 101 分钟",
    detail:
      "Claude Code 负责拆解与重画，Codex 负责出图。12 张里有 1 张被弃用，质量稳，但流程偏长。",
    stats: [
      ["产出", "12 张图"],
      ["耗时", "101 分钟"],
      ["弃用", "1 张"],
    ],
    quadrant: "bl",
    roles: {
      director: "Claude Code",
      painter: "Codex",
      video: "未启用",
    },
  },
  {
    id: "trio",
    host: "Claude Code + Codex + Grok",
    badge: "CC + CX + GR",
    headline: "13 图 + 2 视频 · 65 分钟",
    detail:
      "Claude Code 做判断与修帧，Codex 画关键画，Grok 补动作视频。质量、速度与可控性最均衡，官方最推荐。",
    stats: [
      ["产出", "13 图 + 2 视频"],
      ["耗时", "65 分钟"],
      ["结论", "最推荐"],
    ],
    quadrant: "br",
    roles: {
      director: "Claude Code",
      painter: "Codex",
      video: "Grok",
    },
    recommended: true,
  },
  {
    id: "antigravity",
    host: "Antigravity",
    badge: "AG",
    headline: "2 张图 · 23 分钟",
    detail: "图片质量不错，但跑完两张后图片额度用完；适合作为补充路线，不建议单独扛整套动作。",
    stats: [
      ["产出", "2 张图"],
      ["耗时", "23 分钟"],
      ["限制", "额度用完"],
    ],
    roles: {
      director: "Antigravity",
      painter: "Antigravity",
      video: "未启用",
    },
  },
];

export type InstallTab = {
  id: string;
  label: string;
  latin: string;
  note: string;
  commands: { label: string; code: string }[];
  tip: string;
};

export const installTabs: InstallTab[] = [
  {
    id: "claude",
    label: "Claude Code",
    latin: "PLUGIN",
    note: "作为 Claude Code 插件安装，一条命令拉起市场，一条命令装进本地。",
    commands: [
      {
        label: "添加技能源",
        code: "claude plugin marketplace add 0x0funky/agent-sprite-forge --sparse .claude-plugin skills",
      },
      { label: "安装技能包", code: "claude plugin install agent-sprite-forge@agent-sprite-forge" },
      {
        label: "安装 Python 依赖",
        code: 'python -m pip install "numpy>=1.26" "Pillow>=10.1" "scipy>=1.11"',
      },
    ],
    tip: "装完后在 Claude Code 里直接说：Use $generate2dsprite to make a master still of …",
  },
  {
    id: "codex",
    label: "Codex",
    latin: "--host codex",
    note: "克隆项目、装依赖，再把技能安装到 Codex 的 skills 目录。",
    commands: [
      {
        label: "获取项目",
        code: "git clone https://github.com/0x0funky/agent-sprite-forge.git\ncd agent-sprite-forge",
      },
      { label: "安装依赖", code: "python -m pip install -r requirements.txt" },
      { label: "写入技能", code: "python tools/install_skills.py --apply --host codex" },
    ],
    tip: "也可以直接用本机已登录的 Codex CLI 订阅额度，不需要额外配置 API key。",
  },
  {
    id: "grok",
    label: "Grok",
    latin: "--host grok",
    note: "和 Codex 相同的仓库安装方式，宿主参数换成 grok。",
    commands: [
      {
        label: "获取项目",
        code: "git clone https://github.com/0x0funky/agent-sprite-forge.git\ncd agent-sprite-forge",
      },
      { label: "安装依赖", code: "python -m pip install -r requirements.txt" },
      { label: "写入技能", code: "python tools/install_skills.py --apply --host grok" },
    ],
    tip: "v1.1.1 起，只用 Grok 的图像与视频路线也能走完整套动作流程。",
  },
  {
    id: "antigravity",
    label: "Antigravity",
    latin: "--host agents",
    note: "面向通用 agents 目录安装，供 Antigravity 读取。",
    commands: [
      {
        label: "获取项目",
        code: "git clone https://github.com/0x0funky/agent-sprite-forge.git\ncd agent-sprite-forge",
      },
      { label: "安装依赖", code: "python -m pip install -r requirements.txt" },
      { label: "写入技能", code: "python tools/install_skills.py --apply --host agents" },
    ],
    tip: "Antigravity 的图片额度有限，复杂动作建议搭配 Codex 或 Grok 一起跑。",
  },
];

export const heroInstall = {
  label: "CLAUDE CODE · 安装技能包",
  code: "claude plugin marketplace add 0x0funky/agent-sprite-forge --sparse .claude-plugin skills",
};
