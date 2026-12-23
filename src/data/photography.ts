/**
 * 写真ページの中身。写真はすべてSony α7で撮ったもの（EXIFとGPSは消してある）。
 * 1枚につき、英語と日本語の説明を必ず両方書く。大きさは photo-sizes.json から読む（scripts/photo-variants.mjs が作る）。
 * rows は、1つの配列が画面の1行になる。
 */
import sizes from "./photo-sizes.json";

interface Words { cap: string; alt: string }
interface Entry { year: string; en: Words; ja: Words }

const P: Record<string, Entry> = {
  // 日本
  "ogasawara-beach-tree": { year: "2026", en: { cap: "Kopepe Beach, Ogasawara Islands", alt: "A tree with exposed roots reaching over a turquoise bay" }, ja: { cap: "コペペ海岸、小笠原", alt: "根を張り出した木と、青緑色の入り江" } },
  "ogasawara-seabird": { year: "2026", en: { cap: "Seabird on the way to Ogasawara", alt: "A brown and white seabird flying low over deep blue water" }, ja: { cap: "小笠原へ向かう海の上で", alt: "濃い青の海の上を低く飛ぶ海鳥" } },
  "ogasawara-tunnel": { year: "2026", en: { cap: "Rock tunnel, Ogasawara Islands", alt: "A rough tunnel cut through grey rock with light at the far end" }, ja: { cap: "岩を掘ったトンネル、小笠原", alt: "灰色の岩を掘り抜いたトンネルと、奥に見える光" } },
  "ogasawara-dusk": { year: "2026", en: { cap: "Around sunset, Ogasawara Islands", alt: "A long bank of pink-topped cloud over a dark sea" }, ja: { cap: "日没のころ、小笠原", alt: "暗い海の上に伸びる、上だけ赤く染まった雲" } },
  "suwa-dusk": { year: "2025", en: { cap: "Lake Suwa at dusk, Nagano", alt: "A violet and pink evening sky over a lake ringed by town lights" }, ja: { cap: "夕暮れの諏訪湖、長野", alt: "紫と桃色の夕空と、町の灯りに囲まれた湖" } },
  "mossy-stream": { year: "2025", en: { cap: "Mossy stream, Shirakami, Aomori", alt: "A small stream falling between bright green mossy boulders" }, ja: { cap: "白神山地の渓流、青森", alt: "苔むした岩のあいだを流れ落ちる細い渓流" } },
  "japan-train": { year: "2025", en: { cap: "Resort Shirakami at a forest station", alt: "A resort train waiting at a small forest station" }, ja: { cap: "森の駅に停まるリゾートしらかみ", alt: "森の小さな駅に停まるリゾート列車" } },
  "green-pond": { year: "2025", en: { cap: "Forest pond, Shirakami, Aomori", alt: "A dead branch leaning over a still green pond" }, ja: { cap: "白神山地の池、青森", alt: "静かな緑の池に倒れかかる枯れ枝" } },
  "utsukushigahara": { year: "2025", en: { cap: "Utsukushigahara Highlands, Nagano", alt: "A green grassland ridge under summer clouds" }, ja: { cap: "美ヶ原高原、長野", alt: "夏の雲の下に広がる緑の草原の稜線" } },
  "temple-hall": { year: "2025", en: { cap: "Kofuku-ji, Nara", alt: "A temple hall with golden roof ornaments under a summer sky" }, ja: { cap: "興福寺、奈良", alt: "夏空の下、屋根に金色の飾りを載せた寺院の堂" } },
  "fishing-line": { year: "2025", en: { cap: "Handline, summer afternoon", alt: "Hands holding a fishing line over dark water" }, ja: { cap: "手釣り、夏の午後", alt: "暗い水面の上で釣り糸を持つ手元" } },
  "gono-line": { year: "2025", en: { cap: "Driving along the sea, Gono Line", alt: "A single track curving toward the sea, seen past the driver’s cab of a train" }, ja: { cap: "海沿いを走る五能線", alt: "運転席の横の窓から見た、海へ曲がっていく線路" } },
  "shirakami-pond": { year: "2025", en: { cap: "A blue pond in Shirakami, Aomori", alt: "A deep blue-green pond behind ferns and thin trees" }, ja: { cap: "白神山地の青い池、青森", alt: "シダと細い木の向こうに見える、深い青緑の池" } },
  "highland-cows": { year: "2025", en: { cap: "Cows on the Utsukushigahara Highlands, Nagano", alt: "Black and white cows resting on a high green pasture" }, ja: { cap: "美ヶ原高原の牛、長野", alt: "高原の緑の牧場で休む白黒の牛" } },
  "sea-cave": { year: "2025", en: { cap: "A cave open to the sea, summer", alt: "Light on the water at the mouth of a rock cave" }, ja: { cap: "海につながる洞窟、夏", alt: "岩の洞窟の口から差す光と、光る水面" } },
  "sea-window": { year: "2025", en: { cap: "The sea through an opening in the rock", alt: "A calm evening sea framed by a black rock arch" }, ja: { cap: "岩穴から見た夕方の海", alt: "黒い岩のアーチに縁取られた静かな海" } },
  "nara-deer": { year: "2025", en: { cap: "Deer in Nara", alt: "A spotted deer grazing on bright green grass" }, ja: { cap: "奈良の鹿", alt: "明るい緑の芝を食べる、斑点のある鹿" } },
  "tower-of-the-sun": { year: "2025", en: { cap: "Tower of the Sun, Osaka", alt: "A white tower with outstretched arms and two faces" }, ja: { cap: "太陽の塔、大阪", alt: "両腕を広げた、顔が2つ見える白い塔" } },
  // 韓国と中国
  "seoul-hanok": { year: "2025", en: { cap: "Hanok rooftops, Seoul", alt: "Tiled roofs of old houses on both sides of a sloping lane" }, ja: { cap: "韓屋の屋根が並ぶ坂道、ソウル", alt: "坂道の両側に並ぶ、古い家の瓦屋根" } },
  "seoul-roof": { year: "2025", en: { cap: "Roof tiles, Seoul", alt: "A stacked tile chimney and a curved tiled roof against blue sky" }, ja: { cap: "瓦屋根、ソウル", alt: "青空を背にした、瓦を積んだ煙突と反った屋根" } },
  // 中央アジア
  "gur-e-amir": { year: "2026", en: { cap: "Gur-e-Amir, Samarkand", alt: "A ribbed turquoise dome and two tiled minarets in low golden sun" }, ja: { cap: "グーリ・アミール廟、サマルカンド", alt: "夕日を受ける青緑のドームと2本の塔" } },
  "seven-lakes-emerald": { year: "2026", en: { cap: "Seven Lakes, Tajikistan", alt: "Pale boulders standing in clear emerald water" }, ja: { cap: "セブンレイクス、タジキスタン", alt: "澄んだエメラルド色の水と白い大岩" } },
  "seven-lakes-valley": { year: "2026", en: { cap: "A lake between cliffs, Tajikistan", alt: "A deep blue lake between two rocky mountainsides" }, ja: { cap: "岩山に挟まれた湖、タジキスタン", alt: "両側に岩山が迫る青い湖" } },
  "seven-lakes-willow": { year: "2026", en: { cap: "Lakeside trees, Tajikistan", alt: "Two willow-like trees on the bank of a calm green lake" }, ja: { cap: "湖畔の木、タジキスタン", alt: "静かな緑の湖の岸に立つ2本の木" } },
  "goats-riverbed": { year: "2026", en: { cap: "Walking with the goats, Tajikistan", alt: "A woman in a red dress walking away across a stony riverbed with her goats" }, ja: { cap: "ヤギと歩く人、タジキスタン", alt: "石の河原を、赤い服の人がヤギと歩いていく後ろ姿" } },
  "shah-i-zinda-domes": { year: "2026", en: { cap: "Shah-i-Zinda, Samarkand", alt: "Two turquoise tiled domes with bands of blue calligraphy" }, ja: { cap: "シャーヒ・ズィンダ廟群、サマルカンド", alt: "青い文字の帯が入った2つの青緑のドーム" } },
  "shah-i-zinda-tiles": { year: "2026", en: { cap: "Tilework, Shah-i-Zinda", alt: "Cobalt tiles with white calligraphy between turquoise lattice strips" }, ja: { cap: "シャーヒ・ズィンダ廟群のタイル", alt: "白い文字が入った濃い青のタイルと、青緑の格子模様" } },
  "tilya-kori": { year: "2026", en: { cap: "Tilya-Kori, Registan, Samarkand", alt: "A golden niche glowing inside a blue and gold tiled arch" }, ja: { cap: "ティラカリ・マドラサ、サマルカンド", alt: "青と金の装飾の中で光る金色の壁龕" } },
  "kalon-mosque": { year: "2026", en: { cap: "Kalon Mosque, Bukhara", alt: "A tiled courtyard with a single tree, a turquoise dome and a tall minaret" }, ja: { cap: "カラーン・モスク、ブハラ", alt: "1本の木と青緑のドーム、高い塔が見えるタイルの中庭" } },
  "kalon-arch": { year: "2026", en: { cap: "Through the arch, Kalon Mosque", alt: "A turquoise dome seen through a brick arch, with visitors in silhouette" }, ja: { cap: "アーチの向こう、カラーン・モスク", alt: "レンガのアーチ越しに見える青緑のドームと人影" } },
  "bukhara-carpets": { year: "2026", en: { cap: "Carpet shop in the evening, Bukhara", alt: "Carpets hanging in lamplight, one with a radiating pattern" }, ja: { cap: "夜の絨毯屋、ブハラ", alt: "灯りに照らされて並ぶ、放射状の模様の絨毯" } },
  "samanid-mausoleum": { year: "2026", en: { cap: "Inside the Samanid Mausoleum, Bukhara", alt: "Patterned brick walls and a dome lit through star-shaped openings" }, ja: { cap: "サーマーン廟の内側、ブハラ", alt: "模様を組んだレンガの壁と、星形の窓から光が入るドーム" } },
  "tashkent-metro": { year: "2026", en: { cap: "Kosmonavtlar metro station, Tashkent", alt: "A ceramic portrait of a cosmonaut on a blue striped station wall" }, ja: { cap: "地下鉄コスモナウトラル駅、タシュケント", alt: "青い縞の駅の壁に飾られた宇宙飛行士の陶板" } },
  "pomegranates": { year: "2026", en: { cap: "Pomegranates, Samarkand", alt: "A split pomegranate in front of a heap of whole ones" }, ja: { cap: "ザクロ、サマルカンド", alt: "山積みのザクロと、割って見せた1つ" } },
  // アンデスとアタカマ
  "titicaca-sunset": { year: "2026", en: { cap: "Sunset over Lake Titicaca, Peru", alt: "Dark clouds with burning edges over a lake and black hills" }, ja: { cap: "チチカカ湖の日没、ペルー", alt: "縁が燃えるように光る黒い雲と、湖と丘の影" } },
  "mp-dawn": { year: "2026", en: { cap: "Machu Picchu, first light", alt: "Machu Picchu and Huayna Picchu in first light" }, ja: { cap: "夜明けのマチュピチュ", alt: "朝一番の光に照らされるマチュピチュとワイナピチュ" } },
  "salt-flat-silhouette": { year: "2026", en: { cap: "Salt lake near Arequipa, Peru", alt: "Silhouette standing at the edge of a salt lagoon reflecting clouds" }, ja: { cap: "アレキパの近くの塩湖、ペルー", alt: "雲を映す塩湖の岸に立つ人影" } },
  "desert-moonrise": { year: "2026", en: { cap: "Moonrise over the Atacama, Chile", alt: "The moon rising in a pale gradient sky over a desert ridge" }, ja: { cap: "アタカマの月の出、チリ", alt: "砂漠の稜線に昇る月と淡い色の空" } },
  "andes-train": { year: "2026", en: { cap: "On the way to Machu Picchu, Peru", alt: "A train waiting at a small Andean station" }, ja: { cap: "マチュピチュへ向かう途中、ペルー", alt: "アンデスの小さな駅で待つ列車" } },
  "atacama-volcano-vista": { year: "2026", en: { cap: "Atacama Desert, Chile", alt: "Desert ridges leading to a distant volcano under a clear sky" }, ja: { cap: "アタカマ砂漠、チリ", alt: "快晴の空の下、遠くの火山へ続く砂漠の稜線" } },
  "llamas-machu-picchu": { year: "2026", en: { cap: "Llamas, Machu Picchu", alt: "Llamas grazing on a terrace above the mountains" }, ja: { cap: "リャマ、マチュピチュ", alt: "山並みを背にテラスで草を食むリャマ" } },
  // 街と路地
  "hallstatt-lakefront": { year: "2025", en: { cap: "Hallstatt, Austria", alt: "A lakeside village beneath steep mountains in winter light" }, ja: { cap: "ハルシュタット、オーストリア", alt: "冬の光の中、険しい山の麓に並ぶ湖畔の村" } },
  "stephansdom-nave": { year: "2025", en: { cap: "Inside Stephansdom, Vienna", alt: "The candlelit gothic nave of St. Stephen's Cathedral" }, ja: { cap: "シュテファン大聖堂の内部、ウィーン", alt: "蝋燭に照らされたシュテファン大聖堂のゴシックの身廊" } },
  "hallstatt-swan": { year: "2025", en: { cap: "Swan on the lake, Hallstatt", alt: "A swan gliding on the lake in front of Hallstatt village" }, ja: { cap: "湖の白鳥、ハルシュタット", alt: "ハルシュタットの村を背に湖を滑る白鳥" } },
  "budapest-raven": { year: "2025", en: { cap: "Bird over the Danube, Budapest", alt: "A bird in silhouette above the Danube and the parliament" }, ja: { cap: "ドナウ川の上の鳥、ブダペスト", alt: "ドナウ川と議事堂を背にした鳥の影" } },
  "budapest-parliament": { year: "2025", en: { cap: "Hungarian Parliament at night, Budapest", alt: "The Hungarian Parliament glowing gold at night" }, ja: { cap: "夜の国会議事堂、ブダペスト", alt: "夜に金色に輝くハンガリー国会議事堂" } },
  "rose-window": { year: "2025", en: { cap: "Rose window, St. Vitus Cathedral, Prague", alt: "A pink and violet rose window above silver organ pipes" }, ja: { cap: "聖ヴィート大聖堂のバラ窓、プラハ", alt: "銀色のパイプオルガンの上で光る、桃色と紫のバラ窓" } },
  "street-lamp": { year: "2025", en: { cap: "Street lamp at dusk, Prague", alt: "The black outline of an old street lamp against deep blue cloud" }, ja: { cap: "夕暮れの街灯、プラハ", alt: "濃い青の雲を背にした古い街灯の影" } },
  "seattle-path": { year: "2025", en: { cap: "Between the towers, Seattle", alt: "A garden path between glass towers with one person walking away" }, ja: { cap: "ビルのあいだの小道、シアトル", alt: "ガラスのビルに挟まれた緑の小道を歩く人の後ろ姿" } },
  "badaling": { year: "2026", en: { cap: "Great Wall at Badaling, China", alt: "The Great Wall winding over green ridges with hazy mountains behind" }, ja: { cap: "万里の長城、八達嶺", alt: "緑の尾根をうねる万里の長城と、かすむ山並み" } },
  "neuschwanstein": { year: "2025", en: { cap: "Neuschwanstein in the fog, Germany", alt: "A castle with tall towers fading into violet winter fog" }, ja: { cap: "霧の中のノイシュヴァンシュタイン城、ドイツ", alt: "紫がかった冬の霧にかすむ、塔の高い城" } },
  "prague-roofs": { year: "2025", en: { cap: "Rooftops of Prague", alt: "Red roofs and a green church dome with the city stretching behind" }, ja: { cap: "プラハの屋根", alt: "赤い屋根と緑のドームの教会、その奥に広がる街" } },
  "st-vitus-glass": { year: "2025", en: { cap: "Stained glass, St. Vitus Cathedral, Prague", alt: "Tall stained glass windows above the altar of a gothic cathedral" }, ja: { cap: "聖ヴィート大聖堂のステンドグラス、プラハ", alt: "ゴシックの大聖堂の祭壇の上に並ぶ、背の高いステンドグラス" } },
  "salt-mine-chandelier": { year: "2025", en: { cap: "Chandelier in the Wieliczka Salt Mine, Poland", alt: "A large crystal chandelier lit inside a dark underground chapel" }, ja: { cap: "ヴィエリチカ岩塩坑のシャンデリア、ポーランド", alt: "暗い地下の礼拝堂に灯る大きなシャンデリア" } },
  "danube-day": { year: "2025", en: { cap: "The Danube and the Chain Bridge, Budapest", alt: "A wide blue river with a stone bridge and the parliament" }, ja: { cap: "ドナウ川と鎖橋、ブダペスト", alt: "青く広い川と石造りの橋、奥に国会議事堂" } },
  "steam-clock": { year: "2025", en: { cap: "Steam clock, Vancouver", alt: "A street clock letting out steam under a grey sky" }, ja: { cap: "蒸気時計、バンクーバー", alt: "曇り空の下で湯気を上げる街角の時計" } },
  "steel-bridge": { year: "2025", en: { cap: "Steel Bridge under heavy clouds, Portland", alt: "A black steel lift bridge across a river below dark clouds" }, ja: { cap: "重い雲とスチール橋、ポートランド", alt: "暗い雲の下、川に架かる黒い鉄の橋" } },
  // 北の季節
  "duluth-winter": { year: "2026", en: { cap: "Lake Superior at dawn, Duluth, Minnesota", alt: "A lighthouse on a frozen lake with steam rising along the horizon" }, ja: { cap: "冬の夜明けのスペリオル湖、ミネソタ州ダルース", alt: "凍った湖に立つ灯台と、水平線に沿って上がる湯気" } },
  "aurora-red": { year: "2025", en: { cap: "Red northern lights over the trees", alt: "Red and green light across the night sky above bare trees" }, ja: { cap: "木の上に広がる赤いオーロラ", alt: "葉の落ちた木の上に広がる、赤と緑の光" } },
  "north-rapids": { year: "2025", en: { cap: "Rapids, northern Minnesota", alt: "Brown and white water rushing between dark rocks" }, ja: { cap: "急流、ミネソタ北部", alt: "黒い岩のあいだを流れ落ちる、茶色と白の水" } },
  "sheep-line": { year: "2025", en: { cap: "Bighorn sheep in a line, Canadian Rockies", alt: "A line of bighorn sheep walking down a snowy slope" }, ja: { cap: "列になって歩くビッグホーン、カナディアンロッキー", alt: "雪の斜面を一列に下りるビッグホーンの群れ" } },
  "rockies-frozen-lake": { year: "2025", en: { cap: "Frozen lake, Canadian Rockies", alt: "A snow-covered frozen lake below a sunlit range of peaks" }, ja: { cap: "凍った湖、カナディアンロッキー", alt: "雪に覆われた湖と、日の当たる雪山" } },
  "split-rock-lighthouse-wide": { year: "2025", en: { cap: "Split Rock Lighthouse, Minnesota", alt: "A lighthouse on a dark cliff above Lake Superior in autumn" }, ja: { cap: "スプリットロック灯台、ミネソタ", alt: "秋のスペリオル湖の断崖に建つ灯台" } },
  "autumn-lake": { year: "2025", en: { cap: "Autumn lake, northern Minnesota", alt: "A lake ringed by autumn forest seen from an overlook" }, ja: { cap: "秋の湖、ミネソタ北部", alt: "紅葉の森に囲まれた湖を見下ろす" } },
  "north-road": { year: "2025", en: { cap: "Empty road, northern Minnesota", alt: "A straight empty road under a blue and yellow sky" }, ja: { cap: "まっすぐな道、ミネソタ北部", alt: "青から黄色へ変わる空と、まっすぐ続く道" } },
  "aurora": { year: "2025", en: { cap: "Northern lights, Minnesota", alt: "Green rays of northern lights with a low moon" }, ja: { cap: "オーロラ、ミネソタ", alt: "緑の光の筋が立つオーロラと、低い月" } },
  "snowy-creek": { year: "2025", en: { cap: "Creek in the snow, Canadian Rockies", alt: "A dark stream running between snow-covered conifers" }, ja: { cap: "雪の中の小川、カナディアンロッキー", alt: "雪をかぶった針葉樹のあいだを流れる小川" } },
  "bighorn-sheep": { year: "2025", en: { cap: "Bighorn sheep, Canadian Rockies", alt: "Bighorn sheep licking the road in front of a frozen lake" }, ja: { cap: "ビッグホーン、カナディアンロッキー", alt: "凍った湖の前で道をなめるビッグホーンの群れ" } },
  "rockies-winter-road": { year: "2025", en: { cap: "Winter road, Canadian Rockies", alt: "A herd standing on a snow-lined mountain road under heavy clouds" }, ja: { cap: "冬の道、カナディアンロッキー", alt: "重い雲の下、雪の山道に集まる群れ" } },
  "mountain-road-dusk": { year: "2025", en: { cap: "Mountain road at dusk", alt: "A road under a snowy ridge with one strip of orange cloud" }, ja: { cap: "夕暮れの山道", alt: "雪の尾根の下の道と、ひと筋の橙の雲" } },
  "yellowstone-terrace": { year: "2025", en: { cap: "Mammoth Hot Springs in winter, Yellowstone", alt: "Steam rising off mineral terraces in snow" }, ja: { cap: "冬のマンモスホットスプリングス、イエローストーン", alt: "雪の中で湯気を上げる石灰華のテラス" } },
  "alpine-chapel": { year: "2025", en: { cap: "Chapel on the Dachstein, Austria", alt: "A stone chapel on a snowy summit under deep blue sky" }, ja: { cap: "ダッハシュタインの礼拝堂、オーストリア", alt: "深い青空の下、雪の山頂に建つ石の礼拝堂" } },
  // 細部
  "iron-door": { year: "2025", en: { cap: "Iron door, Collegium Maius, Kraków", alt: "A dark green riveted iron door with gilded flowers" }, ja: { cap: "コレギウム・マイウスの鉄の扉、クラクフ", alt: "金色の花飾りが付いた深緑の鉄の扉" } },
  "spice-market": { year: "2026", en: { cap: "Spices at the market, Samarkand", alt: "Trays of red, orange and yellow spices" }, ja: { cap: "市場の香辛料、サマルカンド", alt: "赤や橙や黄色の香辛料が並ぶ箱" } },
  "steam-pipe": { year: "2025", en: { cap: "Steam on a winter night", alt: "White steam rising from a pipe into a black sky" }, ja: { cap: "冬の夜の湯気", alt: "黒い空へ、管から立ちのぼる白い湯気" } },
  "lotus-suzhou": { year: "2026", en: { cap: "Lotus, Suzhou", alt: "Pink lotus flowers in a garden" }, ja: { cap: "蓮、蘇州", alt: "庭園に咲くピンクの蓮" } },
  "shanghai-dumplings": { year: "2026", en: { cap: "Xiaolongbao, Shanghai", alt: "Xiaolongbao in a bamboo steamer" }, ja: { cap: "小籠包、上海", alt: "竹の蒸篭に入った小籠包" } },
  "old-manuscript": { year: "2026", en: { cap: "Old manuscript, Samarkand", alt: "An old handwritten book lying open on black" }, ja: { cap: "古い写本、サマルカンド", alt: "黒い台の上に開かれた古い手書きの本" } },
  "metro-tiles": { year: "2026", en: { cap: "Chorsu metro station, Tashkent", alt: "Ceramic arches in blue, cream and green" }, ja: { cap: "地下鉄チョルスー駅、タシュケント", alt: "青、クリーム色、緑の陶器のアーチ模様" } },
  "fish-market": { year: "2025", en: { cap: "Fish counter, public market", alt: "Fresh fish on ice at a public market counter" }, ja: { cap: "市場の魚屋", alt: "市場の氷の上に並ぶ鮮魚" } },
  "aomori-fish": { year: "2025", en: { cap: "Fish from Aomori at a market", alt: "Boxes of squid, shellfish and fish with handwritten price tags" }, ja: { cap: "市場に並ぶ青森の魚", alt: "手書きの値札が付いた、イカと貝と魚の箱" } },
  "krakow-cake": { year: "2025", en: { cap: "Latte and cheesecake, Kraków", alt: "Two lattes and a slice of cheesecake on a small wooden table" }, ja: { cap: "ラテとチーズケーキ、クラクフ", alt: "小さな木の机に載ったラテとチーズケーキ" } },
  "yellowstone-tree": { year: "2025", en: { cap: "Bare tree on the terraces, Yellowstone", alt: "A white dead tree standing on rippled mineral ground" }, ja: { cap: "石灰華の上の枯れ木、イエローストーン", alt: "波打つ石灰華の地面に立つ白い枯れ木" } },
};

