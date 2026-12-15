/* VATYA shop - Japanese layer (2026-12-01). Loaded only by ja/*.html, after products.js / journal.js / designers.js and before vatya.js.
   - VATYA_BASE: ja pages live one folder down, shared img paths get this prefix (see vatya.js)
   - VATYA_T: UI strings that vatya.js writes into the page (key = the Korean original)
   - the blocks below overwrite names / descriptions of the shared data with Japanese (by id, so a new product without an entry simply stays as is)
   brand name is kept as "VATYA" (official katakana reading not confirmed). prices stay in KRW (₩) until JPY prices are decided.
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
  '3,000원 (5만원 이상 무료)': '₩3,000（₩50,000以上のご購入で送料無料）',
  '상세': '商品詳細',
  '구성': '仕様'
};

(function () {
  function over(list, map) { (list || []).forEach(function (x) { var m = map[x.id]; if (m) for (var k in m) x[k] = m[k]; }); }

  over(window.VATYA_CATS, {
    all: { name: 'すべての商品' }, standard: { name: 'スタンダードシリーズ' }, rack: { name: '水切りラック' }, kitchen: { name: 'キッチン用品' },
    table: { name: 'テーブルウェア' }, designer: { name: 'デザイナーズアイテム' }, set: { name: 'セット商品' }, bgrade: { name: 'アウトレット' }
  });

  /* products: name, and sum only where the original has Korean text (pure size / material lines are shared) */
  var PR = {
    apole450: { name: 'スタンダード Aポール 450mm', sum: '480mm ~ 575mm（Aポール450mmの場合）, 18-8 stainless steel, 19.1Ø' },
    apole550: { name: 'スタンダード Aポール 550mm・650mm' },
    rack450: { name: 'スタンダード 水切りラック 450mm', sum: '710mm X 220mm X 480mm ~ 575mm（Aポール450mmの場合）, 18-8 stainless steel, 1.2T, 19.1Ø' },
    rack550: { name: 'スタンダード 水切りラック 550mm・650mm' },
    holders: { name: 'スマホスタンド・角型ホルダー・ふきん&ゴム手袋ハンガー', sum: 'スマホスタンド ₩30,000・角型ホルダー ₩35,000・ふきん&ゴム手袋ハンガー ₩25,000, 18-8 stainless steel, 1.2T' },
    compact: { name: 'コンパクト 水切りラック' },
    emboss: { name: 'エンボス 水切りラック' },
    arack: { name: 'A型 水切りラック' },
    brack: { name: 'B型 水切りラック' },
    amulti: { name: 'A型 マルチラック' },
    bmulti: { name: 'B型 マルチラック' },
    spoon: { name: '縦型 カトラリースタンド' },
    cupboard: { name: 'コップ&まな板ホルダー' },
    kitchenrack: { name: 'キッチンラック' },
    sinkrack: { name: 'シンクラック' },
    hook: { name: 'フックバスケット' },
    bin2: { name: '生ごみ入れ 2L' },
    bin3: { name: '生ごみ入れ 3L' },
    scissors: { name: 'VATYA レディバード ステンレスキッチンばさみ', sum: '細かな刃で刃先までムラなく切れ、さまざまな食材をひと切りですっきりカットできるキッチンばさみ' },
    mixbowl: { name: 'VATYA スタンダード ミキシングボウル', sum: '単品 ₩20,000・3点セット ₩75,000, ステンレス製の多用途ボウル（3サイズ）' },
    dishtub: { name: '洗い桶' },
    grid: { name: 'スタンダード グリッド（バット用）', sum: 'スタンダード バットにぴったり重なる、目の細かいグリッド, 18-8 stainless steel' },
    vat: { name: 'スタンダード バット', sum: 'フタのパターンとチャンバー型の本体が特徴の多用途バット, 18-8 stainless steel' },
    rice: { name: '米びつ' },
    tgrid: { name: '角型・角型ハーフ・丸型 グリッド', sum: '235×235mm ₩10,000・235×120mm ₩9,000・180×180mm ₩9,000, 18-8 stainless steel, 2Ø, 3Ø' },
    tray: { name: 'アンバランス 角型・丸型トレー', sum: '角型 280×250mm ₩20,000・丸型 240×190mm ₩17,000, Aluminium, 1.5T' },
    warmsq: { name: 'ウォームシリーズ 角型' },
    warmround: { name: 'ウォームシリーズ 丸型' },
    tissue: { name: '[VATYA × UNCOMMON HOUSE] ティッシュケース', sum: '273mm X 118mm X 118mm, ステンレス × カラーカバー' },
    woven: { name: 'VATYA ウーブンバスケット', sum: 'Livia Lauberとともに作った、テーブル用バスケットシリーズ' },
    tooth: { name: 'VATYA 歯ブラシスタンド', sum: 'デザイナー、シム・スンヨンによる歯ブラシスタンド（Pinch Series）' },
    cutmatt: { name: 'カトラリー マット' },
    cutblack: { name: 'カトラリー ブラック' },
    kera: { name: '[KERAPIECE × VATYA] 陶器のカトラリースタンド', sum: '100mm X 150mm（差し込み口の内径 86mm）, 陶器' },
    recycle: { name: 'VATYA 分別ゴミ箱' },
    basket: { name: 'ランドリーバスケット', sum: 'トレー 405 X 346 X 105mm（キャスター含む）/ バスケット（大）400 X 300 X 450mm / バスケット（小）300 X 150 X 300mm, 18-8 stainless steel' }
  };
  (window.VATYA_PRODUCTS || []).forEach(function (p) {
    var m = PR[p.id]; if (!m) return;
    p.name = m.name; if (m.sum) p.sum = m.sum;
    p.spec = { '仕様': p.sum };
  });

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
