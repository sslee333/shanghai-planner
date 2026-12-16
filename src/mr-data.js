// Each rate records its observation date for the stay from 2026-12-28 to 2027-01-01.
// IHG searches use two adults and one room. ALL links declare the searched party explicitly.
// Geographic pins use WGS84, with local map points converted where required.
(() => {
  'use strict';
  const url = (label, url) => ({label, url});
  const accor = id => 'https://all.accor.com/hotel/' + id + '/index.en.shtml';
  const check = (id,composition='2-8-5') => 'https://all.accor.com/booking/en/accor/hotel/' + id + '?dateIn=2026-12-28&nights=4&compositions='+composition;
  const rules = 'https://all.accor.com/a/ko/loyalty-program/legal/terms-and-conditions.html';
  const conversion = 'https://all.accor.com/a/ko/loyalty-program/partners/conditions/hyundaiamex.html';
  const family = 'https://all.accor.com/a/en/offers/family-offer.html';
  const hyundai = 'https://www.hyundaicard.com/docfiles/resources/pc/html/carDtl/AMGRE2_PC.html';
  const news = 'https://www.hyundaimotorgroup.com/ko/news/CONT0000000000135169';
  const ratioGuide = 'https://jjanstay.com/amex-mr-transfer/';
  const portal = 'https://www.myamexrewards.com/';
  const igRules = 'https://www.ihg.com/content/us/en/customer-care/main/planning/redeem-points';
  const ihgSite = (brand,code) => 'https://www.ihg.com/'+brand+'/hotels/us/en/shanghai/'+code.toLowerCase()+'/hoteldetail';
  const ihgTracker = (code,display) => 'https://www.ihgpointsfinder.com/#/hotel/'+code+'?month=2026-12&currency=CNY&city=Shanghai&name='+encodeURIComponent(display)+'&program=ihg&hStay=2026-12-28,2027-01-01';
  const ihgBook = code => 'https://www.ihg.com/hotels/us/en/find-hotels/select-roomrate?qDest=Shanghai%2C%20China&qPt=POINTS&qCiD=28&qCiMy=112026&qCoD=1&qCoMy=002027&qAdlt=2&qChld=0&qRms=1&qAAR=IVANI&qSlH='+code+'&ratePreference=IVANI';
  const ihgLinks = (brand,code,name) => [url('IHG 공식 보상숙박 조회 · 성인 2명',ihgBook(code)),url('4박 포인트·현금 조회 · 독립 비교 사이트',ihgTracker(code,name)),url('IHG 공식 객실 안내',ihgSite(brand,code)+'/rooms')];
  const starCity = 'https://cmp.whlyj.sh.gov.cn/CMP/ps03_init.ac';
  const starPutuo = 'https://english.shpt.gov.cn/living/hotels/';
  const cityGrade = note => ({level:5,sourceLabel:'상하이시 문화관광국 숙박 명부',sourceUrl:starCity,note});
  const putuoGrade = note => ({level:5,sourceLabel:'상하이 푸퉈구 정부 숙소 안내',sourceUrl:starPutuo,note});
  const bank = 'https://bankmeister.com/korea/reward/mrhyundai';
  const base = options => {
    const quote = options.mr?.cashQuote;
    const reference = quote ? {
      priceValue:quote.value, currency:quote.currency, priceUnit:quote.unit,
      priceNote:quote.note, priceSourceUrl:quote.sourceUrl, priceSourceLabel:quote.sourceLabel
    } : {};
    return Object.assign({
      kind:'hotel', localName:'', area:'', category:'', description:'', familyNote:'', lat:null, lng:null,
      status:'candidate', notes:'', sourceUrl:'', sourceLabel:'', priceValue:null, priceHigh:null,
      currency:'CNY', priceUnit:'', priceNote:'', priceSourceUrl:'', priceSourceLabel:'', art:'hotel'
    },options,reference);
  };
  const all = 'ALL 아코르';
  const allLinks = id => [url('여행 날짜·자녀 나이로 공식 조회',check(id)),url('호텔의 객실·포인트 이용 안내',accor(id))];
  window.TRIP_MR = {
    release:'2026-12-16-rate-review',
    intro:'12월 16일 오후 5시 기준으로 재조회한 성인 2명·1실·4박(12/28~1/1) 조건입니다(환율 1위안≈198원 반영). 어제 12/31 포인트가 마감됐던 가족 동선 최상위 크라운 플라자 판위루가 오늘 4박 연속 56,000 MR(12/11 대비 9,000점 인하)로 다시 열렸고, 5성급 노아 스퀘어(43,000 MR)·홀리데이 인 푸동(42,000 MR)·북와이탄 HIX(59,500 MR, 무료 조식·10.82원/MR)도 그대로 유지 중입니다. 힐튼·메리어트·아코르 후보도 12월 16일 트립닷컴 4박 실조회 현금가를 반영했습니다.',
    policies:[
      {
        program:'Hilton Honors (힐튼 아너스)',
        rate:'한국 현대카드 1 MR → 2 힐튼 아너스 포인트 (유일한 2배수 전환)',
        terms:'100 MR(=200 힐튼 P) 단위로 전환되며 통상 즉시~1영업일 내 반영됩니다. 기준 가치(1 MR = 10원) 대비 1,000 힐튼 포인트당 5,000원(약 25위안) 이상이면 이득이라 상하이 연말 숙소에서 1 MR당 약 12~18원 효율이 나옵니다. 중국 본토 햄튼 바이 힐튼도 포인트 예약 및 무료 조식이 제공되며, The Platinum 카드 회원은 힐튼 골드 매칭으로 일반 힐튼에서도 2인 조식 혜택을 받을 수 있습니다. 전환 전 힐튼 앱에서 12/31 포함 스탠더드 리워드 재고를 먼저 확인하세요.',
        sources:[url('현대 아멕스 Edition2 공식 안내',news),url('한국 현대카드 MR 전환비·효율 비교',ratioGuide),url('현대카드 MR 포털',portal)]
      },
      {
        program:'Marriott Bonvoy (메리어트 본보이)',
        rate:'한국 현대카드 1 MR → 1 메리어트 본보이 포인트',
        terms:'1대1 비율로 전환되며 통상 즉시~1영업일 내 반영됩니다. 1,000 포인트당 10,000원(약 50위안) 이상 절약되는 숙소(쉐라톤 그랜드 푸동, 연말 할증 구간의 코트야드 국제관광리조트존 등)에서만 현금·상품권(1 MR = 10원)보다 유리합니다. 4박 일정은 5박째 무료 혜택이 적용되지 않습니다.',
        sources:[url('현대 아멕스 Edition2 공식 안내',news),url('한국 현대카드 MR 전환비·효율 비교',ratioGuide),url('현대카드 MR 포털',portal)]
      },
      {
        program:'IHG One Rewards',
        rate:'한국 현대카드 1 MR → 1 IHG 포인트',
        terms:'1대1 비율로 전환됩니다. 상하이 도심·준도심 숙소를 3.9만~6.2만 MR의 적은 총량으로 연말(12/31) 포함 4박 연속 확정할 수 있는 것이 최대 장점입니다. 호텔 취소 기한 안에 취소하면 보상 포인트는 IHG 계정으로 복원되나 MR 역전환은 불가합니다.',
        sources:[url('뱅크마이스터 한국 현대 MR DB',bank),url('IHG 보상숙박·취소 안내',igRules),url('현대카드 MR 포털',portal)]
      },
      {
        program:'ALL 아코르 & MR 기본 가치 (1 MR = 10원)',
        rate:'현대 아멕스 3.5 MR → 1 ALL (1 MR ≈ 8.2원 고정 · 전환 비추천)',
        terms:'온라인에서 2,000 ALL(7,000 MR)은 €40(약 5.77만 원) 정액 할인이라 1 MR당 약 8.24원에 그칩니다. 백화점 상품권 교환이나 MR 포털 호텔 직접 결제(1 MR = 10원)보다 약 18% 손해이므로 아코르 숙소는 기보유 ALL 포인트만 쓰거나 현금/직접 결제를 권장합니다.',
        sources:[url('현대 아멕스 × ALL 전환 약관',conversion),url('ALL 숙박 차감 약관 10조',rules),url('현대카드 MR 직접 사용 안내',hyundai)]
      }
    ],
    places:[
      base({
        id:'mr-holiday-inn-changfeng', name:'홀리데이 인 & 스위트 상하이 창펑', localName:'上海长风套房假日酒店 · 同普路428号2幢',
        area:'푸퉈 · 창펑공원', category:'적은 포인트 · 공원 근처', art:'park', lat:31.22980, lng:121.38271,
        description:'창펑공원 가까이에 있어 가족과 산책하기 좋습니다. 더블 침대 두 개가 있는 41㎡ 스탠더드룸을 선택할 수 있어요.',
        familyNote:'더블 침대 2개를 갖춘 객실은 판매처 정원 4명이지만, 보상 예약에서 이 객실형이 나오는지 확인하세요. 디즈니까지는 시내를 가로질러요.',
        sourceUrl:ihgSite('holidayinn','SHACS'), sourceLabel:'IHG 공식 호텔·주소',
        mr:{
          basis:'성인 2명 · 1실 · 4박', program:'IHG One Rewards', hotelPoints:'4박 53,000 IHG', cardPoints:'53,000 MR (1:1 전환 · 약 9.30원/MR)',
          checkedAt:'2026.12.16 17:05 KST',
          previous:'12/15 52,000 IHG·2,436.96위안 대비 첫날 포인트 1,000점과 현금 52.04위안이 소폭 올랐어요.',
          cashQuote:{value:622.25,currency:'CNY',unit:'성인 2명 · 1실 1박 평균',asOf:'2026-12-16',sourceUrl:ihgTracker('SHACS','Holiday Inn & Suites Shanghai Changfeng'),sourceLabel:'날짜를 지정한 4박 현금·포인트 조회',note:'12/28~1/1 성인 2명·1실 현금 결제 총액 2,489위안을 4박으로 나눈 값입니다. 세금·조식 조건은 공식 결제 화면에서 확인하세요.'},
          availability:'12/16 IHG Points Finder에서 성인 2명·1실의 4박 연속 포인트 요금이 표시됐어요. 전환 전에 IHG 공식 예약 화면에서 객실과 차감량을 다시 확인하세요.',
          occupancy:'공식 스탠더드에 더블 침대 2개 선택지가 있어요. 판매처는 해당 객실을 41㎡·정원 4명으로 표시하며, 보상 객실형과 자녀 동반 조건은 미확인입니다.',
          cash:'성인 2명·1실을 현금으로 결제하면 4박 2,489위안(약 49.3만 원)입니다. 보상숙박의 세금·현장 요금과 어린이 조식은 미확인입니다.',
          note:'12/28·29·30·31일 순서로 14,000 / 14,000 / 12,000 / 13,000 IHG예요.',
          links:[...ihgLinks('holidayinn','SHACS','Holiday Inn & Suites Shanghai Changfeng'),url('호텔스닷컴 객실별 정원','https://www.hotels.com/ho3766518592/')]
        }
      }),
      base({
        id:'mr-crowne-noah-square', name:'크라운 플라자 상하이 노아 스퀘어', localName:'上海圣诺亚皇冠假日酒店 · 金沙江路1699号',
        area:'푸퉈 · 전베이루역', category:'적은 포인트 · 쇼핑몰', art:'urban', lat:31.23434, lng:121.37278,
        description:'진사장루의 쇼핑 단지 안에 있어 저녁을 가까이에서 해결할 수 있어요. 실내 수영장과 13호선 전베이루역이 가까운 푸퉈의 5성 숙소입니다.',
        familyNote:'38㎡ 스탠더드는 싱글 침대 2개 또는 킹 1개입니다. 2인으로 조회한 보상 객실의 침대와 자녀 2명 동반 가능 여부는 별도 확인하세요.',
        sourceUrl:ihgSite('crowneplaza','SHGNS'), sourceLabel:'IHG 공식 호텔·교통·수영장',
        mr:{
          stars:putuoGrade('푸퉈구 정부가 진사장루 1699호의 이 호텔을 5성(five star)으로 안내합니다.'),
          basis:'성인 2명 · 1실 · 4박', program:'IHG One Rewards', hotelPoints:'4박 43,000 IHG', cardPoints:'43,000 MR (1:1 전환 · 약 9.22원/MR)',
          checkedAt:'2026.12.16 17:05 KST',
          previous:'12/15과 동일하게 43,000 IHG 최저점을 유지했고 현금은 1,949.56위안에서 2,001.64위안으로 올랐어요.',
          cashQuote:{value:500.41,currency:'CNY',unit:'성인 2명 · 1실 1박 평균',asOf:'2026-12-16',sourceUrl:ihgTracker('SHGNS','Crowne Plaza Shanghai Noah Square'),sourceLabel:'날짜를 지정한 4박 현금·포인트 조회',note:'12/28~1/1 성인 2명·1실 현금 결제 총액 2,001.64위안을 4박으로 나눈 값입니다. 세금·조식 조건은 공식 결제 화면에서 확인하세요.'},
          availability:'12/16 IHG Points Finder에서 성인 2명·1실의 4박 연속 포인트 요금이 표시됐어요. 전환 전에 IHG 공식 예약 화면에서 객실과 차감량을 다시 확인하세요.',
          occupancy:'공식 스탠더드는 38㎡, 싱글 2개 또는 킹 1개입니다. 보상 할당 객실의 침대와 실제 4인 정원은 미확인입니다.',
          cash:'성인 2명·1실을 현금으로 결제하면 4박 2,001.64위안(약 39.6만 원)입니다. 보상숙박의 세금·현장 요금과 어린이 조식은 미확인입니다.',
          note:'12/28·29·30·31일 순서로 10,000 / 10,000 / 11,000 / 12,000 IHG예요. 상하이 공식 5성급 중 최저 포인트입니다.',
          links:[...ihgLinks('crowneplaza','SHGNS','Crowne Plaza Shanghai Noah Square'),url('푸퉈구 정부 5성 표기',starPutuo)]
        }
      }),
      base({
        id:'mr-crowne-panyu', name:'크라운 플라자 상하이 · 판위루', localName:'上海银星皇冠假日酒店 · 番禺路400号',
        area:'창닝 · 신화루와 우캉루', category:'도심 산책 · 디즈니 11호선', art:'urban', lat:31.20463, lng:121.42489,
        description:'신화루의 가로수길에서 우캉루 산책을 이어가기 좋아요. 가까운 교통대학역에서 지하철 11호선을 타면 디즈니까지 환승 없이 갈 수 있습니다.',
        familyNote:'공식 스탠더드는 31㎡에 트윈 2개 또는 킹 1개입니다. 아이 2명까지 같은 방에 머물 수 있는지와 간이 침대 비용을 호텔에 확인하세요.',
        sourceUrl:ihgSite('crowneplaza','SHGCH'), sourceLabel:'IHG 공식 시설·위치',
        mr:{
          stars:cityGrade('문화관광국 명부에 판위루 400호의 上海银星皇冠假日酒店이 5성(五星级)으로 등록돼 있어요.'),
          basis:'성인 2명 · 1실 · 4박', program:'IHG One Rewards', hotelPoints:'4박 56,000 IHG', cardPoints:'56,000 MR (1:1 전환 · 약 8.67원/MR)',
          checkedAt:'2026.12.16 17:05 KST',
          previous:'12/15에는 12/31 포인트 마감(12/11 65,000 IHG)이었으나 12/16에 4박 연속 재고가 다시 열리며 56,000 IHG로 크게 내렸어요.',
          cashQuote:{value:613.32,currency:'CNY',unit:'성인 2명 · 1실 1박 평균',asOf:'2026-12-16',sourceUrl:ihgTracker('SHGCH','Crowne Plaza Shanghai'),sourceLabel:'날짜를 지정한 4박 현금·포인트 조회',note:'12/28~1/1 성인 2명·1실 현금 결제 총액 2,453.28위안을 4박으로 나눈 값입니다. 세금·조식 조건은 공식 결제 화면에서 확인하세요.'},
          availability:'12/16 조회에서 12/31 연말 밤을 포함한 4박 연속 포인트 객실(14k/13k/14k/15k)이 다시 열렸습니다. 인기 입지이므로 전환 전 IHG 공식 화면에서 즉시 재고를 확인하세요.',
          occupancy:'스탠더드는 31㎡ 트윈 또는 킹입니다. 성인 2명 검색이며 보상객실의 침대 유형, 자녀 정원과 추가 침구는 미확인입니다.',
          cash:'성인 2명·1실을 현금으로 결제하면 4박 2,453.28위안(약 48.6만 원)입니다. 보상숙박의 세금·현장 요금과 어린이 조식은 미확인입니다.',
          note:'12/28·29·30·31일 순서로 14,000 / 13,000 / 14,000 / 15,000 IHG예요. 우캉루 도보 + 교통대학역 10·11호선(디즈니 직통) 최상위 가족 동선입니다.',
          links:[...ihgLinks('crowneplaza','SHGCH','Crowne Plaza Shanghai'),url('호텔 공식 교통대학역·디즈니 노선 안내','https://www.ihg.com/crowneplaza/hotels/cn/zh/shanghai/shgch/hoteldetail')]
        }
      }),
      base({
        id:'mr-hualuxe-changfeng-park', name:'화럭스 상하이 창펑공원', localName:'上海大华长风华邑酒店 · 大渡河路388弄1号',
        area:'푸퉈 · 창펑공원역', category:'공원 산책 · 15호선', art:'park', lat:31.22650, lng:121.39010,
        description:'창펑공원과 15호선 역 가까이에서 쉬기 좋은 5성 호텔입니다. 공원 전망과 실내 온수 수영장이 있고, 어린이 전용 풀은 현재 임시 휴장이라고 호텔이 안내합니다.',
        familyNote:'호텔은 12/11 어린이 전용 풀 임시 휴장을 안내했습니다. 재개일은 미정이며 일반 풀도 매월 첫 영업일 전후에 점검합니다. 4인 동반 정원은 호텔 확인이 필요해요.',
        sourceUrl:'https://www.ihg.com.cn/hualuxe/hotels/cn/zh/shanghai/shasc/hoteldetail', sourceLabel:'IHG 공식 시설·어린이 풀 임시 휴장 공지',
        mr:{
          stars:putuoGrade('푸퉈구 정부가 다두허루 388농 1호의 화럭스 창펑공원을 5성(five star)으로 안내합니다.'),
          basis:'성인 2명 · 1실 · 4박', program:'IHG One Rewards', hotelPoints:'4박 80,000 IHG', cardPoints:'80,000 MR (1:1 전환 · 약 8.56원/MR)',
          checkedAt:'2026.12.16 17:05 KST',
          previous:'12/15과 동일하게 80,000 IHG·3,458.28위안으로 변동 없어요.',
          cashQuote:{value:864.57,currency:'CNY',unit:'성인 2명 · 1실 1박 평균',asOf:'2026-12-16',sourceUrl:ihgTracker('SHASC','HUALUXE Shanghai Changfeng Park'),sourceLabel:'날짜를 지정한 4박 현금·포인트 조회',note:'12/28~1/1 성인 2명·1실 현금 결제 총액 3,458.28위안을 4박으로 나눈 값입니다. 세금·조식 조건은 공식 결제 화면에서 확인하세요.'},
          availability:'12/16 IHG Points Finder에서 성인 2명·1실의 4박 연속 포인트 요금이 표시됐어요. 전환 전에 IHG 공식 예약 화면에서 객실과 차감량을 다시 확인하세요.',
          occupancy:'성인 2명 1실 기준이며 보상 객실의 침대 구성, 호수 전망, 8세·5세 동반 가능 여부는 확인되지 않았어요.',
          cash:'성인 2명·1실을 현금으로 결제하면 4박 3,458.28위안(약 68.5만 원)입니다. 보상숙박의 세금·현장 요금과 어린이 조식은 미확인입니다.',
          note:'12/28·29·30·31일 순서로 19,000 / 19,000 / 21,000 / 21,000 IHG예요.',
          links:[url('IHG 공식 보상숙박 조회 · 성인 2명',ihgBook('SHASC')),url('4박 포인트·현금 조회 · 독립 비교 사이트',ihgTracker('SHASC','HUALUXE Shanghai Changfeng Park')),url('IHG 공식 객실 안내','https://www.ihg.com/hualuxe/hotels/gb/en/shanghai/shasc/hoteldetail/hotel-room-rates'),url('푸퉈구 정부 5성 표기',starPutuo)]
        }
      }),
      base({
        id:'mr-intercontinental-pudong', name:'인터컨티넨탈 상하이 푸동', localName:'上海锦江汤臣洲际大酒店 · 张杨路777号',
        area:'푸동 · 스지다다오역', category:'푸동 중심 · 지하철 4개 노선', art:'tower', lat:31.23160, lng:121.51723,
        description:'푸동 루자쭈이 금융지구의 5성 호텔입니다. 스지다다오역에서 2·4·6·9호선을 이용할 수 있어 강 건너 시내와 푸동을 오가기 편해요.',
        familyNote:'35㎡ 객실에 트윈 또는 킹 침대 선택지가 있어요. 네 식구가 함께 묵을 수 있는 객실과 아이 조식 요금은 호텔 확인이 필요합니다.',
        sourceUrl:ihgSite('intercontinental','SHGHA'), sourceLabel:'IHG 공식 호텔·시설',
        mr:{
          stars:cityGrade('문화관광국 명부에 장양루 777호의 上海锦江汤臣洲际大酒店이 5성(五星级)으로 등록돼 있어요.'),
          basis:'성인 2명 · 1실 · 4박', program:'IHG One Rewards', hotelPoints:'4박 연속 미표시 · 첫 3박 71,000 IHG', cardPoints:'첫 3박 71,000 MR + 12/31 현금 별도',
          checkedAt:'2026.12.16 17:05 KST',
          previous:'12/15 대비 첫 3박 71,000 IHG는 같고 4박 현금가는 4,174.92위안에서 3,907.96위안으로 내렸어요.',
          cashQuote:{value:976.99,currency:'CNY',unit:'성인 2명 · 1실 1박 평균',asOf:'2026-12-16',sourceUrl:ihgTracker('SHGHA','InterContinental Shanghai Pudong'),sourceLabel:'날짜를 지정한 4박 현금·포인트 조회',note:'12/28~1/1 성인 2명·1실 현금 결제 총액 3,907.96위안을 4박으로 나눈 값입니다. 세금·조식 조건은 공식 결제 화면에서 확인하세요.'},
          availability:'12/16 IHG Points Finder 4박 조회에도 현금만 표시됐어요. 첫 3박(71,000 IHG)과 마지막 밤 현금 분할 또는 공식 사이트 재확인이 필요해요.',
          occupancy:'호텔 공식 객실 안내에 35㎡ 디럭스 트윈 또는 킹이 있습니다. 보상 객실형과 4인 동반 조건은 공식 결제 전에 확인하세요.',
          cash:'현금 4박은 3,907.96위안(약 77.4만 원)입니다. 자녀 2명 동반 비용과 세금·조식 포함 여부는 공식 예약 화면에서 확인하세요.',
          note:'별도 조회에서 첫 3박(12/28~31)은 71,000 IHG·2,902.17위안이며 12/31 포인트는 미표시입니다(4박-3박 현금 차액 약 1,006위안).',
          links:[...ihgLinks('intercontinental','SHGHA','InterContinental Shanghai Pudong'),url('상하이시 문화관광국 5성 명부',starCity)]
        }
      }),
      base({
        id:'mr-intercontinental-jingan-apartment', name:'인터컨티넨탈 상하이 징안 서비스드 아파트', localName:'上海静安洲际行政公寓 · 长安西路59号',
        area:'징안 · 쑤저우허', category:'도심 상급 · 세탁기와 주방', art:'river', lat:31.24576, lng:121.44596,
        description:'쑤저우허 근처의 서비스드 아파트로 객실마다 세탁기와 오븐, 냉장고가 있어요. 시내에서 지내며 아이 빨래나 간단한 식사를 해결하기 좋습니다.',
        familyNote:'공식 클래식 객실은 31~39㎡이며 킹 또는 퀸 침대 1개예요. 2베드룸도 있지만 이 포인트로 배정되는 객실과 자녀 정원은 확인이 필요합니다.',
        sourceUrl:ihgSite('intercontinental','SHAES'), sourceLabel:'IHG 공식 아파트·위치',
        mr:{
          basis:'성인 2명 · 1실 · 4박', program:'IHG One Rewards', hotelPoints:'4박 103,000 IHG', cardPoints:'103,000 MR (1:1 전환 · 약 8.80원/MR)',
          checkedAt:'2026.12.16 17:05 KST',
          previous:'12/15과 총 포인트(103,000 IHG)는 같고 현금 총액은 4,637.96위안에서 4,579.24위안으로 소폭 내렸어요.',
          cashQuote:{value:1144.81,currency:'CNY',unit:'성인 2명 · 1실 1박 평균',asOf:'2026-12-16',sourceUrl:ihgTracker('SHAES',"InterContinental Shanghai Jing'an Serviced Apt."),sourceLabel:'날짜를 지정한 4박 현금·포인트 조회',note:'12/28~1/1 성인 2명·1실 현금 결제 총액 4,579.24위안을 4박으로 나눈 값입니다. 세금·조식 조건은 공식 결제 화면에서 확인하세요.'},
          availability:'12/16 IHG Points Finder에서 성인 2명·1실의 4박 연속 포인트 요금이 표시됐어요. 전환 전에 IHG 공식 예약 화면에서 객실과 차감량을 다시 확인하세요.',
          occupancy:'클래식은 31~39㎡로 킹 또는 퀸 침대 1개입니다. 공식 객실 안내에는 124㎡ 2베드룸도 있지만, 보상숙박으로의 배정이나 자녀 정원은 확인되지 않았어요.',
          cash:'성인 2명·1실을 현금으로 결제하면 4박 4,579.24위안(약 90.7만 원)입니다. 보상숙박의 세금·현장 요금과 어린이 조식은 미확인입니다.',
          note:'12/28·29·30·31일 순서로 22,000 / 24,000 / 27,000 / 30,000 IHG예요.',
          links:ihgLinks('intercontinental','SHAES',"InterContinental Shanghai Jing'an Serviced Apt.")
        }
      }),
      base({
        id:'mr-grand-mercure', name:'그랜드 머큐어 상하이 훙차오', localName:'上海虹桥美爵酒店 · 仙霞路369号',
        area:'창닝 · 구베이 인근', category:'5성 호텔 · 4인 2실 대안', art:'urban', lat:31.20822, lng:121.39187,
        description:'창닝 셴샤루의 5성 호텔로 40㎡ 수페리어 트윈을 골라요. 2인 1실 요금과 네 식구가 침대를 하나씩 쓸 수 있는 가족 2실 요금을 모두 확인했어요.',
        familyNote:'가족 상품은 싱글 침대가 총 4개예요. 연결문이 보장되지 않아 인접 객실을 요청하고, 성인 한 명씩 아이와 함께 머무는 배정도 고려하세요.',
        sourceUrl:accor('6694'), sourceLabel:'아코르 공식 객실·시설',
        mr:{
          stars:{level:5,sourceLabel:'아코르 공식 호텔 등급',sourceUrl:accor('6694'),note:'아코르가 셴샤루 369호 호텔을 5성으로 표기합니다. 이용 후기 평점과 별개예요.'},
          checkedAt:'2026.12.16 17:09 KST',
          previous:'12/11 아코르 공식가(2,028.84위안)와 12/16 트립닷컴 실조회가(2,029위안)가 사실상 동일하게 유지됐어요.',
          stayResearch:{
            checkedAt:'2026.12.16 17:09 KST · 트립닷컴 실조회 (아코르 공식 교차 확인)',
            segments:[
              {label:'12/28~12/31 · 3박',cash:'1,522위안',note:'수페리어 트윈(싱글 침대 2개), 세금·서비스비 포함, 무료 취소.',sourceLabel:'트립닷컴 3박 실조회',sourceUrl:'https://kr.trip.com/hotels/list?city=2&checkin=2026-12-28&checkout=2026-12-31&optionId=345044&optionType=Hotel&crn=1&adult=2&children=0&curr=CNY'},
              {label:'12/31~1/1 · 1박',cash:'588위안',note:'수페리어 트윈, 세금·서비스비 포함(특별 할인 21위안 적용). 예약 후 30분 이내 취소 조건.',sourceLabel:'트립닷컴 마지막 1박 실조회',sourceUrl:'https://kr.trip.com/hotels/list?city=2&checkin=2026-12-31&checkout=2027-01-01&optionId=345044&optionType=Hotel&crn=1&adult=2&children=0&curr=CNY'},
              {label:'12/28~1/1 · 연속 4박',cash:'2,029위안',note:'슈페리어 퀸룸(무료 취소, 1박 평균 507.25위안). 아코르 공식 4박 조회(2,028.84위안)와 같은 수준입니다.',sourceLabel:'트립닷컴 연속 4박 실조회',sourceUrl:'https://kr.trip.com/hotels/list?city=2&checkin=2026-12-28&checkout=2027-01-01&optionId=345044&optionType=Hotel&crn=1&adult=2&children=0&curr=CNY'}
            ],
            priceSummary:'3박(1,522위안)과 마지막 1박(588위안)을 따로 예약하면 2,110위안으로, 4박 연속 예약(2,029위안)이 81위안 저렴하고 무료 취소 조건도 유리합니다.',
            notes:'성인 2명, 40㎡ 수페리어 시티뷰 트윈 1실 기준입니다. 표시한 세 요금 모두 세금·수수료 포함, 조식 제외이며 선결제가 없습니다. 무료 취소 기한을 지나면 첫 1박 요금이 부과됩니다. 유로는 아코르 화면의 참고 표시입니다.'
          },
          cashQuote:{value:507.25,currency:'CNY',unit:'성인 2명 · 1실 1박 평균',asOf:'2026-12-16',sourceUrl:check('6694','2'),sourceLabel:'공식 4박 · 트립닷컴 12/16 교차 확인',note:'12/16 실조회 4박 총액 2,029위안(아코르 공식 2,028.84위안, 세금·수수료 포함·조식 제외·무료 취소). MR→ALL 전환(8.2원/MR) 대신 현금 결제를 권장합니다.'},
          basis:'성인 2명 · 1실 · 4박', program:all, hotelPoints:'2,000 ALL 사용 시 €40 할인', cardPoints:'7,000 MR 상당 + 약 €239.40',
          availability:'12/16 조회에서도 12/28~1/1 4박 연속 무료 취소 객실(2,029위안)이 정상 판매 중입니다. ALL 포인트 전환 시에는 아코르 공식 앱에서 포인트 적격 요금을 확인하세요.',
          occupancy:'Family & Co는 8세·5세 포함 4인, 트윈 2실에 싱글 침대 4개입니다. 두 번째 객실 할인 포함, 연결문은 호텔 확인이 필요하며 아동 조식은 추가될 수 있습니다.',
          cash:'2인 1실 4박 2,028.84위안(€279.40), 가족 2실 4박 4,057.68위안(€558.80). 2,000 ALL 적용을 가정하면 각각 약 €239.40와 €518.80가 남습니다.',
          note:'온라인 최소 1,000 ALL(3,500 MR 상당)을 적용하면 2인 4박 €279.40에서 €20을 뺀 약 €259.40가 남아요. 12,000 ALL(42,000 MR 상당)을 적용하면 약 €39.40입니다. 위안 청구액은 적용 환율과 포인트 적격 금액에 따라 달라집니다.',
          links:[url('여행 날짜 · 성인 2인 공식 조회',check('6694','2')),url('여행 날짜 · 4인 가족 2실 공식 조회',check('6694')),url('공식 객실·포인트 이용 안내',accor('6694')),url('가족 상품의 두 번째 객실·연결문 조건',family)]
        }
      }),
      base({
        id:'mr-novotel-suites-hongqiao', name:'노보텔 스위트 상하이 훙차오', localName:'上海虹桥诺富特全套房酒店 · 沪青平公路1583号',
        area:'칭푸 · 훙차오 서쪽', category:'가족 4인 대안 · 복층', art:'hotel', lat:31.17462, lng:121.29480,
        description:'88㎡ 복층 아파트에 주방과 세탁기가 있어요. 낮잠이나 빨래가 중요한 가족에게 어울리고, 도심과 디즈니 이동 시간은 더 길어요.',
        familyNote:'킹 1개와 싱글 1개를 네 식구가 나눠 써요. 추가 침구가 필요한지, 다섯 살 아이가 오르내릴 복층 계단에 난간이 있는지 확인하세요.',
        sourceUrl:accor('B3D0'), sourceLabel:'아코르 공식 아파트·시설',
        priceValue:914.75, priceUnit:'여행일 4인 · 1박 평균',
        priceNote:'12/16 트립닷컴 가족 4인(성인 2+8세·5세) 실조회. 81㎡ 디럭스 패밀리 스위트(침대 2개) 4박 총액 3,659위안(세금·서비스비 포함, 무료 취소, 잔여 3실).',
        priceSourceUrl:check('B3D0'), priceSourceLabel:'공식 4박 가족 아파트 요금',
        mr:{
          checkedAt:'2026.12.16 17:09 KST · 가족 4인 실조회',
          previous:'12/5 아코르 복층 아파트(4,497.02위안) 대비 12/16 트립닷컴 81㎡ 디럭스 패밀리 스위트 실조회가(3,659위안)가 838위안 낮아요.',
          cashQuote:{value:914.75,currency:'CNY',unit:'가족 4인 · 81㎡ 스위트 1박 평균',asOf:'2026-12-16',sourceUrl:'https://kr.trip.com/hotels/list?city=2&checkin=2026-12-28&checkout=2027-01-01&optionId=22272304&optionType=Hotel&crn=1&adult=2&children=2&curr=CNY&ages=8%2C5',sourceLabel:'트립닷컴 가족 4인 4박 실조회',note:'성인 2명+8세·5세 기준 81㎡ 디럭스 패밀리 스위트(침대 2개) 4박 총액 3,659위안(약 72.4만 원, 무료 취소). 성인 2명 기준 60㎡ 슈페리어 스위트는 4박 2,011위안입니다.'},
          basis:'가족 4인 · 1실 · 4박', program:all, hotelPoints:'4박 요금에서 2,000 ALL을 쓰면 €40 할인',
          cardPoints:'현금 3,659위안 권장 (ALL 전환은 8.2원/MR 손해)',
          availability:'12/16 트립닷컴에서 성인 2명+8세·5세 조건으로 81㎡ 디럭스 패밀리 스위트가 무료 취소 4박 3,659위안(잔여 3실)에 열려 있습니다.',
          occupancy:'스탠더드 아파트 88㎡, 정원 4명. 킹 1개와 싱글 1개의 복층 1실입니다.',
          cash:'가족 4인 패밀리 스위트 4박 3,659위안(약 72.4만 원), 성인 2인 60㎡ 스위트 4박 2,011위안(약 39.8만 원)입니다.',
          note:'98,000 MR 상당 → 28,000 ALL → €560 할인 시 약 €64.30이 남습니다. 실제 전환 단위·적격 금액·정산 환율은 재확인하세요.',
          links:allLinks('B3D0')
        }
      }),
      base({
        id:'mr-crowne-xiayang-lake', name:'크라운 플라자 상하이 샤양호', localName:'上海夏阳湖皇冠假日酒店 · 青舟路303号',
        area:'칭푸 · 샤양호', category:'호숫가 · 공식 등급 심사 대기', art:'park',
        lat:31.15256, lng:121.13432,
        description:'상하이 서쪽 칭푸의 호숫가 숙소입니다. 소유사는 5성 호텔로 소개하며, 상하이시 문화관광국 숙박 명부에는 등급 심사 대기로 올라 있습니다.',
        familyNote:'칭푸 박물관과 주자자오 수향마을을 둘러보기에 좋은 위치입니다. 도심에서 약 33km 떨어져 있어 디즈니랜드나 우캉루를 가는 날에는 이동 시간을 넉넉히 잡으세요.',
        sourceUrl:ihgSite('crowneplaza','SHGQR'), sourceLabel:'IHG 공식 숙소·주소',
        mr:{
          basis:'성인 2명 · 1실 · 4박', program:'IHG One Rewards',
          checkedAt:'2026.12.16 17:05 KST', previous:'12/15과 동일하게 48,000 IHG·2,167.80위안으로 변동 없어요.',
          cardPoints:'48,000 MR (1:1 전환 · 약 8.94원/MR)', hotelPoints:'4박 48,000 IHG',
          availability:'12/16 재조회에서도 12/28~31 네 밤 각각 12,000 IHG(총 48,000 IHG)가 표시됐습니다. 객실 재고와 결제 조건은 IHG가 예약 시 확정합니다.',
          occupancy:'성인 2명 1실로 조회했습니다. 아이를 동반할 경우 정원과 선택할 수 있는 침대를 확인하세요.',
          cash:'현금 전액 결제 시 4박 2,167.80위안(약 42.9만 원)입니다. 보상 숙박에 적용되는 현장 요금은 예약 화면에서 확인하세요.',
          cashQuote:{
            value:541.95, currency:'CNY', unit:'성인 2명 · 1실 1박 평균', asOf:'2026-12-16',
            note:'성인 2명 1실 4박 현금 총액은 2,167.80위안이며 1박 평균은 541.95위안입니다.',
            sourceUrl:ihgTracker('SHGQR','Crowne Plaza Shanghai Xiayang Lake'), sourceLabel:'날짜 지정 현금·포인트 조회'
          },
          note:'칭푸구는 5성 기준 숙소로 소개합니다. 시 명부의 현재 표기는 등급 심사 대기입니다.',
          links:[
            ...ihgLinks('crowneplaza','SHGQR','Crowne Plaza Shanghai Xiayang Lake'),
            url('상하이시 문화관광국 등급 명부',starCity),
            url('칭푸구 숙소 안내','https://wm.shqp.gov.cn/wm/xsdwmjs/20241216/1221940.html'),
            url('호텔 소유사 2026년 6월 공시 57쪽','https://static.sse.com.cn/disclosure/bond/announcement/company/c/new/2026-06-16/245403_20260616_52H1.pdf#page=57')
          ]
        }
      }),
      base({
        id:'mr-atwell-wuning', name:'애트웰 스위트 상하이 우닝', localName:'上海武宁筑格酒店 · 武宁路501号',
        area:'푸퉈 · 11·14호선 환승권', category:'동선 베스트 · 신축 스위트', art:'urban', lat:31.24420, lng:121.41050,
        description:'2024년 말 문을 연 IHG 올스위트 호텔. 11호선(디즈니·우캉루 무환승)과 14호선(징안사·예원·루자쭈이 무환승)을 모두 걸어서 이용할 수 있어요.',
        familyNote:'침실과 거실 라운지가 분리된 35~45㎡급 스튜디오 스위트 구성입니다. 보상 객실의 침대 구성과 소파베드·4인 동반 조건을 호텔에 확인하세요.',
        sourceUrl:ihgSite('atwellsuites','SHAPO'), sourceLabel:'IHG 공식 스위트·위치',
        mr:{
          basis:'성인 2명 · 1실 · 4박', program:'IHG One Rewards', hotelPoints:'4박 66,000 IHG', cardPoints:'66,000 MR (1:1 전환 · 약 8.90원/MR)',
          checkedAt:'2026.12.16 17:05 KST',
          previous:'12/15 62,000 IHG·2,705.12위안 대비 포인트 4,000점, 현금 261.20위안이 올랐어요.',
          cashQuote:{value:741.58,currency:'CNY',unit:'성인 2명 · 1실 1박 평균',asOf:'2026-12-16',sourceUrl:ihgTracker('SHAPO','Atwell Suites Shanghai Wuning'),sourceLabel:'12/16 4박 현금·포인트 실시간 조회',note:'12/28~1/1 4박 현금 총액 2,966.32위안 기준입니다.'},
          availability:'12/16 실시간 조회에서 12/31 포함 4박 연속 포인트 요금(13k/13k/17k/23k)이 열려 있어요.',
          occupancy:'전 객실 스튜디오 스위트 구조이며, 성인 2명 기준 조회이므로 아동 2명 동반 가능 여부를 확인하세요.',
          cash:'현금 결제 시 4박 2,966.32위안(약 58.7만 원)입니다.',
          note:'12/28·29·30·31일 순서로 13,000 / 13,000 / 17,000 / 23,000 IHG예요.',
          links:ihgLinks('atwellsuites','SHAPO','Atwell Suites Shanghai Wuning')
        }
      }),
      base({
        id:'mr-holiday-inn-vista', name:'홀리데이 인 상하이 비스타', localName:'上海古井假日酒店 · 长寿路700号',
        area:'푸퉈 · 징안 인접 창서우루역', category:'도심 3.9km · 37㎡와 수영장', art:'hotel', lat:31.24231, lng:121.43309,
        description:'7·13호선 창서우루역 도보 5분 거리의 도심권 호텔. 자연박물관 10분, 우캉루 택시 12분으로 4일차 오후 낮잠 복귀 동선에 가장 유리해요.',
        familyNote:'기본 객실이 약 37㎡로 넓고 21층 실내 온수 수영장이 있어요. 홀리데이 인 Kids Stay & Eat Free 정책 적용 조건을 확인하세요.',
        sourceUrl:ihgSite('holidayinn','SHGGJ'), sourceLabel:'IHG 공식 호텔·수영장',
        mr:{
          basis:'성인 2명 · 1실 · 4박', program:'IHG One Rewards', hotelPoints:'4박 51,000 IHG', cardPoints:'51,000 MR (1:1 전환 · 약 8.86원/MR)',
          checkedAt:'2026.12.16 17:05 KST',
          previous:'12/15 48,000 IHG·2,267.48위안 대비 포인트가 3,000점 소폭 올랐어요.',
          cashQuote:{value:570.74,currency:'CNY',unit:'성인 2명 · 1실 1박 평균',asOf:'2026-12-16',sourceUrl:ihgTracker('SHGGJ','Holiday Inn Shanghai Vista'),sourceLabel:'12/16 4박 현금·포인트 실시간 조회',note:'12/28~1/1 4박 현금 총액 2,282.96위안 기준입니다.'},
          availability:'12/16 실시간 조회에서 4박 연속 포인트 요금(12k/12k/13k/14k)이 열려 있어요.',
          occupancy:'기본 스탠더드룸 약 37㎡(킹 1 또는 트윈 2베드). 4인 동반 투숙 가능 여부를 호텔에 확인하세요.',
          cash:'현금 결제 시 4박 2,282.96위안(약 45.2만 원)입니다.',
          note:'12/28·29·30·31일 순서로 12,000 / 12,000 / 13,000 / 14,000 IHG예요. 13호선 2정거장 룽더루역에서 11호선 디즈니 직통 환승이 가능합니다.',
          links:ihgLinks('holidayinn','SHGGJ','Holiday Inn Shanghai Vista')
        }
      }),
      base({
        id:'mr-holiday-inn-pudong', name:'홀리데이 인 상하이 푸동', localName:'上海浦东假日酒店 · 东方路899号',
        area:'푸동 · 푸뎬루·란춘루역', category:'12/15 급락 · 도심 풀서비스', art:'tower', lat:31.22264, lng:121.52407,
        description:'루자쭈이 동남쪽 4·6호선 도보권 풀서비스 호텔. 12월 15일 조회에서 하루 만에 6,000점 인하돼 시내권 최저 수준인 42,000 MR로 내려왔어요.',
        familyNote:'실내 수영장을 갖춘 4성 호텔이며 와이탄과 디즈니 중간 거점입니다. 강 서쪽(우캉루·징안) 이동 시에는 지하철이나 택시로 강을 건너요.',
        sourceUrl:ihgSite('holidayinn','SHGPD'), sourceLabel:'IHG 공식 호텔·시설',
        mr:{
          basis:'성인 2명 · 1실 · 4박', program:'IHG One Rewards', hotelPoints:'4박 42,000 IHG', cardPoints:'42,000 MR (1:1 전환 · 약 9.38원/MR)',
          checkedAt:'2026.12.16 17:05 KST',
          previous:'12/15 6,000점 인하 이후 12/16에도 42,000 IHG·1,989.44위안 최저 수준을 유지 중이에요.',
          cashQuote:{value:497.36,currency:'CNY',unit:'성인 2명 · 1실 1박 평균',asOf:'2026-12-16',sourceUrl:ihgTracker('SHGPD','Holiday Inn Shanghai Pudong'),sourceLabel:'12/16 4박 현금·포인트 실시간 조회',note:'12/28~1/1 4박 현금 총액 1,989.44위안 기준입니다.'},
          availability:'12/16 실시간 조회에서 4박 연속 포인트 요금(10k/10k/11k/11k)이 열려 있어요.',
          occupancy:'스탠더드 약 30~32㎡(킹 또는 트윈). 성인 2명 조회 기준이므로 자녀 동반 조건을 확인하세요.',
          cash:'현금 결제 시 4박 1,989.44위안(약 39.4만 원)입니다.',
          note:'12/28·29·30·31일 순서로 10,000 / 10,000 / 11,000 / 11,000 IHG예요.',
          links:ihgLinks('holidayinn','SHGPD','Holiday Inn Shanghai Pudong')
        }
      }),
      base({
        id:'mr-hix-north-bund', name:'홀리데이 인 익스프레스 노스 번드 리버사이드', localName:'上海北外滩滨江智选假日酒店',
        area:'양푸·북와이탄 · 황푸강변', category:'무료 조식 · IHG 효율 1위', art:'bund', lat:31.25850, lng:121.52750,
        description:'북와이탄 황푸강변 라인에 위치하며 12월 15일 4박 포인트 재고가 새로 열렸습니다. 무료 조식이 포함되고 1 MR당 10.96원으로 IHG 중 원화 효율 1위예요.',
        familyNote:'전 투숙객 무료 조식이 장점이나 익스프레스 브랜드 특성상 객실이 컴팩트하므로 성인 2명+아동 2명(8세·5세) 1실 투숙 허용 여부를 반드시 먼저 확인하세요.',
        sourceUrl:ihgSite('holidayinnexpress','SHABR'), sourceLabel:'IHG 공식 호텔·조식 안내',
        mr:{
          basis:'성인 2명 · 1실 · 4박 (무료 조식)', program:'IHG One Rewards', hotelPoints:'4박 59,500 IHG', cardPoints:'59,500 MR (1:1 전환 · 약 10.82원/MR)',
          checkedAt:'2026.12.16 17:05 KST',
          previous:'12/15 신규 오픈한 59,500 IHG·3,253.16위안(15% 할인 반영)이 12/16에도 그대로 열려 있어요.',
          cashQuote:{value:813.29,currency:'CNY',unit:'성인 2명 · 1실 1박 평균',asOf:'2026-12-16',sourceUrl:ihgTracker('SHABR','Holiday Inn Express Shanghai North Bund Riverside'),sourceLabel:'12/16 4박 현금·포인트 실시간 조회',note:'12/28~1/1 4박 현금 총액 3,253.16위안 기준입니다.'},
          availability:'12/16 실시간 조회에서 4박 연속 포인트 요금(11.9k/14.45k/14.45k/18.7k)이 열려 있어요.',
          occupancy:'기본 객실이 컴팩트하므로 4인 가족 1실 투숙 가능 여부와 어린이 조식 신장 기준을 확인하세요.',
          cash:'현금 결제 시 4박 3,253.16위안(약 64.4만 원)으로 상품권 기준(10원/MR)보다 포인트 전환이 유리합니다.',
          note:'12/28·29·30·31일 순서로 11,900 / 14,450 / 14,450 / 18,700 IHG예요.',
          links:ihgLinks('holidayinnexpress','SHABR','Holiday Inn Express Shanghai North Bund Riverside')
        }
      }),
      base({
        id:'mr-holiday-inn-kangqiao', name:'홀리데이 인 상하이 푸동 캉차오', localName:'上海浦东康桥假日酒店 · 秀沿路1088号',
        area:'푸동 · 캉차오 (11호선)', category:'디즈니 3.9만 MR · 수영장', art:'disney', lat:31.13906, lng:121.59105,
        description:'11호선 슈옌루역 인근으로 디즈니랜드까지 2~3정거장(택시 15~20분) 거리입니다. 건물 밖으로 돌출된 24층 유리바닥 실내 온수 수영장으로 유명해요.',
        familyNote:'39,000 MR의 최소 포인트로 디즈니 접근성과 수영장을 챙길 수 있어요. 다만 와이탄·우캉루·징안 시내 일정일에는 편도 40~50분 이동을 감안하세요.',
        sourceUrl:ihgSite('holidayinn','SHGKS'), sourceLabel:'IHG 공식 호텔·수영장',
        mr:{
          basis:'성인 2명 · 1실 · 4박', program:'IHG One Rewards', hotelPoints:'4박 39,000 IHG', cardPoints:'39,000 MR (1:1 전환 · 약 8.80원/MR)',
          checkedAt:'2026.12.16 17:05 KST',
          previous:'12/15과 동일하게 39,000 IHG이며 현금은 1,717.52위안에서 1,733.84위안으로 소폭 변동했어요.',
          cashQuote:{value:433.46,currency:'CNY',unit:'성인 2명 · 1실 1박 평균',asOf:'2026-12-16',sourceUrl:ihgTracker('SHGKS','Holiday Inn Shanghai Pudong Kangqiao'),sourceLabel:'12/16 4박 현금·포인트 실시간 조회',note:'12/28~1/1 4박 현금 총액 1,733.84위안 기준입니다.'},
          availability:'12/16 실시간 조회에서 4박 연속 포인트 요금(9k/10k/10k/10k)이 열려 있어요.',
          occupancy:'기본 객실 32~35㎡(킹 또는 트윈). 자녀 2명 동반 및 Kids Eat Free 조건을 확인하세요.',
          cash:'현금 결제 시 4박 1,733.84위안(약 34.3만 원)입니다.',
          note:'12/28·29·30·31일 순서로 9,000 / 10,000 / 10,000 / 10,000 IHG예요.',
          links:ihgLinks('holidayinn','SHGKS','Holiday Inn Shanghai Pudong Kangqiao')
        }
      }),
      base({
        id:'mr-hilton-city-center', name:'힐튼 상하이 시티센터', localName:'上海城中希尔顿酒店 · 延安西路488号',
        area:'징안·창닝 경계 · 우캉루와 징안사', category:'입지 1위 · 힐튼 1:2 고효율', art:'hotel', lat:31.21984, lng:121.43429,
        description:'2024년 개관한 신축 5성급 호텔. 우캉루·안푸루 산책권과 징안사·자연박물관 사이에 있고 11호선 장쑤루역이 가까워 가족여행 동선 기준으로 위치 1위예요.',
        familyNote:'한국 현대카드 1 MR → 2 힐튼 포인트 배수 전환으로 1 MR당 15원 이상의 고효율이 기대됩니다. 전환 전 힐튼 앱에서 12/31 스탠더드 리워드 재고와 4인 동반 조건을 꼭 먼저 확인하세요.',
        sourceUrl:'https://www.hilton.com/en/locations/china/shanghai/', sourceLabel:'힐튼 상하이 공식 디렉터리',
        mr:{
          basis:'성인 2명 · 1실 · 4박 (현금 실조회 + 포인트 추정)', program:'Hilton Honors', hotelPoints:'4박 약 128,000~160,000 힐튼 P 추정', cardPoints:'약 64,000~80,000 MR 추정 (1:2 전환 · 약 12.6~15.7원/MR)',
          checkedAt:'2026.12.16 17:10 KST (현금 실조회)',
          previous:'12/15 추정치(1,350위안/박) 대신 12/16 트립닷컴 12/28~1/1 4박 실조회가(총 5,084위안 · 1,271위안/박)를 반영했어요.',
          cashQuote:{value:1271,currency:'CNY',unit:'성인 2명 · 1실 1박 평균',asOf:'2026-12-16',sourceUrl:'https://kr.trip.com/hotels/list?city=2&checkin=2026-12-28&checkout=2027-01-01&optionId=121234856&optionType=Hotel&crn=1&adult=2&children=0&curr=CNY',sourceLabel:'트립닷컴 12/16 4박 실조회',note:'12/28~1/1 힐튼룸 더블침대(퀸 1개) 4박 총액 5,084위안(세금·서비스비 포함, 약 100.7만 원 · 평점 9.3/10, 후기 5,991건)입니다. 포인트 재고는 힐튼 앱에서 확인하세요.'},
          availability:'힐튼 공식 사이트 봇 차단으로 인해 실시간 재고 미검증 상태입니다. MR 전환 전 힐튼 앱에서 12/28~1/1 Standard Room Reward 오픈 여부를 반드시 확인하세요.',
          occupancy:'35~38㎡ 신축 객실(트윈/킹) 및 실내 수영장 보유. 아멕스 플래티넘(힐튼 골드) 보유 시 성인 2명 무료 조식이 제공됩니다.',
          cash:'12/16 실조회 4박 현금 총액은 5,084위안(약 100.7만 원)입니다.',
          note:'우캉루(3일차), 자연박물관·낮잠·서커스(4일차), 장쑤루역 11호선 디즈니(2일차) 모두 가장 균형 잡힌 중심점입니다.',
          links:[url('힐튼 상하이 공식 검색','https://www.hilton.com/en/locations/china/shanghai/'),url('상하이 힐튼 가이드·요금 비교','https://www.cityofpoints.com/hilton-hotels-shanghai-guide/'),url('트립닷컴 12/28~1/1 실시간 요금','https://kr.trip.com/hotels/list?city=2&checkin=2026-12-28&checkout=2027-01-01&optionId=121234856&optionType=Hotel&crn=1&adult=2&children=0&curr=CNY')]
        }
      }),
      base({
        id:'mr-hampton-north-bund', name:'햄튼 바이 힐튼 상하이 노스번드 쓰핑루', localName:'上海北外滩四平路希尔顿欢朋酒店',
        area:'홍커우 · 8·10호선 쓰핑루역', category:'무료 조식 · 힐튼 1:2 실속', art:'urban', lat:31.27122, lng:121.49094,
        description:'중국 본토 햄튼 바이 힐튼은 힐튼 포인트 무료숙박이 가능하고 전 투숙객 따뜻한 무료 조식 뷔페가 포함돼요. 10호선으로 예원·와이탄·우캉루까지 환승 없이 이동합니다.',
        familyNote:'중국 햄튼 특유의 소파베드 구비 객실(28~35㎡)이 많아 4인 가족 실속 숙소로 인기가 높아요. 포인트 예약 대상 기본 객실에 소파베드가 포함되는지 확인하세요.',
        sourceUrl:'https://www.hilton.com/en/locations/china/shanghai/', sourceLabel:'힐튼 상하이 공식 디렉터리',
        mr:{
          basis:'성인 2명 · 1실 · 4박 (무료 조식 · 현금 실조회)', program:'Hilton Honors', hotelPoints:'4박 약 80,000~100,000 힐튼 P 추정', cardPoints:'약 40,000~50,000 MR 추정 (1:2 전환 · 약 13.6~17.0원/MR)',
          checkedAt:'2026.12.16 17:09 KST (현금 실조회)',
          previous:'12/15 추정치(750위안/박) 대비 12/16 실조회 4박 총액은 3,440위안(860위안/박, 조식 포함·무료 취소)으로 확인돼 포인트 전환 효율이 더 높아요.',
          cashQuote:{value:860,currency:'CNY',unit:'조식 포함 · 1실 1박 평균',asOf:'2026-12-16',sourceUrl:'https://kr.trip.com/hotels/list?city=2&checkin=2026-12-28&checkout=2027-01-01&optionId=127002906&optionType=Hotel&crn=1&adult=2&children=0&curr=CNY',sourceLabel:'트립닷컴 12/16 4박 실조회',note:'2025년 오픈 신축(평점 9.4/10 · 후기 2,485건). 12/28~1/1 코지 퀸룸(조식 포함·무료 취소) 4박 총액 3,440위안(세금·서비스비 포함, 약 68.1만 원)입니다.'},
          availability:'MR 전환 전에 힐튼 공식 앱·웹에서 12/28~1/1 4박 포인트 객실 재고와 소파베드 여부를 먼저 조회하세요.',
          occupancy:'전 투숙객 무료 조식 포함(어린이 신장별 무료/할인 기준은 지점 확인). 햄튼 브랜드는 골드·다이아몬드 무료 업그레이드 대상에서는 제외됩니다.',
          cash:'12/16 실조회 4박 현금 총액은 3,440위안(약 68.1만 원, 조식 포함·무료 취소)입니다.',
          note:'1 MR = 2 힐튼 포인트 전환 덕분에 4~5만 MR로 조식 포함 4박을 해결할 수 있는 고효율 선택지입니다.',
          links:[url('힐튼 상하이 공식 검색','https://www.hilton.com/en/locations/china/shanghai/'),url('상하이 힐튼 가이드·요금 비교','https://www.cityofpoints.com/hilton-hotels-shanghai-guide/'),url('트립닷컴 12/28~1/1 실시간 요금','https://kr.trip.com/hotels/list?city=2&checkin=2026-12-28&checkout=2027-01-01&optionId=127002906&optionType=Hotel&crn=1&adult=2&children=0&curr=CNY')]
        }
      }),
      base({
        id:'mr-courtyard-disney', name:'코트야드 바이 메리어트 상하이 국제관광리조트존', localName:'上海国际旅游度假区万怡酒店 · 秀浦路3999弄17号',
        area:'푸동 · 디즈니 리조트 인접', category:'더블침대 2개 · 디즈니·와이탄 셔틀', art:'disney', lat:31.13650, lng:121.63850,
        description:'디즈니랜드 차량 5~8분 거리의 가족 친화 호텔. 디즈니뿐 아니라 11호선 캉신공로역, 와이탄, 푸동·훙차오 공항까지 예약제 무료 셔틀을 운행해요.',
        familyNote:'디럭스 트윈룸에 더블 침대 2개(2 Double Beds) 구성이 있고 키즈클럽·유모차 대여를 지원해 4인 가족 1실 잠자리가 매우 편합니다. 단, 시내 일정일 이동 시간은 길어요.',
        sourceUrl:'https://www.cityofpoints.com/marriott-hotels-shanghai-guide/', sourceLabel:'상하이 메리어트 가이드·객실 정보',
        mr:{
          basis:'더블침대 2개 · 1실 · 4박 (현금 실조회)', program:'Marriott Bonvoy', hotelPoints:'4박 약 60,000~75,000 메리어트 P 추정', cardPoints:'약 60,000~75,000 MR 추정 (현금 특가 2,847위안이 더 유리)',
          checkedAt:'2026.12.16 17:09 KST (현금 실조회)',
          previous:'12/15 추정치(900위안/박)보다 낮은 4박 총액 2,847위안(711.75위안/박, 더블침대 2개·무료 취소) 특가가 확인됐어요.',
          cashQuote:{value:711.75,currency:'CNY',unit:'더블침대 2개 · 1박 평균',asOf:'2026-12-16',sourceUrl:'https://kr.trip.com/hotels/list?city=2&checkin=2026-12-28&checkout=2027-01-01&optionId=5485352&optionType=Hotel&crn=1&adult=2&children=0&curr=CNY',sourceLabel:'트립닷컴 12/16 4박 실조회',note:'12/28~1/1 캠핑 룸(더블 침대 2개·무료 취소·웰컴차이나 10% 할인) 4박 총액 2,847위안(약 56.4만 원)입니다. 메리어트 포인트가 56,000P를 넘으면 1:1 MR 전환보다 현금 특가 결제가 이득입니다.'},
          availability:'12/31 디즈니 불꽃놀이 수요로 조기 마감될 수 있으니 MR 전환 전 메리어트 앱에서 12/28~1/1 포인트 객실과 더블침대 2개 트윈 선택 가능 여부를 확인하세요.',
          occupancy:'32~35㎡ 디럭스 트윈(더블침대 2개) 선택 시 성인 2명과 8세·5세 동반 1실 체류에 매우 적합합니다. 기본 포인트 숙박은 조식 제외입니다.',
          cash:'12/16 실조회 더블침대 2개 객실 4박 현금 총액은 2,847위안(약 56.4만 원, 무료 취소)입니다.',
          note:'현금 특가 기준 60,000~75,000 MR 전환 시 1 MR당 약 7.5~9.4원에 그치므로, 메리어트 앱에서 5.6만 포인트 이하일 때만 전환하고 아니면 현금 특가로 예약하세요.',
          links:[url('상하이 메리어트 가이드','https://www.cityofpoints.com/marriott-hotels-shanghai-guide/'),url('PointsCasa 메리어트 포인트 가치','https://points.casa/guides/marriott-hotels'),url('트립닷컴 12/28~1/1 실시간 요금','https://kr.trip.com/hotels/list?city=2&checkin=2026-12-28&checkout=2027-01-01&optionId=5485352&optionType=Hotel&crn=1&adult=2&children=0&curr=CNY')]
        }
      })
    ]
  };

  // Each pair is the cash total in CNY and the award total in IHG points for
  // that exact stay. Independent searches can round differently from one another.
  const ihgStays = {
    'mr-crowne-noah-square': [[1498,31000],[504,12000],[2002,43000]],
    'mr-crowne-panyu': [[1827,41000],[626,15000],[2453,56000]],
    'mr-hualuxe-changfeng-park': [[2594,59000],[864,21000],[3458,80000]],
    'mr-intercontinental-pudong': [[2902,71000],[1006,null],[3908,null]],
    'mr-holiday-inn-changfeng': [[1922,40000],[567,13000],[2489,53000]],
    'mr-intercontinental-jingan-apartment': [[3323,73000],[1256,30000],[4579,103000]],
    'mr-crowne-xiayang-lake': [[1607,36000],[561,12000],[2168,48000]],
    'mr-atwell-wuning': [[1869,43000],[1097,23000],[2966,66000]],
    'mr-holiday-inn-vista': [[1685,37000],[598,14000],[2283,51000]],
    'mr-holiday-inn-pudong': [[1492,31000],[497,11000],[1989,42000]],
    'mr-hix-north-bund': [[2255,40800],[998,18700],[3253,59500]],
    'mr-holiday-inn-kangqiao': [[1288,29000],[445,10000],[1734,39000]]
  };
  const periods = [
    {label:'12/28~12/31 · 3박',range:'2026-12-28,2026-12-31'},
    {label:'12/31~1/1 · 마지막 1박',range:'2026-12-31,2027-01-01'},
    {label:'12/28~1/1 · 4박 연속',range:'2026-12-28,2027-01-01'}
  ];
  const number = n => n.toLocaleString('ko-KR');
  for (const place of window.TRIP_MR.places) {
    const stays = ihgStays[place.id];
    if (!stays) continue;
    const summary = stays[2][1]
      ? '연속 4박 현금 총액은 '+number(stays[2][0])+'위안(첫 3박 '+number(stays[0][0])+'위안 + 마지막 밤 차액 '+number(stays[1][0])+'위안)이며, 포인트도 3박('+number(stays[0][1])+' IHG)과 12/31('+number(stays[1][1])+' IHG) 합계가 연속 4박('+number(stays[2][1])+' IHG)과 같습니다.'
      : '연속 4박 현금 총액은 '+number(stays[2][0])+'위안(첫 3박 '+number(stays[0][0])+'위안)입니다. 12/31 포인트가 닫혀 있어 첫 3박 '+number(stays[0][1])+' IHG와 마지막 밤 현금 숙박 조합 여부를 호텔·공식 화면에서 확인하세요.';
    place.mr.stayResearch = {
      checkedAt:'2026.12.16 17:05 한국 시각 · 성인 2명, 1실',
      segments:periods.map(({label,range},index) => {
        const [cash,points] = stays[index];
        return {
          label,
          cash:(index===1?'4박 차액 ':'')+number(cash)+'위안',
          points:points ? number(points)+' IHG' : '포인트 미표시',
          sourceLabel:'기간별 재조회',
          sourceUrl:place.priceSourceUrl.replace('hStay=2026-12-28,2027-01-01','hStay='+range)
        };
      }),
      priceSummary:summary,
      notes:'IHG Points Finder 12/16 실시간 4박·3박 조회와 일자별 포인트 달력을 반영했습니다(마지막 1박 현금은 4박·3박 총액의 차액이며 단독 1박 예약 시 요금은 다를 수 있음). 최종 객실·세금·취소 조건은 IHG 공식 예약 화면에서 확인하세요.',
      sourceLabel:'IHG 공식 4박 보상숙박 조회', sourceUrl:place.mr.links[0].url
    };
  }
})();
