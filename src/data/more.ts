/**
 * 仕事、プロフィール、趣味、思想のページに足した内容（英語と日本語）。
 * 学内の活動、表彰、修了証の正本はLinkedIn（2026-12-22に照合）。日本語の「|」は改行してよい位置で、画面には出ない。
 */
const en = {
  work: {
    title: "Work",
    moreTitle: "Read more",
    areasTitle: "What I do", waysTitle: "How I work", mvvTitle: "Why I chose ASUENE",
    stackTitle: "How I want sustainability work to run",
    experienceLabel: "Experience", experienceTitle: "From research to consulting.",
    research: {
      label: "Research",
      title: "Where people move depends on their age.",
      text: "For my undergraduate capstone I studied moves between the 50 U.S. states in 2024, by age group. I presented it at the UW–Superior Undergraduate Research Symposium in April 2026.",
      note: "Rank the 50 states by how many people they gained, and the order for ages 18–24 has nothing to do with the order for ages 25–34 (correlation 0.00). From 35 up, the three age groups rank the states in much the same way (0.71–0.83).",
    },
    campusTitle: "What I did as a student",
    campus: [
      { when: "Sep 2022 – May 2026", name: "Sustainability Club, Secretary", text: "Managed a $15,000 annual fund. Ran O2GO, a reusable container program that the university named the best program of 2022, along with a reusable cup program and a student-run recycle store. Organized Earth Week and campus cleanups, and negotiated with the university to buy equipment that turns food waste into compost." },
      { when: "Sep 2023 – May 2026", name: "Student Government Association, Sustainability Officer", text: "Elected in a campus election. Pushed for sustainable practices with the university, student organizations, and the community through events and policy work." },
      { when: "2024 – 2025", name: "UBreak, Leader", text: "Led the breakdancing club at the University of Minnesota during my exchange year." },
    ],
    awardsTitle: "Awards and scholarships",
    awards: [
      { when: "Sep 2023", name: "Student Government Association Recognition of Service" },
      { when: "May 2023", name: "Dean's List, GPA 3.97" },
      { when: "May 2023", name: "Oluf Haugsrud Scholarship" },
      { when: "May 2023", name: "Robert (Bob) D. Lindberg Scholarship, for Environmental Science majors" },
      { when: "Jan 2023", name: "Nonresident Tuition Waiver Award, a merit scholarship for international students" },
    ],
    awardsFrom: "All from the University of Wisconsin–Superior.",
    certTitle: "17 certificates",
    educationTitle: "Education", skillsTitle: "Skills",
  },
  profile: {
    lifeTitle: "One day, |I want to live |near a lake.",
    valuesTitle: "What |matters |to me.",
    placesLabel: "Places", placesTitle: "Where I have lived and studied.",
    places: [
      { when: "2022 – 2026", place: "Superior, Wisconsin", text: "Environmental science with a GIS minor at UW–Superior, in a city on Lake Superior." },
      { when: "2024 – 2025", place: "Minnesota", text: "One year at the University of Minnesota on the National Student Exchange." },
      { when: "2026 –", place: "Tokyo", text: "Back in Japan after graduating. Joined ASUENE full-time in October." },
    ],
  },
  hobby: {
    title: "What |I Enjoy",
    deck: "Drag the crossfader to mix the two waveforms (no sound)", deckA: "Deck A", deckB: "Deck B",
    extra: { title: "Breaking", description: "I led UBreak, the breakdancing club at the University of Minnesota, during my exchange year.", details: "" },
    othersLabel: "Also",
  },
  thought: {
    title: "How |I Think",
    all: "All",
    groups: ["Sustainability & AI", "Living & learning", "Travel & food", "Society & economy"],
    count: (n: number) => `${n} positions`,
  },
};

