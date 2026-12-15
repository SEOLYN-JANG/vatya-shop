/* VATYA shop - Japanese layer (2026-12-01). Loaded only by ja/*.html, after products.js / journal.js / designers.js and before vatya.js.
   - VATYA_BASE: ja pages live one folder down, shared img paths get this prefix (see vatya.js)
   - VATYA_T: UI strings that vatya.js writes into the page (key = the Korean original)
   - the blocks below overwrite names / descriptions of the shared data with Japanese (by id, so a new product without an entry simply stays as is)
   brand name is kept as "VATYA" (official katakana reading not confirmed). prices in JPY (¥) from ondo-select.com since 12/15.
   static page text (menus, buttons, footer...) is translated by tools/build-ja.py */
window.VATYA_LANG = 'ja';
/* 12/15: the live site is Japanese-only with the pages in the site root; local ja/*.html previews still sit one folder down */
window.VATYA_BASE = /\/ja\/[^\/]*$/.test(location.pathname) ? '../' : '';
window.VATYA_T = {
  '전체': 'すべて',
  '찜': 'お気に入り',
  '맨 위로': 'ページの先頭へ',
  '저널': 'ジャーナル',
  'VATYA 저널': 'VATYA ジャーナル',
  '제품 보러가기': '商品を見る',
  '브랜드 보러가기': 'ブランドを見る',
  '디자이너 보러가기': 'デザイナーを見る',
  '"{q}" 검색 결과': '「{q}」の検索結果',
  '배송비': '送料',
  '3,000원 (5만원 이상 무료)': '¥700（¥8,000以上のご購入で送料無料）',
  '옵션을 선택하세요': 'オプションを選択してください',
  '상세': '商品詳細',
  '구성': '仕様'
};

