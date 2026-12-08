/* VATYA designers (2026-11-27) — same structure as vatya.co.kr/designer?cate_no=45 (logo tiles → designer page).
   lead = 대표님 자료 'Designers_with_VATYA.docx' (한국어), body = 기존 vatya.co.kr 디자이너 소개글 (원문 그대로).
   logo/hover = vatya.co.kr 로고 타일. 기존몰에 없던 두 팀은 업체 전달 로고를 같은 규격(800x1000, 검정 / 파랑 바탕 흰색)으로 만듦:
   BIG-GAME = logo big-game.ai(12/04), Anna Zimmermann = 투명 PNG(12/08, 원본은 디자이너소개\Anna Zimmermann\logo anna zimmermann.png)
   photos = 대표님 자료 디자이너소개 폴더. 사진이 없는 팀은 함께 만든 제품 사진(products 의 gallery)으로 채움
   order (11/30 업체): 디자이너 8명 = Designers_with_VATYA.docx 순서, 그 뒤 브랜드(brand: true) 폴라앳홈 → 언커먼하우스. 케라피스 사진 = 11/30 업체 전달 작가 사진 */
window.VATYA_DESIGNERS = [
  { id: 'anna', name: 'ANNA ZIMMERMANN', place: 'Austria', site: 'annazimmermann.eu', logo: 'anna-logo.png', hover: 'anna-hover.png',
    lead: '비엔나를 기반으로 활동하는 디자이너입니다. 오브젝트 디자인과 조각의 경계를 넘나들며 물질문화와 공예의 관계를 탐구합니다. 2026년 밧드야와 협업하여 계량컵을 출시했습니다.',
    body: '', photos: ['anna-1.jpg'], products: [] },
  { id: 'beformative', name: 'BE FORMATIVE', place: 'Korea', site: 'be-formative.com', logo: 'beformative-logo.png', hover: 'beformative-hover.jpg',
    lead: '디자이너 김예진, 이기용이 이끄는 서울 기반의 디자인 스튜디오입니다. 일상과 밀접하게 연결된 리빙 제품을 디자인하며, 2021년부터 밧드야와 함께 다양한 제품 디자인과 프로젝트를 진행해 왔습니다.',
    body: '‘BE FORMATIVE’는 이기용, 김예진 디자이너가 2020년도에 설립한 제품 기반의 디자인 스튜디오입니다.\n가구, 공간, 제품, 조명 등 산업과 공예가 만나는 접점에서 다양한 디자인 활동을 전개하고 있으며, 주로 일상과 전통에서 영감을 받아 디자인을 전개하고 있습니다.\n‘BE FORMATIVE’는 밧드야의 여러 제품을 디자인하고 있으며 브랜딩, 공간등의 영역도 함께 협업 하고있습니다.',
    photos: ['beformative-1.jpg', 'beformative-2.jpg'], products: ['basket'] },
  { id: 'biggame', name: 'BIG-GAME', place: 'Switzerland', site: 'big-game.ch', logo: 'biggame-logo.png', hover: 'biggame-hover.png',
    lead: 'BIG-GAME은 2004년 Augustin Scott de Martinville, Elric Petit, Grégoire Jeanmonod가 설립한 스위스 기반의 디자인 스튜디오입니다. 2026년 밧드야와 협업하여 Ladybird 가위를 출시했습니다.',
    body: '', photos: ['biggame-1.jpg', 'biggame-2.jpg'], products: ['scissors'] },
  { id: 'kerapiece', name: 'KERAPIECE', place: 'Korea', site: '@yunjung731', logo: 'kerapiece-logo.jpg', hover: 'kerapiece-hover.jpg',
    lead: '케라피스의 도예가 주윤정은 일상의 사물을 기하학적 형태로 재해석하여 독창적인 디자인 피스로 만들어 냅니다. 밧드야와 협업하여 케라피스 특유의 자연스럽고 개성 있는 질감을 담은 커트러리 홀더를 디자인했습니다.',
    body: '케라피스는 일상에서 발견할 수 있는 사물의 형태를 도형으로 변형하여 리빙 디자인 오브제로 제작하고 있습니다. 정제된 형태인 도형에 케라피스만의 흙을 사용하여 자연스러운 질감을 더합니다.\n\n#테이블웨어, #데스크테리어, #플랜테리어의 키워드를 가지고 일상에서 쓰임이 있는 아이템을 만들어 다른 이들과 향유하고자 합니다.',
    photos: ['kerapiece-1.jpg'], products: ['kera'] },
  { id: 'livia', name: 'LIVIA LAUBER', place: 'UK', site: 'livialauber.com', logo: 'livia-logo.jpg', hover: 'livia-hover.jpg',
    lead: '익숙하면서도 색다른 이야기를 담은 제품, 가구, 공간을 디자인합니다. 런던을 기반으로 활동하며, 2025년 밧드야와 함께 우븐 바스켓을 출시했습니다.',
    body: 'Livia Lauber는 친숙하면서도 독창적인 스토리가 담긴 제품, 가국, 공간을 디자인합니다.\n기능성, 장인 정신, 제작 공정을 탐구하며 이를 통해 개성을 지닌 오브제와 공간을 디자인하고 있습니다.\nMartino Gamper과 Tom Dixon과 같은 유명 디자이너들과 협업한 경험이 있고, 런던 디자인 페스티벌과 ICFF 뉴욕에서 전시를 기획하고 디자인하였습니다.',
    photos: ['livia-1.jpg', 'livia-2.jpg', 'livia-3.jpg'], products: ['woven'] },
  { id: 'maarten', name: 'MAARTEN BAPTIST', place: 'Netherlands', site: 'maartenbaptist.com', logo: 'maarten-logo.png', hover: 'maarten-hover.jpg',
    lead: '미니멀하고 우아한 스타일을 지닌 아인트호벤 기반의 프로덕트 디자이너입니다. 밧드야는 그의 섬세하고 정제된 디자인 제품들을 꾸준히 소개해 왔습니다.',
    body: '네덜란드 디자이너인 마틴 밥티스트는 간단하며 기능적이고, 장난기 많은 물건들을 디자인합니다. 세심한 주의를 기울여 준비를 하고, 제품을 생산한 후에도 그들의 품질이 지속될 수 있도록 노력합니다.\n그의 주된 목표는 생산 과정이 보이는 물체를 디자인하는 것이다. 최소한의 개입으로, 그는 실제로 사용될 수 있는 기능적이고 재현 가능한 물체를 만들려고 노력합니다.\n\n배경\n\n마틴 밥티스트는 네덜란드 디자인 위크, ICFF 뉴욕, 모스크바 디자인 위크, 100% 디자인 도쿄와 같은 국제 디자인 행사에 참여하고 있으며 그의 작품은 전 세계에 전시되어 있습니다. 그의 제품은 MOMA 샌프란시스코와 쿠퍼 휴이트 뉴욕의 영구 컬렉션에 있으며 2010년에는 싱글 소파로 레드닷상을 수상했습니다.',
    photos: ['maarten-1.jpg', 'maarten-2.jpg'], products: ['cutmatt', 'cutblack'] },
  { id: 'shim', name: 'SHIM SEUNGYEON', place: 'Korea', site: 'shimseungyeon.com', logo: 'shim-logo.png', hover: 'shim-hover.png',
    lead: '2018년부터 서울을 기반으로 가구 및 공간 디자인 프로젝트를 진행해 왔습니다. 자신만의 독창적인 디자인 언어를 바탕으로 밧드야와 함께 핀치 시리즈(Pinch Series)를 디자인했습니다.',
    body: '심승연은 2018년부터 서울을 기반으로 가구와 공간 디자인 프로젝트를 진행해 왔습니다. 그는 재료 본연의 관성을 넘어 새로운 조형적 매력을 발견하고, 이를 삼차원 사물로 정제해 표현하는 데 집중합니다.\n\n스튜디오의 모든 작업은 각 프로젝트의 고유한 맥락과 전략에 맞춰 적절한 재료를 선정하고 세심한 디테일을 고려하며, 제품과 가구, 공간 디자인, 디자인 전략 등 다양한 형태로 제공합니다. 다양한 재료와 기법을 창의적으로 사용해 기능성과 재료의 특성 사이의 균형을 찾는 작업은 물론, 손으로 이루어지는 공예적 기법을 현대적으로 재해석하는 실험적 접근을 통해 동시대적 표현의 영역을 넓히고자 합니다.',
    photos: ['shim-1.jpg'], products: ['tooth'] },
  { id: 'nearshore', name: 'NEARSHORE', place: 'Korea', site: '', logo: 'nearshore-logo.png', hover: 'nearshore-hover.png',
    lead: '홍익대학교 디자인컨버전스학부 출신의 팀으로, 서울디자인위크 2025에서 젊은 디자이너와 브랜드의 협업을 통해 분리수거함을 출시했습니다.',
    body: '디자인 스튜디오 NEARSHORE는 홍익대학교 출신의 이승민, 최윤혁, 문수혁, 김정현, 장윤아 디자이너로 구성된 팀입니다.\n\nNEARSHORE는 리서치와 실제적인 경험, 그리고 작업 과정에서 발생하는 시행착오를 디자인의 중요한 요소로 바라봅니다. 완성된 결과물뿐만 아니라, 그것이 만들어지기까지 축적된 과정과 맥락 역시 결과의 일부라고 생각합니다. 다양한 산업에 대한 이해를 바탕으로 가구, 제품, 그래픽, 공간 등 특정 분야에 한정되지 않는 작업을 전개하며, 각 영역의 경계를 유연하게 넘나들며 새로운 가능성을 탐구합니다.',
    photos: ['nearshore-1.jpg'], products: ['recycle'] },
  { id: 'polaathome', brand: true, name: 'POLA AT HOME', place: 'Korea', site: '', logo: 'polaathome-logo.jpg', hover: 'polaathome-hover.jpg',
    lead: '',
    body: '폴라앳홈은 2012년 론칭된 국내 테이블웨어 브랜드로, 온라인쇼핑몰과 함께\n성수동에 오프라인매장을 함께 운영하고 있습니다.\n\n대표적인 자체제작 테이블웨어로는 2016년 출시된 ‘ LIM 시리즈’가 있으며,\n매트하지만 부드러워 고급스러운 질감과 오래 사용해도 질리지 않는 컬러구성으로 지금까지 많은\n분들의 테이블 위에서 꾸준한 사랑을 받고 있습니다.\n\n폴라앳홈은 모든 그릇을 직접 디자인하고 국내에서 생산하며 고객과 함께 사용하는 과정에서 불편사항을 꾸준히 개선합니다.\n우리에게 안정감과 따뜻함을 주는 집에서의 생활이 더욱 즐겁고 맛있어질 수 있도록,\n곁에 오래도록 머무는 브랜드로 남고 싶습니다.\n\n매장 : 서울 성동구 성수일로10길 11, 1층 폴라앳홈',
    photos: ['polaathome-1.jpg', 'polaathome-2.jpg', 'polaathome-3.jpg'], products: ['warmround'] },
  { id: 'uncommonhouse', brand: true, name: 'UNCOMMON HOUSE', place: 'Korea', site: '', logo: 'uncommonhouse-logo.jpg', hover: 'uncommonhouse-hover.jpg',
    lead: '',
    body: '딸과 아버지가 함께 만들어 가는 언커먼 하우스는 가구 하는 아버지를 보고 자라온 대표자의 ‘집’에서부터 시작된 브랜드입니다.\n국내 자가 제작소에서 직접 만들어내는 가구를 기반으로 집이 보다 머물고 싶은 곳으로 여겨지도록 일상을 아름답게 채워주는 다양한 리빙 분야의 물건들을 직접 디자인 / 제작하고 소개합니다.\n\n아버지의 오랜 가구 제작 노하우와 딸의 젊고 트렌디한 디자인이 만나 오랜 기간 생활 속에 함께하며, 대물림 할 수 있는, 흔하지 않은 가구들로 채워나가고 있습니다.\n\nMADE IN KOREA / SINCE 1981 / RENEW 2017',
    photos: [], products: ['tissue'] }
];