interface SectionDef { en: [title: string, text: string]; ja: [title: string, text: string]; lead?: string; rows: string[][] }

const S: SectionDef[] = [
  {
    en: ["Japan", "The sea around Ogasawara, dusk at Lake Suwa, and the Gono Line along the coast."],
    ja: ["日本", "小笠原の海、夕暮れの諏訪湖、海沿いを走る五能線。"],
    lead: "suwa-dusk",
    rows: [["ogasawara-beach-tree", "ogasawara-seabird"], ["gono-line", "japan-train"], ["shirakami-pond", "mossy-stream"], ["highland-cows", "utsukushigahara"], ["sea-cave", "ogasawara-tunnel"], ["green-pond", "fishing-line"], ["tower-of-the-sun", "nara-deer"], ["temple-hall", "sea-window"], ["ogasawara-dusk"]],
  },
  {
    en: ["Central Asia", "Blue tiles in Uzbekistan and mountain lakes in Tajikistan, September 2026."],
    ja: ["中央アジア", "ウズベキスタンの青いタイルと、タジキスタンの山の湖。2026年9月に旅しました。"],
    lead: "gur-e-amir",
    rows: [["seven-lakes-emerald", "shah-i-zinda-domes"], ["goats-riverbed", "shah-i-zinda-tiles", "kalon-arch"], ["kalon-mosque", "seven-lakes-valley"], ["tilya-kori", "bukhara-carpets"], ["samanid-mausoleum", "seven-lakes-willow"], ["pomegranates", "tashkent-metro"]],
  },
  {
    en: ["Andes & Atacama", "Machu Picchu, Lake Titicaca, a salt lake near Arequipa, and the Atacama Desert."],
    ja: ["アンデスとアタカマ", "マチュピチュ、チチカカ湖、アレキパの近くの塩湖、アタカマ砂漠。"],
    lead: "titicaca-sunset",
    rows: [["mp-dawn", "salt-flat-silhouette", "desert-moonrise", "andes-train"], ["atacama-volcano-vista", "llamas-machu-picchu"]],
  },
  {
    en: ["Central Europe", "Old towns, cathedrals, and a castle in the fog, December 2025."],
    ja: ["中欧", "古い街並みと大聖堂、霧の中の城。2025年12月に旅しました。"],
    lead: "neuschwanstein",
    rows: [["hallstatt-lakefront", "alpine-chapel"], ["st-vitus-glass", "rose-window", "stephansdom-nave"], ["prague-roofs", "danube-day"], ["hallstatt-swan", "street-lamp", "budapest-raven"], ["budapest-parliament", "salt-mine-chandelier"], ["iron-door", "krakow-cake"]],
  },
  {
    en: ["North America", "Winter and northern lights on Lake Superior, snow in the Rockies, rain on the West Coast."],
    ja: ["北米", "スペリオル湖の冬とオーロラ、雪のロッキー、雨の西海岸。"],
    lead: "duluth-winter",
    rows: [["split-rock-lighthouse-wide", "autumn-lake"], ["aurora-red", "aurora"], ["north-road", "north-rapids"], ["rockies-frozen-lake", "sheep-line"], ["snowy-creek", "bighorn-sheep"], ["rockies-winter-road", "mountain-road-dusk"], ["yellowstone-terrace", "yellowstone-tree"], ["steel-bridge", "steam-clock"], ["seattle-path", "steam-pipe"]],
  },
  {
    en: ["Seoul & China", "Rooftops in Seoul, gardens in Suzhou, and the Great Wall."],
    ja: ["ソウルと中国", "ソウルの瓦屋根、蘇州の庭園、万里の長城。"],
    lead: "badaling",
    rows: [["seoul-hanok", "seoul-roof"], ["lotus-suzhou", "shanghai-dumplings"]],
  },
  {
    en: ["Details", "Market spices, fish, old books. The small things that made me stop."],
    ja: ["細部", "市場の香辛料と魚、古い本など、旅先で足を止めた小さなものです。"],
    rows: [["spice-market", "metro-tiles"], ["aomori-fish", "fish-market"], ["old-manuscript"]],
  },
];

