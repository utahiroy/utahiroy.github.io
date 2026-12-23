/**
 * トップページの文面（英語と日本語）。
 * 事実の正本はLinkedIn（2026-12-22に照合）。日本語の「|」は改行してよい位置で、画面には出ない。
 */

const claude = [
  "Claude Code in action",
  "Introduction to evals",
  "Introduction to Claude Tag",
  "Tool use with the Messages API",
  "Introduction to Model Context Protocol",
  "Model Context Protocol: Advanced topics",
  "Claude Platform 101",
  "Building effective human-agent teams (beta)",
  "Introduction to Claude Cowork",
  "Claude 101",
  "Claude Code 101",
  "AI capabilities and limitations",
  "AI Fluency: Framework & Foundations",
];
const ifrs = [
  "Introduction to IFRS Sustainability Disclosure Standards",
  "Introduction to IFRS S1 General Requirements",
  "Introduction to IFRS S2 Climate-related Disclosures",
  "Integrated Sustainability Disclosures and Organisational Considerations",
];
export const credentials = { claude, ifrs };

const en = {
  statement: "Working |on |climate, /curious |about |everything.",
  tripsLabel: "Travel",
  tripsTitle: "Places |I took |the camera.",
  tripsPlaces: "Places: ",
  tripsLink: "See all the photographs",
  lakesLabel: "Lakes",
  lakesTitle: "I am |drawn |to lakes.",
  lakesText: "They are still in a way the sea is not, and mountains, towns, and water all fit into one view. One day I want to live in a house near the water with my family.",
  lakesPrev: "Previous", lakesNext: "Next",
  hobbyLabel: "Hobby",
  hobbyTitle: "Things |I enjoy.",
  hobbyLink: "More about these",
  thoughtLabel: "Thought",
  thoughtTitle: "What |I think.",
  thoughtLink: "Read all of them",
  workLabel: "Work",
  workTitle: "By day, |I work |on sustainability.",
  workText: "I am a consultant at ASUENE, a climate company in Tokyo, where I help companies with ESG ratings.",
  workLink: "Work", profileLink: "Profile",
  stackTitle: "Four layers of sustainability data stacked into one model: companies, emissions, disclosures, and suppliers",
  stack: ["Companies", "Emissions", "Disclosures", "Suppliers"],
  stackNote: "Companies, emissions, disclosures, and suppliers belong in one connected model. That is the base I want sustainability work to run on.",
  credClaude: "Anthropic, 13 courses",
  credIfrs: "IFRS Foundation, 4 modules",
  contactTitle: "Contact",
  contactNote: "Email is the fastest way to reach me.",
  menuOpen: "Menu",
  menuClose: "Close",
};

const ja: typeof en = {
  statement: "気候変動の仕事を|しながら、/写真と旅も|楽しんでいます。",
  tripsLabel: "Travel",
  tripsTitle: "カメラを|持って|行った|場所。",
  tripsPlaces: "行った場所：",
  tripsLink: "写真をすべて見る",
  lakesLabel: "Lakes",
  lakesTitle: "湖に|惹かれます。",
  lakesText: "海とは違う静けさと、山と町と水辺が一度に見える景色が好きです。いつか、水辺の家に家族と住みたいです。",
  lakesPrev: "前へ", lakesNext: "次へ",
  hobbyLabel: "Hobby",
  hobbyTitle: "好きな|こと。",
  hobbyLink: "趣味のページを見る",
  thoughtLabel: "Thought",
  thoughtTitle: "考えて|いること。",
  thoughtLink: "すべて読む",
  workLabel: "Work",
  workTitle: "ふだんの|仕事。",
  workText: "東京の気候テック企業アスエネで、サステナビリティコンサルタントとして、企業のESG格付けへの対応を支援しています。",
  workLink: "仕事", profileLink: "プロフィール",
  stackTitle: "会社、排出量、開示、取引先の4つの層を、1つのモデルに積み重ねた図",
  stack: ["会社", "排出量", "開示", "取引先"],
  stackNote: "会社、CO2の排出量、開示資料、取引先の情報を、つながりが分かる形で1か所にまとめ、その情報をもとにサステナビリティの仕事を進めたいと考えています。",
  credClaude: "Anthropicの講座が13件",
  credIfrs: "IFRS財団のモジュールが4件",
  contactTitle: "Contact",
  contactNote: "連絡はメールがいちばん早く届きます。",
  menuOpen: "メニュー",
  menuClose: "閉じる",
};

export const homeCopy = { en, ja };

/** 冒頭で斜めに行き交う2枚 */
export const heroPair = ["ogasawara-beach-tree", "aurora-red"];

/** 写真の壁に出す4列（すべてSony α7で撮った風景と街）。スマホは左の2列だけを出す */
export const wall = [
  ["shah-i-zinda-tiles", "mossy-stream", "desert-moonrise", "tilya-kori"],
  ["ogasawara-beach-tall", "gono-line", "aurora", "hallstatt-swan"],
  ["stephansdom-nave", "seven-lakes-emerald", "north-road", "bukhara-carpets"],
  ["goats-riverbed", "snowy-creek", "mp-dawn", "split-rock-lighthouse"],
];

/** トップページに出す趣味（hobbies の番号。0が写真、1がDJ、2が湖、3が旅、4が食、5が街歩き） */
export const homeHobbies = [{ at: 4, photo: "aomori-fish" }, { at: 5, photo: "seoul-roof" }];
/** トップページに出す考え（thought.ts と ja.ts の entries の番号） */
export const homeThoughts = [7, 9, 6, 12, 14];