const ja: typeof en = {
  work: {
    title: "仕事",
    moreTitle: "もっと|詳しく。",
    areasTitle: "担当している仕事", waysTitle: "働き方", mvvTitle: "アスエネを選んだ理由",
    stackTitle: "サステナビリティの|仕事を|こう変えたい",
    experienceLabel: "Experience", experienceTitle: "これまでの|仕事。",
    research: {
      label: "Research",
      title: "年齢によって、|人が集まる|州は違う。",
      text: "大学の卒業研究で、2024年に全米50州のあいだで起きた引っ越しを、年齢層ごとに分析しました。2026年4月に、ウィスコンシン大学スペリオル校の学部生研究シンポジウムで発表しました。",
      note: "人が増えた順に50州を並べると、18〜24歳の順位と25〜34歳の順位には、関係が見られませんでした（相関は0.00）。35歳以上の3つの年齢層は、順位が互いによく似ています（相関は0.71〜0.83）。",
    },
    campusTitle: "学生のころの活動",
    campus: [
      { when: "2022年9月〜2026年5月", name: "サステナビリティクラブ|の書記", text: "年間15,000ドルの予算を管理しながら、容器を繰り返し使う仕組み「O2GO」、カップの再利用、学生が運営するリサイクルの店を進めました。O2GOは大学の2022年の最優秀プログラムに選ばれました。アースウィークと学内の清掃も企画し、生ごみを堆肥にする設備を買うよう大学と交渉しました。" },
      { when: "2023年9月〜2026年5月", name: "学生自治会の|サステナビリティ担当", text: "学内の選挙で選ばれました。大学、学生団体、地域に向けて、環境に配慮した取り組みを、催しと方針づくりの両方で働きかけました。" },
      { when: "2024年〜2025年", name: "UBreakのリーダー", text: "ミネソタ大学に交換留学した1年間、ブレイクダンスのクラブを率いました。" },
    ],
    awardsTitle: "表彰と奨学金",
    awards: [
      { when: "2023年9月", name: "学生自治会での活動に対する表彰" },
      { when: "2023年5月", name: "成績優秀者（Dean's List、GPA 3.97）" },
      { when: "2023年5月", name: "Oluf Haugsrud奨学金" },
      { when: "2023年5月", name: "Robert (Bob) D. Lindberg奨学金（環境科学の専攻が対象）" },
      { when: "2023年1月", name: "留学生の成績優秀者への学費免除（Nonresident Tuition Waiver Award）" },
    ],
    awardsFrom: "いずれもウィスコンシン大学スペリオル校から受けました。",
    certTitle: "修了証17件",
    educationTitle: "学歴", skillsTitle: "スキル",
  },
  profile: {
    lifeTitle: "いつか、|湖の|近くで|暮らしたい。",
    valuesTitle: "大事に|している|こと。",
    placesLabel: "Places", placesTitle: "暮らして|学んだ|場所。",
    places: [
      { when: "2022年〜2026年", place: "米国|ウィスコンシン州|スペリオル", text: "スペリオル湖に面した町の大学で、環境科学とGIS（地図のデータの分析）を学びました。" },
      { when: "2024年〜2025年", place: "米国ミネソタ州", text: "交換留学で、ミネソタ大学に1年間通いました。" },
      { when: "2026年〜", place: "東京", text: "卒業して日本に戻り、10月にアスエネへ正社員として入社しました。" },
    ],
  },
  hobby: {
    title: "楽しんで|いること",
    deck: "つまみを動かすと、2曲の波形の混ざり方が変わります（音は出ません）", deckA: "曲A", deckB: "曲B",
    extra: { title: "ブレイクダンス", description: "ミネソタ大学に交換留学した1年間、ブレイクダンスのクラブ「UBreak」のリーダーを務めました。", details: "" },
    othersLabel: "ほかにも",
  },
  thought: {
    title: "考えて|いること",
    all: "すべて",
    groups: ["サステナビリティとAI", "生き方と学び", "旅と食", "社会と経済"],
    count: (n: number) => `${n}本`,
  },
};

export const more = { en, ja };

/** 思想の各記事の分類（groupsの番号）。並びは thought.ts と ja.ts の entries と同じ */
/** 思想のページで出す分類の順（groupsの番号） */
export const thoughtOrder = [2, 1, 3, 0];
export const thoughtGroup = [0, 0, 0, 0, 1, 1, 1, 2, 1, 2, 2, 1, 1, 3, 3, 3, 3, 3];
