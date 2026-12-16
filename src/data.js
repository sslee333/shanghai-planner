// The offline collection contains public venue details and dated price notes.
// Pin positions are WGS84. District walks use a named starting landmark.
(() => {
  'use strict';
  const place = data => Object.assign({
    kind: 'place', localName: '', area: '', category: '', description: '', familyNote: '',
    lat: null, lng: null, status: 'candidate', notes: '', sourceUrl: '', sourceLabel: '',
    priceValue: null, priceHigh: null, currency: 'CNY', priceUnit: '', priceNote: '',
    priceSourceUrl: '', priceSourceLabel: '', art: 'urban'
  }, data);
  const entry = (id, placeId, time, title, notes = '') => ({id, placeId, time, title, notes});
  const DIS_TIX = 'https://www.shanghaidisneyresort.com/en/commerce/ticketing-v2/tickets/shdr-theme-park-tickets/ThemePark/booth';
  const QS_QUERY = 'https://qingsustay.com/search-results/?mphb_check_in_date=2026-12-28&mphb_check_out_date=2027-01-01&mphb_adults=2&mphb_children=2';
  const FAMILY_OFFER = 'https://www.shangri-la.com/cn/shanghai/kerryhotelpudong/offer-detail/rooms-suites/questers-family-room-launch-offer/?icid=SLIM_20260601_KHPU_REFERRAL_DLP_TACTICAL-GLOBAL_HOTEL-ROOMS-OFFER_FAMEX-2026-SUMMER_SC-NA-NA';
  const MUSEUM = 'https://nao.snhm.org.cn/foreign/cgfw/cgzx.htm';

  window.TRIP_SEED = {
    version: 1,
    places: [
      place({
        id: 'h-qingsu', kind: 'hotel', name: '칭쑤 상하이 패밀리 인', localName: '轻宿（上海塘桥店）',
        area: '푸동 · 탕차오', category: '가족 아파트', art: 'river', lat: 31.21358, lng: 121.51411,
        description: '탕차오역 인근의 실속형 숙소. 시티뷰 객실의 퀸 침대 두 개를 네 식구가 나눠 쓸 수 있어요.',
        familyNote: '시티뷰 트윈 퀸의 표시 정원은 4명입니다. 같은 날짜에 침실 두 개를 나눠 쓰는 스위트도 4박 2,600위안부터 조회됐어요.',
        sourceUrl: 'https://qingsustay.com/accommodation/city-view-twin-queen-family-room/', sourceLabel: '숙소 공식 객실·침대',
        priceValue: 480, priceUnit: '여행일 4인 · 1박 평균부터',
        priceNote: '12월 16일 공식 재조회에서도 12/28~1/1 성인 2명·어린이 2명 기준 시티뷰 퀸베드 2개 4박 1,920위안(리버뷰 2,200위안 · 디럭스 패밀리 2,400위안 · 2베드룸 스위트 2,600위안)이 동일하게 열려 있습니다. 세금·조식 포함 여부는 결제 단계에서 재확인하세요.',
        priceSourceUrl: QS_QUERY, priceSourceLabel: '공식 사이트에서 같은 날짜·인원 조회'
      }),
      place({
        id: 'h-kerry', kind: 'hotel', name: '케리 호텔 푸동', localName: '上海浦东嘉里大酒店',
        area: '푸동 · 세기공원', category: '패밀리 호텔', art: 'hotel', lat: 31.21527, lng: 121.55959,
        description: '세기공원 옆 호텔. 쇼핑몰과 이어져 있어 추운 날에도 식사와 실내 놀이를 묶기 좋아요.',
        familyNote: '퀘스터스 가족 객실의 8세·5세 동시 투숙 조건을 확인하세요. 놀이공간 이용권은 성인 1명과 아이 1명분입니다.',
        sourceUrl: 'https://www.shangri-la.com/en/shanghai/kerryhotelpudong/rooms-suites/', sourceLabel: '샹그릴라 공식 객실',
        priceValue: 1400, priceUnit: '2박 프로모션 · 1박 환산부터',
        priceNote: '공식 가족 프로모션이 2박 2,800위안부터여서 1박당 1,400위안으로 환산했습니다. 12/28~1/1 잔여 객실, 세금·봉사료와 둘째 아이의 추가 혜택 비용은 미확인입니다.',
        priceSourceUrl: FAMILY_OFFER, priceSourceLabel: '공식 프로모션 조건과 가격'
      }),
      place({
        id: 'h-green', kind: 'hotel', name: '그린 코트 레지던스 시티 센터', localName: '上海黄浦碧云苑服务公寓',
        area: '인민광장', category: '레지던스', art: 'urban', lat: 31.23884, lng: 121.46787,
        description: '도심에서 며칠 지내기에 좋은 주방 딸린 아파트. 난징둥루까지 걸어서 나갈 수 있어요.',
        familyNote: '공식 정원 4명은 침실 2개인 ‘2 Bedroom Deluxe’예요. ‘Family Room’의 공식 정원은 3명입니다.',
        sourceUrl: 'https://www.greencourthm.com/en/huangpubiyun.html', sourceLabel: '호텔 공식 객실·정원',
        priceValue: 1352, priceUnit: '타 날짜 트윈 2실 · 1박 예시',
        priceNote: '부킹닷컴 2026/10/1~2 성인 2명 기준 트윈 1실 676위안(세금·수수료 전)을 2실로 환산했어요. 15% 봉사료를 더한 세전 표시는 1실 777.60위안입니다. 연말 2실 재고·인접 배정과 2베드룸 가격은 미확인입니다. 12/16 트립닷컴에서 12/28~1/1 가족 4인으로 조회 시 이용 가능 객실 없음으로 표시됐으니 공식 사이트·부킹닷컴 재고를 먼저 확인하세요.',
        priceSourceUrl: 'https://www.booking.com/hotel/cn/citadines-shanghai-jinqiao.html?checkin=2026-12-28&checkout=2027-01-01&group_adults=2&group_children=2&age=8&age=5&no_rooms=2&selected_currency=CNY',
        priceSourceLabel: '부킹닷컴에서 가족 조건으로 다시 조회'
      }),
      place({
        id: 'h-toystory', kind: 'hotel', name: '토이 스토리 호텔', localName: '玩具总动员酒店',
        area: '푸동 · 디즈니 리조트', category: '테마 호텔', art: 'disney', lat: 31.14174, lng: 121.64892,
        description: '우디와 버즈 테마의 디즈니 직영 호텔. 디즈니 전날 하루만 묵는 선택지도 비교해 보세요.',
        familyNote: '가든뷰는 퀸 1개 또는 더블 2개, 최대 4명으로 안내합니다. 예약할 때 더블 2개 배정 가능 여부를 확인하세요.',
        sourceUrl: 'https://www.shanghaidisneyresort.com/en/commerce/hotel/intro/toy-story-hotel', sourceLabel: '디즈니 리조트 공식 객실',
        priceValue: 1800, priceUnit: '가든뷰 1실 · 타 날짜 1박',
        priceNote: '공식 예약 화면에 연도 없이 표시된 9/11~9/12 성인 2명·어린이 0명 예시입니다. 조식 제외, 봉사료 15% 별도(합산 2,070위안). 연말의 4인 요금과 파크 입장권은 따로 확인하세요.',
        priceSourceUrl: 'https://central.shanghaidisneyresort.com/commerce/hotel/room-list?hotelCode=SHTSH', priceSourceLabel: '공식 예약 화면·날짜별 요금'
      }),
      place({
        id: 'p-disney', name: '상하이 디즈니랜드', localName: '上海迪士尼乐园', area: '푸동 · 디즈니 리조트',
        category: '테마파크', art: 'disney', lat: 31.14625, lng: 121.65628,
        description: '주토피아와 동화 성을 하루에. 아이들이 가장 기대하는 곳을 하나씩 골라 출발해 보세요.',
        familyNote: '8세와 5세는 만 3~11세 어린이권 대상이에요. 구매 시 등록한 각자의 여권 원본을 챙기고 놀이기구 키 제한도 확인하세요.',
        sourceUrl: DIS_TIX, sourceLabel: '디즈니 공식 날짜별 입장권',
        priceNote: '성인 2명과 어린이 2명 가격은 방문일별로 변동합니다. 공식 달력에서 총액을 확인하세요.'
      }),
      place({
        id: 'p-wukang', name: '우캉루·안푸루 산책', localName: '武康路 · 安福路', area: '쉬후이',
        category: '동네 산책', art: 'urban', lat: 31.20626, lng: 121.43373,
        description: '우캉맨션에서 출발해 오래된 정원주택과 플라타너스 길을 지나 안푸루의 작은 가게로 걸어요.',
        familyNote: '핀은 우캉맨션입니다. 아이들 걸음으로 골목 한두 구간만 걷고, 안푸루에서 간식 시간을 두세요. 주택 안뜰은 생활 공간이에요.',
        sourceUrl: 'https://english.shanghai.gov.cn/en-SpecialtyShoppingAreas/20231217/b15a12afaa1c4fdcbca0f7638b05727b.html', sourceLabel: '상하이시 산책 동네 안내'
      }),
      place({
        id: 'p-era', name: 'ERA 2 상하이 서커스', localName: '上海马戏城 · ERA 时空之旅2', area: '징안 · 다닝',
        category: '공연', art: 'show', lat: 31.28002, lng: 121.44692,
        description: '공중 곡예와 자전거 묘기를 가까이에서 보는 상설 공연. 대사보다 몸짓과 음악이 중심이에요.',
        familyNote: '8세·5세 모두 개별 좌석과 정상가 표가 필요합니다. 오토바이 소리와 조명이 강해요. 소리에 민감하면 짧은 디즈니 공연을 골라도 좋아요.',
        sourceUrl: 'https://www.shcircusworld.com/era-tickets.html', sourceLabel: '예매처 회차·좌석 확인',
        priceValue: 380, priceHigh: 880, priceUnit: '1인 · 좌석 등급별 참고',
        priceNote: '공동 제작사 안내 가격대입니다. 12/31 공연의 실제 시각·잔여석과 네 좌석의 총액은 예매 전에 확인하세요.',
        priceSourceUrl: 'https://en.caeg.cn/202603/16/article_1983358154874095984_13580.html', priceSourceLabel: '공동 제작사 CAEG의 공연·가격 안내'
      }),
      place({
        id: 'p-max', name: '맥스 앤 매치 빈티지', localName: 'Max & Match · 新乐路54号', area: '쉬후이 · 신러루',
        category: '빈티지 쇼핑', art: 'vintage', lat: 31.22000, lng: 121.45194,
        description: '신러루 54번지의 빈티지숍. 스포츠 재킷과 오래된 캐릭터 의류에서 마음에 드는 한 벌을 찾아보세요.',
        familyNote: '두 아이와 각자 아는 캐릭터를 찾아보는 짧은 쇼핑 코스로 좋아요. 입고 품목과 연말 영업시간은 달라질 수 있어요.',
        sourceUrl: 'https://english.shanghai.gov.cn/en-EditorsPick-ShopinShanghai/20250527/2499c34533a446c29e5bc62bd4d21d52.html', sourceLabel: '상하이시 빈티지숍 안내'
      }),
      place({
        id: 'p-duo', name: '둬좌위 세컨드핸드숍', localName: '多抓鱼循环商店 · 安福路300号', area: '쉬후이 · 안푸루',
        category: '빈티지 쇼핑', art: 'vintage', lat: 31.21525, lng: 121.43599,
        description: '민트색 선반이 있는 안푸루 300번지. 2층은 헌책, 3층은 의류라 온 가족이 함께 둘러보기 좋아요.',
        familyNote: '우캉루 산책의 마무리로 넣기 좋아요. 5세가 지치면 책 한 권만 함께 고르고 가까운 곳에서 쉬세요.',
        sourceUrl: 'https://www.duozhuayu.com/posts/1111', sourceLabel: '둬좌위 안푸루점 공식 소식'
      }),
      place({
        id: 'p-frozen', name: '겨울왕국 싱어롱', localName: '冰雪奇缘：欢唱盛会', area: '디즈니 · 판타지랜드',
        category: '공연', art: 'show', lat: 31.14687, lng: 121.65252,
        description: '판타지랜드 실내극장에서 안나와 엘사를 만나는 약 20분짜리 음악 공연이에요.',
        familyNote: '디즈니가 전 연령 관람으로 안내해 5세와 8세가 함께 볼 수 있어요. 전원이 함께 줄을 서고 방문 당일 공식 앱으로 회차를 확인하세요.',
        sourceUrl: 'https://www.shanghaidisneyresort.com/en/experience/entertainment/frozen-sing-along-celebration', sourceLabel: '디즈니 공식 연령·공연 시간'
      }),
      place({
        id: 'p-bund', name: '와이탄 강변 산책로', localName: '外滩 · 陈毅广场', area: '황푸 · 와이탄',
        category: '강변 산책', art: 'bund', lat: 31.24103, lng: 121.48596,
        description: '천이광장 앞 강변에서 푸동의 동방명주를 찾아보세요. 전체를 걷지 않아도 전망이 열려요.',
        familyNote: '강바람이 세거나 아이들이 피곤하면 사진 한 장만 찍고 돌아오세요. 연말에는 현장 통제 안내를 먼저 확인하세요.',
        sourceUrl: 'https://english.shanghai.gov.cn/en-ScenicSpots/20231205/584672cc6d044eabb5f7f6fc9049a19f.html', sourceLabel: '상하이시 와이탄 안내'
      }),
      place({
        id: 'p-museum', name: '상하이 자연박물관', localName: '上海自然博物馆', area: '징안 · 조각공원',
        category: '실내 체험', art: 'museum', lat: 31.23687, lng: 121.45770,
        description: '공룡 골격과 동물 표본을 따라 걷는 실내 나들이. 관람 후 바로 옆 징안 조각공원에서 쉬어 가세요.',
        familyNote: '공룡 전시 한 곳부터 보고, 둘째가 지치면 먼저 나와도 좋아요. 연말 관람일과 어린이 감면 조건은 예매 전에 확인하세요.',
        sourceUrl: MUSEUM, sourceLabel: '박물관 공식 관람 안내',
        priceValue: 30, priceUnit: '성인 1명 · 일반 입장', priceNote: '공식 일반 성인 요금. 어린이 할인·면제는 신장 또는 연령과 증빙 조건을 확인하세요.'
      }),
      place({
        id: 'p-yuyuan', name: '위위안루 동네시장', localName: '愚园公共市集 · 愚园路1088弄48号', area: '창닝 · 위위안루',
        category: '동네 산책', art: 'garden', lat: 31.22370, lng: 121.42630,
        description: '오래된 건물을 손봐 만든 동네시장과 작은 전시 공간. 상점가보다 주민들의 일상을 보고 싶은 날에 좋아요.',
        familyNote: '시장 주변 한 블록만 걷고 간식을 나눠 먹는 대안이에요. 구시가지의 예원(豫园)과는 다른 동네입니다.',
        sourceUrl: 'https://www.shcn.gov.cn/col314/20230118/1229034.html', sourceLabel: '창닝구 공식 시장·주소 안내'
      })
    ],
    days: [
      {date:'2026-12-28',title:'도착 후, 와이탄 한 바퀴',entries:[
        entry('d1-a',null,'','숙소에 짐 풀고 쉬기','항공편과 체크인 시간에 맞춰 정해요. 늦게 도착하면 저녁은 숙소 근처에서 간단히 드세요.'),
        entry('d1-b','p-bund','','여유가 있으면 와이탄 산책','천이광장 앞에서 강 건너 풍경을 보고, 아이들 컨디션에 따라 바로 숙소로 돌아가요.')
      ]},
      {date:'2026-12-29',title:'디즈니랜드에서 보내는 하루',entries:[
        entry('d2-a','p-disney','09:00','디즈니랜드 입장과 주토피아','희망 시작 시각입니다. 실제 개장 시각을 확인하고 성인권 2장과 어린이권 2장을 준비하세요.'),
        entry('d2-b',null,'12:00','점심 먹고 실내에서 쉬기','오후에 즐길 곳은 각자 하나씩만 고르세요.'),
        entry('d2-c','p-frozen','','겨울왕국 싱어롱 한 회','판타지랜드 실내 공연. 오후 회차와 좌석 상황을 앱으로 확인하고 앞뒤 일정을 조정해요.')
      ]},
      {date:'2026-12-30',title:'골목 산책과 빈티지 쇼핑',entries:[
        entry('d3-a','p-wukang','10:30','우캉맨션에서 안푸루까지','느긋하게 출발해 아이들 보폭에 맞춰 걸어요.'),
        entry('d3-b','p-duo','11:30','둬좌위에서 헌책과 옷 구경','가게를 나와 가까운 곳에서 점심을 먹고 넉넉히 쉬세요.'),
        entry('d3-c','p-max','15:00','신러루 빈티지숍 둘러보기','컨디션에 따라 한 가게만 선택해도 충분해요. 걷기 피곤하면 짧게 택시로 이동하세요.')
      ]},
      {date:'2026-12-31',title:'공룡을 만나고 곡예를 보는 날',entries:[
        entry('d4-a','p-museum','10:00','자연박물관 공룡 전시','하나의 전시만 골라 보고 점심을 먹어요. 산책이 더 좋으면 위위안루 동네시장으로 바꿔 보세요.'),
        entry('d4-b',null,'14:00','숙소에서 낮잠과 휴식','저녁 공연을 볼 체력을 남기고, 일찍 식사한 뒤 다닝으로 이동해요.'),
        entry('d4-c','p-era','','ERA 2 서커스 관람 후보','예매 전이에요. 12/31 회차, 소요 시간과 붙어 있는 좌석 네 장을 확인한 후 시간을 입력하세요.')
      ]},
      {date:'2027-01-01',title:'새해 아침, 집으로',entries:[
        entry('d5-a',null,'','아침 식사와 체크아웃','짐과 여권을 챙기고, 비행 시각에 맞춰 출발해요.'),
        entry('d5-b',null,'','공항으로 이동','항공권을 정하면 출발 공항·터미널과 시각을 여기에 입력하세요.')
      ]}
    ]
  };
})();