(function () {
  function over(list, map) { (list || []).forEach(function (x) { var m = map[x.id]; if (m) for (var k in m) x[k] = m[k]; }); }

  /* 12/15 業者依頼: 水切りラック -> 水切り, アウトレット(B級) is not sold in Japan */
  over(window.VATYA_CATS, {
    all: { name: 'すべての商品' }, standard: { name: 'スタンダードシリーズ' }, rack: { name: '水切り' }, kitchen: { name: 'キッチン用品' },
    table: { name: 'テーブルウェア' }, designer: { name: 'デザイナーズアイテム' }, set: { name: 'セット商品' }
  });
  var CA = window.VATYA_CATS || [];
  for (var c = CA.length - 1; c >= 0; c--) if (CA[c].id === 'bgrade') CA.splice(c, 1);

  /* products (12/15 業者依頼): name and price = the partner's Japanese shop ondo-select.com (checked 2026-12-15).
     jpy = the price ondo shows on the product (its base option), opt = [label, price] exactly as ondo's option list.
     Products made of several ondo items (tgrid, tray, rack550) list each item as an option and show the lowest price with "~".
     hide = not on ondo yet (no JPY price) -> left off the Japanese site until the partner's price list arrives.
     sum only where the original has Korean text (pure size / material lines are shared) */
  var PR = {
    apole450: { hide: true }, apole550: { hide: true }, holders: { hide: true }, compact: { hide: true }, hook: { hide: true },
    rack450: { name: 'スタンダード水切り 450㎜', jpy: 49060, sum: '710mm X 220mm X 480mm ~ 575mm（Aポール450mmの場合）, 18-8 stainless steel, 1.2T, 19.1Ø' },
    rack550: { name: 'スタンダード水切り 550㎜・650㎜', jpy: 51060, opt: [['550㎜', 51060], ['650㎜', 51060]] },
    emboss: { name: 'エンボス水切り', jpy: 17490 },
    arack: { name: 'Aタイプ水切り', jpy: 14190 },
    brack: { name: 'Bタイプ水切り', jpy: 14740 },
    amulti: { name: 'Aタイプ マルチラック', jpy: 7040 },
    bmulti: { name: 'Bタイプ マルチラック', jpy: 6600 },
    spoon: { name: 'カトラリースタンド', jpy: 3520 },
    cupboard: { name: 'カップ・まな板ホルダー', jpy: 1760 },
    kitchenrack: { name: 'キッチンラック', jpy: 4180 },
    sinkrack: { name: 'シンクラック', jpy: 3740 },
    bin2: { name: '生ごみ処理容器 2L', jpy: 8140 },
    bin3: { name: '生ごみ処理容器 3L', jpy: 8440 },
    scissors: { name: 'レディバードシザーズ', jpy: 8800, sum: '細かな刃で刃先までムラなく切れ、さまざまな食材をひと切りですっきりカットできるキッチンばさみ' },
    mixbowl: { name: 'スタンダード ミキシングボウルセット', jpy: 1870, opt: [['S', 1870], ['M', 2370], ['L', 2870]], sum: 'ステンレス製の多用途ボウル（S・M・L）' },
    dishtub: { name: '洗い桶', jpy: 7590 },
    grid: { name: 'スタンダードグリッド', jpy: 1210, opt: [['GR11', 1210], ['GR24', 1100], ['GR12', 1100]], sum: 'スタンダードバットにぴったり重なる、目の細かいグリッド, 18-8 stainless steel' },
    vat: { name: 'スタンダードバット', jpy: 7370, sum: 'フタのパターンとチャンバー型の本体が特徴の多用途バット, 18-8 stainless steel',
      opt: [['1170 (1/1 × 70mm)', 7370], ['1150 (1/1× 50mm)', 7260], ['1270 (1/2 × 70mm)', 6160], ['1250 (1/2 X 50mm)', 6050], ['2470 (2/4×70mm)', 6160], ['2450 (2/4×50mm)', 5940]] },
    rice: { name: '米びつ', jpy: 24200, opt: [['米1.5kg', 24200], ['米2.5kg', 24500], ['米10kg以上 (計量カップ付き)', 29200]] },
    tgrid: { name: 'スクエアグリッド・スクエアハフグリッド・ラウンドグリッド', from: true, opt: [['スクエアグリッド 235×235mm', 1320], ['スクエアハフグリッド 235×120mm', 990], ['ラウンドグリッド 180×180mm', 990]], sum: '235×235mm・235×120mm・180×180mm, 18-8 stainless steel, 2Ø, 3Ø' },
    tray: { name: 'アンバランス スクエアトレー・ラウンドトレー', from: true, opt: [['アンバランス スクエアトレー 280×250mm', 1980], ['アンバランス ラウンドトレー 240×190mm', 2310]], sum: '角型 280×250mm・丸型 240×190mm, Aluminium, 1.5T' },
    warmsq: { name: 'warmシリーズ スクエア型', jpy: 5280 },
    warmround: { name: 'warmシリーズ ラウンド型', jpy: 4180 },
    tissue: { name: 'ティッシュケース', jpy: 16170, opt: [['ウォールナッツ', 16170], ['バター', 16170], ['アイボリー', 16170], ['オリーブ', 16170], ['ハワイアンブルー', 16170]], sum: '273mm X 118mm X 118mm, ステンレス × カラーカバー' },
    woven: { name: 'ウーブンバスケット', jpy: 7810, opt: [['円型', 7810], ['楕円型', 7700]], sum: 'Livia Lauberとともに作った、テーブル用バスケットシリーズ' },
    tooth: { name: '歯ブラシスタンド', jpy: 4840, opt: [['ブルー', 7040], ['ホワイト', 5060], ['ステン', 4840], ['シルバー', 7040]], sum: 'デザイナー、シム・スンヨンによる歯ブラシスタンド（Pinch Series）' },
    cutmatt: { name: 'カトラリー シルバー', jpy: 1450, from: true, opt: [['シルバー デザート用 フォーク', 1750], ['シルバー デザート用 スプーン', 1450], ['シルバー デザート用 ナイフ', 1450], ['シルバー テーブル用 フォーク', 1750], ['シルバー テーブル用 スプーン', 1650], ['シルバー テーブル用 ナイフ', 2250]] },
    cutblack: { name: 'カトラリー ブラック', jpy: 1450, from: true, opt: [['ブラック デザート用 フォーク', 1450], ['ブラック デザート用 スプーン', 1450], ['ブラック デザート用 ナイフ', 1450], ['ブラック テーブル用 フォーク', 1750], ['ブラック テーブル用 スプーン', 1650], ['ブラック テーブル用 ナイフ', 2250]] },
    kera: { name: 'セラミックカトラリースタンド', jpy: 13200, opt: [['ベジュー', 13200], ['グレー', 13200]], sum: '100mm X 150mm（差し込み口の内径 86mm）, 陶器' },
    recycle: { name: 'ゴミ箱ホルダー', jpy: 6050 },
    basket: { name: 'ステンレスランドリーバスケット', jpy: 22550, sum: 'トレー 405 X 346 X 105mm（キャスター含む）/ バスケット（大）400 X 300 X 450mm / バスケット（小）300 X 150 X 300mm, 18-8 stainless steel' }
  };
  /* Japanese detail pages (일본상페 from the partner's Drive, 12/15). Products not listed here keep the Korean pages for now */
  /* @@JA-DETAIL-START (generated by tools/build-ja-detail.py, do not edit by hand) */
  var JD = {
    amulti: ['img/p-ja/amulti/d01.jpg', 'img/p-ja/amulti/d02.jpg', 'img/p-ja/amulti/d03.jpg', 'img/p-ja/amulti/d04.jpg', 'img/p-ja/amulti/d05.jpg', 'img/p-ja/amulti/d06.gif', 'img/p-ja/amulti/d07.gif', 'img/p-ja/amulti/d08.jpg', 'img/p-ja/amulti/d09.jpg', 'img/p-ja/amulti/d10.jpg', 'img/p-ja/amulti/d11.jpg'],
    arack: ['img/p-ja/arack/d01.jpg', 'img/p-ja/arack/d02.jpg', 'img/p-ja/arack/d03.jpg', 'img/p-ja/arack/d04.jpg', 'img/p-ja/arack/d05.jpg', 'img/p-ja/arack/d06.jpg', 'img/p-ja/arack/d07.jpg', 'img/p-ja/arack/d08.jpg', 'img/p-ja/arack/d09.jpg', 'img/p-ja/arack/d10.jpg', 'img/p-ja/arack/d11.jpg'],
    basket: ['img/p-ja/basket/d01.jpg', 'img/p-ja/basket/d02.jpg', 'img/p-ja/basket/d03.jpg'],
    bin2: ['img/p-ja/bin/d01.jpg', 'img/p-ja/bin/d02.jpg', 'img/p-ja/bin/d03.jpg'],
    bin3: ['img/p-ja/bin/d01.jpg', 'img/p-ja/bin/d02.jpg', 'img/p-ja/bin/d03.jpg'],
    bmulti: ['img/p-ja/bmulti/d01.jpg', 'img/p-ja/bmulti/d02.jpg', 'img/p-ja/bmulti/d03.jpg', 'img/p-ja/bmulti/d04.jpg', 'img/p-ja/bmulti/d05.jpg', 'img/p-ja/bmulti/d06.jpg'],
    brack: ['img/p-ja/brack/d01.jpg', 'img/p-ja/brack/d02.jpg', 'img/p-ja/brack/d03.jpg', 'img/p-ja/brack/d04.jpg', 'img/p-ja/brack/d05.jpg', 'img/p-ja/brack/d06.jpg', 'img/p-ja/brack/d07.jpg'],
    cupboard: ['img/p-ja/cupboard/d01.jpg', 'img/p-ja/cupboard/d02.jpg', 'img/p-ja/cupboard/d03.jpg', 'img/p-ja/cupboard/d04.jpg', 'img/p-ja/cupboard/d05.jpg'],
    cutblack: ['img/p-ja/cutlery/d01.jpg', 'img/p-ja/cutlery/d02.jpg', 'img/p-ja/cutlery/d03.jpg', 'img/p-ja/cutlery/d04.jpg', 'img/p-ja/cutlery/d05.jpg', 'img/p-ja/cutlery/d06.jpg'],
    cutmatt: ['img/p-ja/cutlery/d01.jpg', 'img/p-ja/cutlery/d02.jpg', 'img/p-ja/cutlery/d03.jpg', 'img/p-ja/cutlery/d04.jpg', 'img/p-ja/cutlery/d05.jpg', 'img/p-ja/cutlery/d06.jpg'],
    dishtub: ['img/p-ja/dishtub/d01.jpg', 'img/p-ja/dishtub/d02.jpg', 'img/p-ja/dishtub/d03.jpg', 'img/p-ja/dishtub/d04.jpg', 'img/p-ja/dishtub/d05.jpg', 'img/p-ja/dishtub/d06.jpg', 'img/p-ja/dishtub/d07.jpg', 'img/p-ja/dishtub/d08.jpg', 'img/p-ja/dishtub/d09.jpg'],
    emboss: ['img/p-ja/emboss/d01.jpg', 'img/p-ja/emboss/d02.jpg', 'img/p-ja/emboss/d03.jpg', 'img/p-ja/emboss/d04.jpg', 'img/p-ja/emboss/d05.jpg', 'img/p-ja/emboss/d06.jpg', 'img/p-ja/emboss/d07.jpg', 'img/p-ja/emboss/d08.jpg', 'img/p-ja/emboss/d09.jpg'],
    grid: ['img/p-ja/grid/d01.jpg', 'img/p-ja/grid/d02.jpg', 'img/p-ja/grid/d03.jpg'],
    mixbowl: ['img/p-ja/mixbowl/d01.jpg', 'img/p-ja/mixbowl/d02.jpg', 'img/p-ja/mixbowl/d03.jpg', 'img/p-ja/mixbowl/d04.jpg'],
    recycle: ['img/p-ja/recycle/d01.jpg', 'img/p-ja/recycle/d02.jpg', 'img/p-ja/recycle/d03.jpg'],
    rice: ['img/p-ja/rice/d01.jpg', 'img/p-ja/rice/d02.jpg', 'img/p-ja/rice/d03.jpg', 'img/p-ja/rice/d04.jpg', 'img/p-ja/rice/d05.jpg', 'img/p-ja/rice/d06.jpg', 'img/p-ja/rice/d07.jpg', 'img/p-ja/rice/d08.jpg', 'img/p-ja/rice/d09.jpg'],
    scissors: ['img/p-ja/scissors/d01.jpg', 'img/p-ja/scissors/d02.jpg', 'img/p-ja/scissors/d03.jpg', 'img/p-ja/scissors/d04.jpg', 'img/p-ja/scissors/d05.jpg'],
    sinkrack: ['img/p-ja/sinkrack/d01.jpg', 'img/p-ja/sinkrack/d02.jpg', 'img/p-ja/sinkrack/d03.jpg', 'img/p-ja/sinkrack/d04.jpg', 'img/p-ja/sinkrack/d05.jpg'],
    spoon: ['img/p-ja/spoon/d01.jpg', 'img/p-ja/spoon/d02.jpg', 'img/p-ja/spoon/d03.jpg', 'img/p-ja/spoon/d04.jpg'],
    tgrid: ['img/p-ja/tgrid/d01.jpg', 'img/p-ja/tgrid/d02.jpg', 'img/p-ja/tgrid/d03.jpg', 'img/p-ja/tgrid/d04.jpg', 'img/p-ja/tgrid/d05.jpg'],
    tissue: ['img/p-ja/tissue/d01.jpg', 'img/p-ja/tissue/d02.jpg', 'img/p-ja/tissue/d03.jpg', 'img/p-ja/tissue/d04.jpg', 'img/p-ja/tissue/d05.jpg', 'img/p-ja/tissue/d06.jpg', 'img/p-ja/tissue/d07.jpg', 'img/p-ja/tissue/d08.jpg'],
    tooth: ['img/p-ja/tooth/d01.jpg', 'img/p-ja/tooth/d02.jpg', 'img/p-ja/tooth/d03.jpg', 'img/p-ja/tooth/d04.jpg'],
    tray: ['img/p-ja/tray/d01.jpg', 'img/p-ja/tray/d02.jpg', 'img/p-ja/tray/d03.jpg', 'img/p-ja/tray/d04.jpg', 'img/p-ja/tray/d05.jpg', 'img/p-ja/tray/d06.jpg'],
    vat: ['img/p-ja/vat/d01.jpg', 'img/p-ja/vat/d02.jpg', 'img/p-ja/vat/d03.jpg', 'img/p-ja/vat/d04.jpg', 'img/p-ja/vat/d05.jpg', 'img/p-ja/vat/d06.jpg', 'img/p-ja/vat/d07.jpg', 'img/p-ja/vat/d08.jpg', 'img/p-ja/vat/d09.jpg', 'img/p-ja/vat/d10.jpg', 'img/p-ja/vat/d11.jpg', 'img/p-ja/vat/d12.jpg', 'img/p-ja/vat/d13.jpg'],
    warmround: ['img/p-ja/warm/d01.jpg', 'img/p-ja/warm/d02.jpg', 'img/p-ja/warm/d03.jpg', 'img/p-ja/warm/d04.jpg', 'img/p-ja/warm/d05.jpg', 'img/p-ja/warm/d06.jpg'],
    warmsq: ['img/p-ja/warm/d01.jpg', 'img/p-ja/warm/d02.jpg', 'img/p-ja/warm/d03.jpg', 'img/p-ja/warm/d04.jpg', 'img/p-ja/warm/d05.jpg', 'img/p-ja/warm/d06.jpg'],
    woven: ['img/p-ja/woven/d01.jpg', 'img/p-ja/woven/d02.jpg']
  };
  /* @@JA-DETAIL-END */
  var PA = window.VATYA_PRODUCTS || [];
  for (var i = PA.length - 1; i >= 0; i--) {
    var p = PA[i], m = PR[p.id];
    if (!m || m.hide) { PA.splice(i, 1); continue; }   /* no yen price -> not on the Japanese site */
    p.name = m.name; if (m.sum) p.sum = m.sum;
    var lo = m.opt ? Math.min.apply(null, m.opt.map(function (o) { return o[1]; })) : m.jpy;
    p.price = m.from ? lo : (m.jpy || lo); p.from = !!m.from; p.sale = 0;
    p.opts = m.opt ? m.opt.map(function (o) { return { label: o[0], price: o[1] }; }) : null;
    p.base = m.jpy || lo;
    if (JD[p.id]) p.detail = JD[p.id].slice();
    p.spec = { '仕様': p.sum };
  }

  /* designers: lead = short intro (main slide + top of the designer page), body = long intro */
  over(window.VATYA_DESIGNERS, {
    anna: {
      lead: 'ウィーンを拠点に活動するデザイナー。オブジェクトデザインと彫刻の境界を行き来しながら、物質文化とクラフトの関係を探求しています。2026年、VATYAとのコラボレーションで計量カップを発表しました。'
    },
    beformative: {
      lead: 'デザイナーのキム・イェジンとイ・ギヨンが率いる、ソウル拠点のデザインスタジオ。暮らしに寄り添うリビングプロダクトを手がけ、2021年からVATYAとともにさまざまな製品デザインやプロジェクトを進めてきました。',
      body: '「BE FORMATIVE」は、イ・ギヨンとキム・イェジンが2020年に設立した、プロダクトを軸とするデザインスタジオです。\n家具、空間、プロダクト、照明など、産業と工芸が交わる領域で幅広くデザイン活動を展開しており、主に日常や伝統から着想を得ています。\nVATYAの数多くの製品をデザインしているほか、ブランディングや空間づくりでも協業しています。'
    },
    biggame: {
      lead: 'BIG-GAMEは、2004年にAugustin Scott de Martinville、Elric Petit、Grégoire Jeanmonodの3人が設立した、スイス拠点のデザインスタジオ。2026年、VATYAとのコラボレーションでキッチンばさみ「Ladybird」を発表しました。'
    },
    kerapiece: {
      lead: 'KERAPIECE（ケラピース）の陶芸家チュ・ユンジョンは、日常のものを幾何学的なフォルムで捉え直し、独創的なデザインピースへと仕立てます。VATYAとのコラボレーションでは、ケラピースならではの自然で味わいのある質感を生かしたカトラリースタンドをデザインしました。',
      body: 'ケラピースは、日常の中で目にするものの形を図形に置き換え、リビングデザインのオブジェとして制作しています。削ぎ落とした図形のフォルムに、ケラピース独自の土で自然な質感を添えています。\n\n#テーブルウェア、#デスクインテリア、#グリーンインテリア をキーワードに、日々の暮らしで役立つアイテムを作り、多くの人と分かち合いたいと考えています。'
    },
    livia: {
      lead: 'どこか親しみがありながら、新鮮な物語を宿すプロダクト、家具、空間をデザインしています。ロンドンを拠点に活動し、2025年にVATYAとともにウーブンバスケットを発表しました。',
      body: 'Livia Lauberは、親しみやすさと独創的なストーリーをあわせ持つプロダクト、家具、空間をデザインしています。\n機能性やクラフトマンシップ、製作プロセスを探求し、そこから個性あるオブジェや空間を生み出しています。\nMartino GamperやTom Dixonといった著名デザイナーとの協業経験を持ち、ロンドン・デザイン・フェスティバルやICFFニューヨークでは展示の企画・デザインを手がけました。'
    },
    maarten: {
      lead: 'ミニマルでエレガントな作風で知られる、アイントホーフェン拠点のプロダクトデザイナー。VATYAは、彼の繊細で洗練されたプロダクトを継続して紹介しています。',
      body: 'オランダのデザイナー、マールテン・バプティストは、シンプルで機能的、そして遊び心のあるものをデザインしています。入念な準備を重ね、製品が世に出たあとも品質が保たれるよう努めています。\n彼が目指すのは、つくられる過程が見えるものをデザインすること。最小限の手数で、実際に使える機能的で再現性のあるものづくりに取り組んでいます。\n\n経歴\n\nダッチ・デザイン・ウィーク、ICFFニューヨーク、モスクワ・デザイン・ウィーク、100% Design Tokyoなど、国際的なデザインイベントに参加し、作品は世界各地で展示されています。サンフランシスコ近代美術館とニューヨークのクーパー・ヒューイット国立デザイン博物館のパーマネントコレクションに収蔵されており、2010年にはシングルソファでレッド・ドット・デザイン賞を受賞しました。'
    },
    shim: {
      lead: '2018年からソウルを拠点に、家具と空間デザインのプロジェクトを手がけています。独自のデザイン言語をもとに、VATYAとともに「Pinch Series（ピンチシリーズ）」をデザインしました。',
      body: 'シム・スンヨンは2018年からソウルを拠点に、家具と空間デザインのプロジェクトを手がけてきました。素材が本来持つ慣性を超えて新しい造形の魅力を見いだし、それを立体物として磨き上げて表現することに力を注いでいます。\n\nスタジオのすべての仕事は、プロジェクトごとの文脈と戦略に合わせて最適な素材を選び、細部まで丁寧に検討したうえで、プロダクト、家具、空間デザイン、デザイン戦略など、さまざまなかたちで提供されます。多様な素材と技法を自在に用いて機能性と素材の特性のバランスを探るとともに、手仕事による工芸的な技法を現代的に再解釈する実験的なアプローチを通じて、同時代の表現の幅を広げようとしています。'
    },
    nearshore: {
      lead: '弘益大学デザインコンバージェンス学部出身のチーム。ソウルデザインウィーク2025にて、若手デザイナーとブランドの協業プロジェクトとして分別ゴミ箱を発表しました。',
      body: 'デザインスタジオNEARSHOREは、弘益大学出身のイ・スンミン、チェ・ユンヒョク、ムン・スヒョク、キム・ジョンヒョン、チャン・ユナの5人のデザイナーによるチームです。\n\nNEARSHOREは、リサーチと実体験、そして制作の過程で生まれる試行錯誤を、デザインの大切な要素と捉えています。完成した成果物だけでなく、そこに至るまでに積み重ねたプロセスや文脈もまた、結果の一部だと考えています。さまざまな産業への理解をもとに、家具、プロダクト、グラフィック、空間など特定の分野にとらわれない活動を展開し、領域の境界をしなやかに行き来しながら新しい可能性を探っています。'
    },
    polaathome: {
      body: 'POLA AT HOME（ポーラアットホーム）は、2012年に誕生した韓国のテーブルウェアブランド。オンラインストアのほか、ソウル・聖水洞（ソンスドン）に実店舗を構えています。\n\n代表作は、2016年に発売したオリジナルテーブルウェア「LIMシリーズ」。マットでありながらなめらかで上質な質感と、長く使っても飽きのこないカラー展開で、いまも多くの食卓で愛され続けています。\n\nすべての器を自社でデザインし、韓国国内で生産。お客様とともに使うなかで見つかった不便な点を、こつこつと改善し続けています。\n安らぎとぬくもりをくれる家での暮らしが、もっと楽しく、もっとおいしくなるように。\nいつまでもそばにあるブランドでありたいと願っています。\n\n店舗：ソウル特別市 城東区 聖水一路10キル 11 1階 POLA AT HOME'
    },
    uncommonhouse: {
      body: '娘と父がともに作り上げるUNCOMMON HOUSE（アンコモンハウス）は、家具職人の父の背中を見て育った代表の「家」から始まったブランドです。\n韓国国内の自社工房で手がける家具を軸に、家がもっと長く過ごしたい場所になるよう、日常を美しく満たすリビングアイテムを自らデザイン・製作し、紹介しています。\n\n父が長年培ってきた家具づくりの技と、娘の若々しくトレンド感のあるデザインが出会い、暮らしに長く寄り添い、次の世代へ受け継いでいける「ありふれていない」家具を生み出し続けています。\n\nMADE IN KOREA / SINCE 1981 / RENEW 2017'
    }
  });

  /* journal */
  over(window.VATYA_JOURNAL_CATS, { all: { name: 'すべて' }, project: { name: 'プロジェクト' }, news: { name: 'お知らせ' }, event: { name: 'イベント' } });
  over(window.VATYA_JOURNAL, {
    '184': { title: 'VATYA リーフレット', summary: 'VATYAのストーリーと製品を、リーフレットでご覧いただけます。', body: ['VATYAのストーリーと製品を、リーフレットでご覧いただけます。'] }
  });
})();
