// Public rates were inspected on 2026-12-05 in rooms selected for 2026-12-28 to 2027-01-01.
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
  const news = 'https://newsroom.hyundaicard.com/front/board/항공-마일리지부터-호텔까지…10월-연휴-여행-풍성하게-만드는-현대카드';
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
  const base = o => Object.assign({
    kind:'hotel', localName:'', area:'', category:'', description:'', familyNote:'', lat:null, lng:null,
    status:'candidate', notes:'', sourceUrl:'', sourceLabel:'', priceValue:null, priceHigh:null,
    currency:'CNY', priceUnit:'', priceNote:'', priceSourceUrl:'', priceSourceLabel:'', art:'hotel'
  },o);
  const all = 'ALL 아코르';
  const allLinks = id => [url('여행 날짜·자녀 나이로 공식 조회',check(id)),url('호텔의 객실·포인트 이용 안내',accor(id))];
  window.TRIP_MR = {
    release:'2026-12-05-mr3-five-star',
    intro:'성인 2명·1실·4박 조건입니다. 5성 중 노아 스퀘어는 51,000 IHG, 우캉루·디즈니 이동이 편한 판위루는 61,000 IHG로 조회됐어요. 아이와 쉬기 좋은 화럭스 창펑공원과 푸동 인터컨티넨탈도 비교해 보세요. 4명 모두 묵을 때는 객실 정원과 추가금을 별도로 확인하세요.',
    policies:[
      {
        program:'ALL 아코르',
        rate:'현대 아멕스 3.5 MR → 1 ALL 리워드 포인트',
        terms:'본인 명의 ALL 계정이 필요해요. 온라인에서 1,000 ALL(3,500 MR 상당)은 €20, 2,000 ALL(7,000 MR 상당)은 €40이며 그 이후에는 2,000 ALL 단위입니다. 중국 본토 현장에서는 500 ALL로 €10부터 할인해요. 일부 세금·요금은 제외됩니다. MR 전환 최소량·신청 단위·소요 시간·취소 가능 여부는 신청 화면에서 확인하세요.',
        sources:[url('현대 아멕스 제휴 전환 약관',conversion),url('ALL 한국어 숙박 차감 약관 10조',rules),url('현대카드 MR 포털',portal)]
      },
      {
        program:'IHG One Rewards',
        rate:'한국 현대카드 공식 전환처 · 국내 비교자료는 1 MR → 1 IHG',
        terms:'발급사는 IHG 제휴를 확인합니다. 현재 비율·최소량·단위·반영 시간·역전환 조건은 비로그인 공식 화면에서 확인되지 않았어요. 회원 화면에 표시될 MR과 IHG 수량을 먼저 대조하세요. 호텔 취소 기한 안에 복원되는 보상 포인트는 IHG 계정으로 돌아옵니다.',
        sources:[url('현대카드 공식 제휴 안내',news),url('뱅크마이스터 한국 카드 비교자료',bank),url('IHG 보상숙박·취소 안내',igRules),url('현대카드 MR 포털',portal)]
      },
      {
        program:'힐튼·메리어트와 MR 직접 결제',
        rate:'국내 전환 제휴 확인 · 힐튼·메리어트 한국 비율은 포털에서 확인',
        terms:'현대카드는 힐튼 아너스와 메리어트 본보이 전환도 안내합니다. 한국에서 발급받은 카드의 전환 조건을 포털에서 확인하세요. MR 포털에서 호텔을 직접 결제하고 부족한 금액을 카드로 낼 수도 있습니다. 이때 필요한 MR과 객실 가격은 포털 견적에 따릅니다.',
        sources:[url('현대카드 공식 제휴 안내',news),url('현대카드 MR 직접 사용 안내',hyundai),url('현대카드 MR 포털',portal)]
      }
    ],
    places:[
      base({
        id:'mr-holiday-inn-changfeng', name:'홀리데이 인 & 스위트 상하이 창펑', localName:'上海长风套房假日酒店 · 同普路428号2幢',
        area:'푸퉈 · 창펑공원', category:'적은 포인트 · 공원 근처', art:'park', lat:31.22980, lng:121.38271,
        description:'창펑공원 가까운 공원 산책형 숙소예요. 비교한 IHG 호텔 중 4박을 가장 적은 포인트로 예약할 수 있는 후보입니다.',
        familyNote:'더블 침대 2개를 갖춘 객실은 판매처 정원 4명이지만, 보상 예약에서 이 객실형이 나오는지 확인하세요. 디즈니까지는 시내를 가로질러요.',
        sourceUrl:ihgSite('holidayinn','SHACS'), sourceLabel:'IHG 공식 호텔·주소',
        priceValue:553.75, priceUnit:'여행일 성인 2인 · 현금 1박 평균',
        priceNote:'12/5 독립 조회에서 성인 2명 1실의 4박 현금가는 2,215위안이었습니다. 포인트 숙박에 추가되는 금액과 가족 4인 견적은 별도입니다.',
        priceSourceUrl:ihgTracker('SHACS','Holiday Inn & Suites Shanghai Changfeng'), priceSourceLabel:'성인 2인 · 4박 포인트와 현금 비교',
        mr:{
          basis:'성인 2명 · 1실 · 4박', program:'IHG One Rewards', hotelPoints:'4박 49,000 IHG', cardPoints:'전환이 1대1이면 49,000 MR',
          availability:'12/5 15:54 한국 시각 IHG Points Finder의 성인 2명·1실 4박 결과입니다. IHG 공식 예약 화면에서 현재 차감량과 4박 재고를 확인하세요.',
          occupancy:'공식 스탠더드에 더블 침대 2개 선택지가 있어요. 판매처는 해당 객실을 41㎡·정원 4명으로 표시하며, 보상 객실형과 자녀 동반 조건은 미확인입니다.',
          cash:'현금 전액 결제 대안은 4박 2,215위안입니다. 포인트 숙박에 별도로 부과되는 금액은 공식 결제 단계에서 확인하세요.',
          note:'12/28부터 날짜순으로 12,000 + 12,000 + 12,000 + 13,000 IHG입니다. 현대카드 회원 화면에서 실제 전환 비율과 신청 단위를 확인하세요.',
          links:[...ihgLinks('holidayinn','SHACS','Holiday Inn & Suites Shanghai Changfeng'),url('호텔스닷컴 객실별 정원','https://www.hotels.com/ho3766518592/')]
        }
      }),
      base({
        id:'mr-crowne-noah-square', name:'크라운 플라자 상하이 노아 스퀘어', localName:'上海圣诺亚皇冠假日酒店 · 金沙江路1699号',
        area:'푸퉈 · 전베이루역', category:'적은 포인트 · 쇼핑몰', art:'urban', lat:31.23434, lng:121.37278,
        description:'진사장루의 쇼핑 단지 안에 있어 저녁을 가까이에서 해결할 수 있어요. 실내 수영장과 13호선 전베이루역이 가까운 푸퉈의 5성 숙소입니다.',
        familyNote:'38㎡ 스탠더드는 싱글 침대 2개 또는 킹 1개입니다. 2인으로 조회한 보상 객실의 침대와 자녀 2명 동반 가능 여부는 별도 확인하세요.',
        sourceUrl:ihgSite('crowneplaza','SHGNS'), sourceLabel:'IHG 공식 호텔·교통·수영장',
        priceValue:532, priceUnit:'여행일 성인 2인 · 현금 1박 평균',
        priceNote:'12/5 독립 사이트에서 4박 현금 2,128위안을 확인했습니다. 별도로 포인트만 사용한 예약의 세금·조식·아동 비용은 미확인입니다.',
        priceSourceUrl:ihgTracker('SHGNS','Crowne Plaza Shanghai Noah Square'), priceSourceLabel:'성인 2인 · 4박 포인트와 현금 비교',
        mr:{
          stars:putuoGrade('푸퉈구 정부가 진사장루 1699호의 이 호텔을 5성(five star)으로 안내합니다.'),
          basis:'성인 2명 · 1실 · 4박', program:'IHG One Rewards', hotelPoints:'4박 51,000 IHG', cardPoints:'전환이 1대1이면 51,000 MR',
          availability:'12/5 17:06 한국 시각, 독립 사이트 IHG Points Finder의 4박 연속 조회입니다. IHG의 현재 포인트와 보상 객실 재고를 전환 전에 다시 확인하세요.',
          occupancy:'공식 스탠더드는 38㎡, 싱글 2개 또는 킹 1개입니다. 보상 할당 객실의 침대와 실제 4인 정원은 미확인입니다.',
          cash:'2인 1실의 현금 전액 결제 대안은 4박 2,128위안입니다. 포인트 예약에 남을 수 있는 세금과 추가금은 공식 결제 화면에서 확인하세요.',
          note:'12/28부터 12,000 + 12,000 + 13,000 + 14,000 IHG입니다. 이번에 확인한 5성 IHG 후보 중 4박 차감이 가장 적었어요.',
          links:[...ihgLinks('crowneplaza','SHGNS','Crowne Plaza Shanghai Noah Square'),url('푸퉈구 정부 5성 표기',starPutuo)]
        }
      }),
      base({
        id:'mr-crowne-panyu', name:'크라운 플라자 상하이 · 판위루', localName:'上海银星皇冠假日酒店 · 番禺路400号',
        area:'창닝 · 신화루와 우캉루', category:'도심 산책 · 디즈니 11호선', art:'urban', lat:31.20463, lng:121.42489,
        description:'신화루의 가로수길에서 우캉루 산책을 이어가기 좋아요. 가까운 교통대학역에서 지하철 11호선을 타면 디즈니까지 환승 없이 갈 수 있습니다.',
        familyNote:'공식 스탠더드는 31㎡에 트윈 2개 또는 킹 1개입니다. 아이 2명까지 같은 방에 머물 수 있는지와 간이 침대 비용을 호텔에 확인하세요.',
        sourceUrl:ihgSite('crowneplaza','SHGCH'), sourceLabel:'IHG 공식 시설·위치',
        priceValue:640.75, priceUnit:'여행일 성인 2인 · 현금 1박 평균',
        priceNote:'12/5 독립 조회에서 성인 2명 1실의 4박 현금가는 2,563위안이었습니다. 포인트 숙박의 세금·현장 요금은 결제 화면에서 확인하세요.',
        priceSourceUrl:ihgTracker('SHGCH','Crowne Plaza Shanghai'), priceSourceLabel:'성인 2인 · 4박 포인트와 현금 비교',
        mr:{
          stars:cityGrade('문화관광국 명부에 판위루 400호의 上海银星皇冠假日酒店이 5성(五星级)으로 등록돼 있어요.'),
          basis:'성인 2명 · 1실 · 4박', program:'IHG One Rewards', hotelPoints:'4박 61,000 IHG', cardPoints:'전환이 1대1이면 61,000 MR',
          availability:'12/5 16:01 한국 시각 IHG Points Finder의 성인 2명·1실 4박 결과입니다. 실제 예약 가능한 객실은 IHG에서 재확인하세요.',
          occupancy:'스탠더드는 31㎡ 트윈 또는 킹입니다. 성인 2명 검색이며 보상객실의 침대 유형, 자녀 정원과 추가 침구는 미확인입니다.',
          cash:'현금 전액 결제 대안은 4박 2,563위안입니다. 보상숙박의 최종 추가금과 조식 포함 여부는 미확인입니다.',
          note:'12/28부터 16,000 + 14,000 + 15,000 + 16,000 IHG입니다. 창펑보다 12,000점 더 들고, 산책과 디즈니를 함께 즐기기 편한 위치예요.',
          links:[...ihgLinks('crowneplaza','SHGCH','Crowne Plaza Shanghai'),url('호텔 공식 교통대학역·디즈니 노선 안내','https://www.ihg.com/crowneplaza/hotels/cn/zh/shanghai/shgch/hoteldetail')]
        }
      }),
      base({
        id:'mr-hualuxe-changfeng-park', name:'화럭스 상하이 창펑공원', localName:'上海大华长风华邑酒店 · 大渡河路388弄1号',
        area:'푸퉈 · 창펑공원역', category:'공원 산책 · 15호선', art:'park', lat:31.22650, lng:121.39010,
        description:'창펑공원과 15호선 역 가까이에서 쉬기 좋은 5성 호텔입니다. 공원 전망과 실내 온수 수영장이 있고, 어린이 전용 풀은 현재 임시 휴장이라고 호텔이 안내합니다.',
        familyNote:'12/28~1/1 성인 2명·1실로 조회했습니다. 보상 방의 침대와 4인 정원을 확인하세요. 어린이 풀 재개일은 미정이며, 일반 수영장도 매월 첫 영업일 전후에 정기 점검이 있어요.',
        sourceUrl:'https://www.ihg.com.cn/hualuxe/hotels/cn/zh/shanghai/shasc/hoteldetail', sourceLabel:'IHG 공식 시설·어린이 풀 임시 휴장 공지',
        priceValue:798.50, priceUnit:'여행일 성인 2인 · 현금 1박 평균',
        priceNote:'12/5 독립 조회의 4박 현금 전액은 3,194위안입니다. 같은 호텔 보상숙박의 추가금이나 가족 4인 요금은 재확인하세요.',
        priceSourceUrl:ihgTracker('SHASC','HUALUXE Shanghai Changfeng Park'), priceSourceLabel:'성인 2인 · 4박 포인트와 현금 비교',
        mr:{
          stars:putuoGrade('푸퉈구 정부가 다두허루 388농 1호의 화럭스 창펑공원을 5성(five star)으로 안내합니다.'),
          basis:'성인 2명 · 1실 · 4박', program:'IHG One Rewards', hotelPoints:'4박 88,000 IHG', cardPoints:'전환이 1대1이면 88,000 MR',
          availability:'12/5 17:07 한국 시각, 독립 사이트 IHG Points Finder에서 4박 연속 포인트가 표시됐습니다. 공식 예약 재고는 바뀔 수 있어요.',
          occupancy:'성인 2명 1실 기준이며 보상 객실의 침대 구성, 호수 전망, 8세·5세 동반 가능 여부는 확인되지 않았어요.',
          cash:'같은 조건의 4박 현금 전액은 3,194위안입니다. 조식과 자녀 동반 비용, 보상숙박의 세금이나 현장 요금은 별도로 확인하세요.',
          note:'12/28부터 21,000 + 21,000 + 23,000 + 23,000 IHG입니다. 인근의 홀리데이 인 & 스위트 창펑은 다른 호텔이에요.',
          links:[url('IHG 공식 보상숙박 조회 · 성인 2명',ihgBook('SHASC')),url('4박 포인트·현금 조회 · 독립 비교 사이트',ihgTracker('SHASC','HUALUXE Shanghai Changfeng Park')),url('IHG 공식 객실 안내','https://www.ihg.com/hualuxe/hotels/gb/en/shanghai/shasc/hoteldetail/hotel-room-rates'),url('푸퉈구 정부 5성 표기',starPutuo)]
        }
      }),
      base({
        id:'mr-intercontinental-pudong', name:'인터컨티넨탈 상하이 푸동', localName:'上海锦江汤臣洲际大酒店 · 张杨路777号',
        area:'푸동 · 스지다다오역', category:'푸동 중심 · 지하철 4개 노선', art:'tower', lat:31.23160, lng:121.51723,
        description:'푸동 루자쭈이 금융지구의 5성 호텔입니다. 스지다다오역에서 2·4·6·9호선을 이용할 수 있어 강 건너 시내와 푸동을 오가기 편해요.',
        familyNote:'35㎡ 객실에 트윈 2개 또는 킹 1개 선택지가 있습니다. 2인 포인트 견적에 네 식구가 들어가는 객실과 조식이 포함되는지는 미확인입니다.',
        sourceUrl:ihgSite('intercontinental','SHGHA'), sourceLabel:'IHG 공식 호텔·시설',
        priceValue:1184, priceUnit:'여행일 성인 2인 · 현금 1박 평균',
        priceNote:'12/5 독립 사이트의 성인 2명·1실 4박 현금 대안은 4,736위안이었어요. 1위안=200원 계획 환율로 1박 약 23.7만 원입니다.',
        priceSourceUrl:ihgTracker('SHGHA','InterContinental Shanghai Pudong'), priceSourceLabel:'성인 2인 · 4박 포인트와 현금 비교',
        mr:{
          stars:cityGrade('문화관광국 명부에 장양루 777호의 上海锦江汤臣洲际大酒店이 5성(五星级)으로 등록돼 있어요.'),
          basis:'성인 2명 · 1실 · 4박', program:'IHG One Rewards', hotelPoints:'4박 117,000 IHG', cardPoints:'전환이 1대1이면 117,000 MR',
          availability:'12/5 17:06 한국 시각, 독립 사이트 IHG Points Finder에서 성인 2명·1실로 4박 연속 조회했습니다. 실제 예약은 IHG에서 다시 확인하세요.',
          occupancy:'호텔 공식 객실 안내에 35㎡ 디럭스 트윈 또는 킹이 있습니다. 보상 객실형과 4인 동반 조건은 공식 결제 전에 확인하세요.',
          cash:'같은 조건의 현금 전액 결제 대안은 4박 4,736위안입니다. 포인트 사용 시의 현장 추가금·조식·아동 요금은 미확인입니다.',
          note:'12/28부터 27,000 + 25,000 + 29,000 + 36,000 IHG입니다. 12/31 숙박의 차감량이 가장 커요.',
          links:[...ihgLinks('intercontinental','SHGHA','InterContinental Shanghai Pudong'),url('상하이시 문화관광국 5성 명부',starCity)]
        }
      }),
      base({
        id:'mr-intercontinental-jingan-apartment', name:'인터컨티넨탈 상하이 징안 서비스드 아파트', localName:'上海静安洲际行政公寓 · 长安西路59号',
        area:'징안 · 쑤저우허', category:'도심 상급 · 세탁기와 주방', art:'river', lat:31.24576, lng:121.44596,
        description:'쑤저우허 근처의 서비스드 아파트로 객실마다 세탁기와 오븐, 냉장고가 있어요. 시내에서 지내며 아이 빨래나 간단한 식사를 해결하기 좋습니다.',
        familyNote:'공식 클래식 객실은 31~39㎡이며 킹 또는 퀸 침대 1개예요. 2베드룸도 있지만 이 포인트로 배정되는 객실과 자녀 정원은 확인이 필요합니다.',
        sourceUrl:ihgSite('intercontinental','SHAES'), sourceLabel:'IHG 공식 아파트·위치',
        priceValue:1216.25, priceUnit:'여행일 성인 2인 · 현금 1박 평균',
        priceNote:'12/5 독립 조회에서 성인 2명 1실의 4박 현금가는 4,865위안이었습니다. 1위안=200원의 계획 환율로 1박 약 24.3만 원입니다.',
        priceSourceUrl:ihgTracker('SHAES',"InterContinental Shanghai Jing'an Serviced Apt."), priceSourceLabel:'성인 2인 · 4박 포인트와 현금 비교',
        mr:{
          basis:'성인 2명 · 1실 · 4박', program:'IHG One Rewards', hotelPoints:'4박 107,000 IHG', cardPoints:'전환이 1대1이면 107,000 MR',
          availability:'12/5 16:02 한국 시각 IHG Points Finder의 4박 결과입니다. 징안 서비스드 아파트 조건이며, 같은 지역의 인터컨티넨탈 일반 호텔은 별도 숙소입니다.',
          occupancy:'클래식은 31~39㎡로 킹 또는 퀸 침대 1개입니다. 공식 객실 안내에는 124㎡ 2베드룸도 있지만, 보상숙박으로의 배정이나 자녀 정원은 확인되지 않았어요.',
          cash:'현금 전액 결제 대안은 4박 4,865위안입니다. 포인트로 결제 시 별도 세금·현장 요금과 아동 비용은 미확인입니다.',
          note:'12/28부터 23,000 + 25,000 + 29,000 + 30,000 IHG입니다. 주방·세탁 시설이 꼭 필요한지, 크라운 플라자 대비 추가 46,000점의 값어치가 있는지 비교하세요.',
          links:ihgLinks('intercontinental','SHAES',"InterContinental Shanghai Jing'an Serviced Apt.")
        }
      }),
      base({
        id:'mr-grand-mercure', name:'그랜드 머큐어 상하이 훙차오', localName:'上海虹桥美爵酒店 · 仙霞路369号',
        area:'창닝 · 구베이 인근', category:'5성 호텔 · 4인 2실 대안', art:'urban', lat:31.20822, lng:121.39187,
        description:'창닝 셴샤루의 5성 호텔로 40㎡ 수페리어 트윈을 골라요. 2인 1실 요금과 네 식구가 침대를 하나씩 쓸 수 있는 가족 2실 요금을 모두 확인했어요.',
        familyNote:'가족 상품은 싱글 침대가 총 4개예요. 연결문이 보장되지 않아 인접 객실을 요청하고, 성인 한 명씩 아이와 함께 머무는 배정도 고려하세요.',
        sourceUrl:accor('6694'), sourceLabel:'아코르 공식 객실·시설',
        priceValue:524.70, priceUnit:'여행일 성인 2인 · 1실 1박 평균',
        priceNote:'12/5 공식 조회. 2인 트윈 1실 4박 2,098.80위안(€291.37), 4인 가족 2실은 4박 4,197.60위안(€582.74)입니다. 2인 요금은 세금·수수료 포함, 조식 제외, 선결제 없이 현지 12/28 18시 전 무료 취소 조건이었어요.',
        priceSourceUrl:check('6694','2'), priceSourceLabel:'공식 4박 · 성인 2인 1실',
        mr:{
          stars:{level:5,sourceLabel:'아코르 공식 호텔 등급',sourceUrl:accor('6694'),note:'아코르가 셴샤루 369호 호텔을 5성으로 표기합니다. 이용 후기 평점과 별개예요.'},
          basis:'성인 2명 · 1실 · 4박', program:all, hotelPoints:'2,000 ALL을 쓰면 4박 총액에서 €40 할인', cardPoints:'7,000 MR 상당 + 약 €251.37',
          availability:'12/5 아코르 공식 4박 검색에서 성인 2명·트윈 1실과 가족 4명·트윈 2실이 각각 표시됐어요. 두 요금의 최종 포인트 적용액은 회원 결제 화면에서 확인하세요.',
          occupancy:'성인 2명은 40㎡ 수페리어 트윈 1실입니다. 성인 2명과 8세·5세 검색 시 패밀리 앤 코 상품에 트윈 2실이 포함됐어요.',
          cash:'2인 1실 현금 4박 €291.37, 2,000 ALL 사용 시 약 €251.37. 가족 2실은 현금 4박 €582.74, 같은 포인트 사용 시 약 €542.74입니다.',
          note:'성인 2인 요금에 42,000 MR 상당 → 12,000 ALL → €240 할인이면 약 €51.37이 남아요. 전환 단위·적격 금액·적용 환율에 따라 달라집니다.',
          links:[url('여행 날짜 · 성인 2인 공식 조회',check('6694','2')),url('여행 날짜 · 4인 가족 2실 공식 조회',check('6694')),url('공식 객실·포인트 이용 안내',accor('6694')),url('가족 상품의 두 번째 객실·연결문 조건',family)]
        }
      }),
      base({
        id:'mr-novotel-suites-hongqiao', name:'노보텔 스위트 상하이 훙차오', localName:'上海虹桥诺富特全套房酒店 · 沪青平公路1583号',
        area:'칭푸 · 훙차오 서쪽', category:'가족 4인 대안 · 복층', art:'hotel', lat:31.17462, lng:121.29480,
        description:'88㎡ 복층 아파트에 주방과 세탁기가 있어요. 낮잠이나 빨래가 중요한 가족에게 어울리고, 도심과 디즈니 이동 시간은 더 길어요.',
        familyNote:'킹 1개와 싱글 1개를 네 식구가 나눠 써요. 추가 침구가 필요한지, 다섯 살 아이가 오르내릴 복층 계단에 난간이 있는지 확인하세요.',
        sourceUrl:accor('B3D0'), sourceLabel:'아코르 공식 아파트·시설',
        priceValue:1124.26, priceUnit:'여행일 4인 · 1박 평균',
        priceNote:'12/5 공식 조회. 스탠더드 복층 아파트 1실 4박 4,497.02위안(€624.30). 세금·수수료 포함, 조식 제외, 선결제 없음. 현지 12/27 18시 전 무료 취소 조건이었어요.',
        priceSourceUrl:check('B3D0'), priceSourceLabel:'공식 4박 가족 아파트 요금',
        mr:{
          basis:'가족 4인 · 1실 · 4박', program:all, hotelPoints:'4박 요금에서 2,000 ALL을 쓰면 €40 할인',
          cardPoints:'7,000 MR 상당 + 약 €584.30',
          availability:'12/5 공식 검색에서 성인 2명과 8세·5세의 복층 아파트 1실이 4박 연속 표시됐습니다. 이 요금의 최종 포인트 적용액은 회원 결제 화면에서 확인해요.',
          occupancy:'스탠더드 아파트 88㎡, 정원 4명. 킹 1개와 싱글 1개의 복층 1실입니다.',
          cash:'현금 4박 4,497.02위안(€624.30). 2,000 ALL 적용 시 현금 잔액 약 €584.30입니다.',
          note:'98,000 MR 상당 → 28,000 ALL → €560 할인 시 약 €64.30이 남습니다. 실제 전환 단위·적격 금액·정산 환율은 재확인하세요.',
          links:allLinks('B3D0')
        }
      })
    ]
  };
})();
