/**
 * トップページの「旅」。新しい順に並べる。
 * places は [英語の地名, 日本語の地名, 緯度, 経度]。座標は街や湖のだいたいの位置。
 * zoom を書くと、地球儀の拡大率を手で決められる（書かなければ、場所の散らばりから決まる）。
 * chapter は写真ページの章の番号（photography.ts の並び）。
 */
export interface Trip { id: string; when: [string, string]; name: [string, string]; text: [string, string]; photos: string[]; places: [string, string, number, number][]; chapter: number; zoom?: number }

export const trips: Trip[] = [
  {
    id: "central-asia", when: ["Autumn 2026", "2026年秋"], name: ["Uzbekistan and Tajikistan", "ウズベキスタンと|タジキスタン"],
    text: ["Blue-tiled buildings in Samarkand and Bukhara, then over the border to the mountain lakes of Tajikistan.", "サマルカンドとブハラで青いタイルの建物を見て、国境を越えてタジキスタンの山の湖へ行きました。"],
    photos: ["gur-e-amir", "seven-lakes-emerald", "kalon-arch"],
    places: [["Samarkand", "サマルカンド", 39.65, 66.97], ["Bukhara", "ブハラ", 39.77, 64.42], ["Tashkent", "タシュケント", 41.3, 69.24], ["Seven Lakes", "セブンレイクス", 39.15, 67.85]], chapter: 2,
  },
  {
    id: "ogasawara", when: ["Summer 2026", "2026年夏"], name: ["Ogasawara Islands", "小笠原諸島"],
    text: ["A ship across the open Pacific to the islands, for turquoise bays and the sea at dusk.", "船で太平洋の島へ渡り、青緑の入り江と、日が沈むころの海を撮りました。"],
    photos: ["ogasawara-seabird", "ogasawara-tunnel", "ogasawara-dusk"],
    places: [["Ogasawara", "小笠原", 27.09, 142.19], ["Tokyo", "東京", 35.68, 139.77]], chapter: 1,
  },
  {
    id: "china", when: ["2026", "2026年"], name: ["China", "中国"],
    text: ["Shanghai and the gardens of Suzhou in June, the Great Wall outside Beijing in September.", "6月に上海と、庭園の街の蘇州へ。9月には北京の郊外で万里の長城を訪れました。"],
    photos: ["badaling", "lotus-suzhou", "shanghai-dumplings"],
    places: [["Great Wall", "万里の長城", 40.36, 116.02], ["Suzhou", "蘇州", 31.3, 120.6], ["Shanghai", "上海", 31.23, 121.47]], chapter: 6,
  },
  {
    id: "andes", when: ["May 2026", "2026年5月"], name: ["Peru and Chile", "ペルーとチリ"],
    text: ["Machu Picchu, Lake Titicaca, and a salt lake near Arequipa, then south to the Atacama Desert.", "マチュピチュ、チチカカ湖、アレキパの近くの塩湖を回り、南へ下ってアタカマ砂漠まで行きました。"],
    photos: ["titicaca-sunset", "mp-dawn", "salt-flat-silhouette", "desert-moonrise"],
    places: [["Machu Picchu", "マチュピチュ", -13.16, -72.55], ["Lake Titicaca", "チチカカ湖", -15.77, -69.68], ["Arequipa", "アレキパ", -16.4, -71.54], ["Atacama", "アタカマ", -22.91, -68.2]], chapter: 3,
  },
  {
    id: "central-europe", when: ["Winter 2025", "2025年冬"], name: ["Central Europe", "中欧"],
    text: ["In through Vienna, then Hallstatt, Prague, Kraków, and Budapest, with a castle in the fog along the way.", "ウィーンから入り、ハルシュタット、プラハ、クラクフ、ブダペストと回りました。途中で、霧の中のノイシュヴァンシュタイン城も見ました。"],
    photos: ["neuschwanstein", "prague-roofs", "st-vitus-glass"],
    places: [["Prague", "プラハ", 50.09, 14.4], ["Kraków", "クラクフ", 50.06, 19.94], ["Budapest", "ブダペスト", 47.5, 19.04], ["Vienna", "ウィーン", 48.21, 16.37], ["Hallstatt", "ハルシュタット", 47.56, 13.65]], chapter: 4,
  },
  {
    id: "superior", when: ["2022 – 2026", "2022年〜2026年"], name: ["Lake Superior", "スペリオル湖"],
    text: ["My university was in a city on this lake. It froze in winter, and in autumn the northern lights came out.", "通っていた大学は、この湖に面した町にありました。冬には湖が凍り、秋にはオーロラが出ました。"],
    photos: ["duluth-winter", "split-rock-lighthouse-wide", "north-road"],
    places: [["Superior", "スペリオル", 46.72, -92.1], ["Split Rock", "スプリットロック", 47.2, -91.37]], chapter: 5, zoom: 2.2,
  },
  {
    id: "aomori-nagano", when: ["Summer 2025", "2025年夏"], name: ["Aomori and Nagano", "青森と長野"],
    text: ["The Gono Line along the coast and the ponds of Shirakami. In Nagano, Lake Suwa at dusk and cows on the highlands.", "青森では海沿いの五能線に乗り、白神山地の池を歩いて回りました。長野では諏訪湖の夕暮れと、高原の牛を見ました。"],
    photos: ["suwa-dusk", "gono-line", "shirakami-pond", "highland-cows"],
    places: [["Shirakami", "白神山地", 40.5, 140.1], ["Lake Suwa", "諏訪湖", 36.05, 138.08]], chapter: 1,
  },
  {
    id: "seoul", when: ["June 2025", "2025年6月"], name: ["Seoul", "ソウル"],
    text: ["A walk along a sloping lane of old tiled houses.", "瓦屋根の古い家が並ぶ坂道を歩きました。"],
    photos: ["seoul-hanok", "seoul-roof"],
    places: [["Seoul", "ソウル", 37.58, 126.98]], chapter: 6, zoom: 3.6,
  },
  {
    id: "north-america", when: ["March 2025", "2025年3月"], name: ["The Rockies and the West Coast", "ロッキーと|北米の西海岸"],
    text: ["Snowy roads through the Canadian Rockies, then Vancouver, Seattle, Portland, and Yellowstone.", "カナディアンロッキーの雪道を車で走り、バンクーバー、シアトル、ポートランド、イエローストーンと回りました。"],
    photos: ["rockies-frozen-lake", "sheep-line", "steel-bridge"],
    places: [["Rockies", "ロッキー", 51.18, -115.57], ["Vancouver", "バンクーバー", 49.28, -123.12], ["Seattle", "シアトル", 47.61, -122.33], ["Portland", "ポートランド", 45.52, -122.67], ["Yellowstone", "イエローストーン", 44.98, -110.7]], chapter: 5,
  },
];

/** 「湖」の区画で横に並べる写真 */
export const lakes = ["seven-lakes-willow", "hallstatt-lakefront", "green-pond", "seven-lakes-valley", "autumn-lake", "hallstatt-swan"];