/** 画面いっぱいに出す写真は、大きい画面のために2200pxの写真も持つ */
const large = ["gur-e-amir", "titicaca-sunset", "seven-lakes-willow", "suwa-dusk", "duluth-winter", "neuschwanstein"];

export interface Photo { large?: string; id: string; src: string; small: string; w: number; h: number; ratio: number; cap: string; alt: string; year: string }

/** 名前から1枚分の情報を作る。説明か大きさが無いときは、ビルドを止める */
export function photo(id: string, ja: boolean): Photo {
  const e = P[id];
  const size = (sizes as Record<string, number[]>)[id];
  if (!e || !size) throw new Error(`写真「${id}」の説明か大きさがありません`);
  const [w, h] = size;
  return { id, large: large.includes(id) ? `/photos/${id}-w2200.jpg` : undefined, src: `/photos/${id}.jpg`, small: `/photos/${id}-w800.jpg`, w, h, ratio: w / h, year: e.year, ...(ja ? e.ja : e.en) };
}

export const gallery = (ja: boolean) =>
  S.map((s) => ({ title: (ja ? s.ja : s.en)[0], text: (ja ? s.ja : s.en)[1], lead: s.lead ? photo(s.lead, ja) : null, rows: s.rows.map((r) => r.map((id) => photo(id, ja))) }));

export const galleryIds = S.flatMap((s) => [...(s.lead ? [s.lead] : []), ...s.rows.flat()]);
{
  const extra = Object.keys(P).filter((id) => !galleryIds.includes(id));
  const twice = galleryIds.filter((id, i) => galleryIds.indexOf(id) !== i);
  if (extra.length || twice.length) throw new Error(`写真の並びを確かめてください：使っていない=${extra} 重複=${twice}`);
}

export const photographyCopy = {
  en: {
    headline: "Through |the Lens",
    summary: "Street and travel photography, all shot on one camera: a Sony α7, a first-generation full-frame body that still earns its place in my bag.",
    count: `${galleryIds.length} photographs`,
    footer: "Every photograph on this site was shot on the Sony α7, in Japan, South Korea, China, Uzbekistan, Tajikistan, Peru, Chile, Austria, Germany, the Czech Republic, Poland, Hungary, Canada, and the United States.",
    prev: "Previous photo", next: "Next photo", close: "Close", open: "Open the photo", chapters: "Sections",
  },
  ja: {
    headline: "ファインダー|越しに",
    summary: "街と旅の写真です。すべて1台のカメラ、フルサイズの初代Sony α7で撮っています。",
    count: `${galleryIds.length}枚`,
    footer: "このサイトの写真はすべてSony α7で撮りました。撮影した国は日本、韓国、中国、ウズベキスタン、タジキスタン、ペルー、チリ、オーストリア、ドイツ、チェコ、ポーランド、ハンガリー、カナダ、米国の14か国です。",
    prev: "前の写真", next: "次の写真", close: "閉じる", open: "写真を大きく見る", chapters: "章",
  },
};

/** 写真ページの先頭で横に流れる2列 */
export const strips = [
  ["shah-i-zinda-domes", "ogasawara-seabird", "iron-door", "rockies-frozen-lake", "pomegranates", "seven-lakes-emerald", "aurora-red"],
  ["kalon-mosque", "highland-cows", "tashkent-metro", "llamas-machu-picchu", "seoul-hanok", "ogasawara-beach-tree", "danube-day"],
];
