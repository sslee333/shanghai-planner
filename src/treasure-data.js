// The public Trip.com search quotes one hotel in each booking window. Prices include taxes and service charges.
(() => {
  'use strict';
  const property = 'https://kr.trip.com/hotels/shanghai-hotel-detail-136203428/shanghai-the-bund-nanjing-road-pedestrian-street-treasure-hotel/';
  const offer = (arrival, departure, children = 0) => 'https://kr.trip.com/hotels/list?city=2&checkin='+arrival+'&checkout='+departure+'&optionId=136203428&optionType=Hotel&crn=1&adult=2&children='+children+'&curr=KRW'+(children ? '&ages=8%2C5' : '');
  const firstThree = offer('2026-12-28','2026-12-31');
  const lastNight = offer('2026-12-31','2027-01-01');
  const fourNights = offer('2026-12-28','2027-01-01');
  const family = offer('2026-12-28','2027-01-01',2);
  const listing = 'https://www.booking.com/hotel/cn/shang-hai-wai-tan-nan-jing-dong-lu-bu-xing-jie-zhen-bao-jiu-dian.ko.html';
  const unit = '성인 2명 · 1실 1박 평균';
  const quoteNote = '12/16 조회 기준 12/28~1/1 트레저 프리미엄 더블 4박 총 902,287원(위안 표시 4,478위안 · 12/11 753,604원 대비 148,683원 상승, 잔여 3실 표시). 폭 1.8m 퀸 침대 1개, 세금·서비스비 포함, 무료 취소 조건입니다.';
  window.TRIP_TREASURE = {
    release:'2026-12-16',
    place:{
      id:'h-treasure-nanjing', kind:'hotel', name:'상하이 와이탄 난징루 보행가 트래저 호텔',
      localName:'上海外滩南京路步行街珍宝酒店', address:'上海市黄浦区河南中路505号',
      area:'황푸 · 난징둥루역', category:'난징루 산책 · 와이탄', art:'urban',
      lat:31.24097, lng:121.47946, status:'candidate', notes:'',
      description:'허난중루 505호 진싱빌딩에 2026년 문을 열었습니다. 트립닷컴 표기로 난징둥루역(2·10호선)은 100m 이내, 난징루 보행가는 약 200m예요. 와이탄까지 걸을 수 있고 트립닷컴의 대표 지점까지는 1.8km입니다.',
      familyNote:'성인 2명과 8세·5세를 넣어도 4박 902,287원(12/16 기준)이 표시됐습니다. 네 식구가 폭 1.8m 퀸 한 개를 함께 쓰며 간이침대 추가는 불가해요. 침대가 더 필요하면 침실 2개·더블 3개의 프리미엄 패밀리 스위트가 있으며 해당 날짜 요금은 별도입니다.',
      sourceUrl:property, sourceLabel:'트립닷컴 · 객실, 주소 및 어린이 정책',
      priceValue:225573, priceHigh:null, currency:'KRW', priceUnit:unit, priceNote:quoteNote,
      priceSourceUrl:fourNights, priceSourceLabel:'트립닷컴 한국 · 여행일 4박 실조회',
      stayResearch:{
        checkedAt:'2026.12.16 17:06 KST',
        sourceLabel:'가족 4명 · 8세와 5세 포함 4박 다시 조회', sourceUrl:family,
        cashQuote:{value:225573,currency:'KRW',unit,asOf:'2026-12-16',note:quoteNote,sourceUrl:fourNights,sourceLabel:'트립닷컴 한국 · 여행일 4박 실조회'},
        segments:[
          {label:'12/28~12/31 · 첫 3박',cash:'570,152원',points:'',note:'1박 평균 190,052원(위안 표시 총 2,828위안 · 1박 943위안). 12/11 조회(476,204원)보다 93,948원 올랐습니다.',sourceUrl:firstThree,sourceLabel:'첫 3박 · 성인 2명 가격 확인'},
          {label:'12/31~1/1 · 마지막 1박',cash:'332,135원',points:'',note:'위안 표시 1,650위안으로 첫 3박 평균보다 142,083원 비싸며, 12/11 조회(277,400원) 대비 54,735원 인상됐습니다.',sourceUrl:lastNight,sourceLabel:'마지막 1박 · 성인 2명 가격 확인'},
          {label:'12/28~1/1 · 전체 4박',cash:'902,287원',points:'',note:'1박 평균 225,573원(위안 표시 총 4,478위안 · 1박 1,120위안). 성인 2명과 가족 4인(8세·5세 포함) 모두 동일하며, 3박+1박 합계와 같습니다.',sourceUrl:fourNights,sourceLabel:'전체 4박 · 성인 2명 가격 확인'}
        ],
        priceSummary:'확인한 한국 트립닷컴의 최저 표시가는 세 구간 모두 동일한 프리미엄 더블의 웰컴차이나 특가였습니다. 세금·서비스비를 포함하고 무료 취소로 표시됐습니다. 조식 포함 여부와 취소 마감은 결제 화면에서 확인하세요. 다른 판매처에서 같은 조건의 여행일 총액은 확인하지 못했어요.',
        notes:'디즈니리조트역까지는 2호선→룽양루역 16호선→뤄산루역 11호선으로 약 50분(두 번 환승)입니다. 한 번만 갈아타려면 10호선 자오퉁대학역에서 11호선을 타세요. 대기, 공원 입구까지 도보와 보안 검색은 별도예요. 조식을 현장에서 추가하면 성인 68위안, 17세 이하 48위안입니다.',
        reviewSummary:'트립닷컴 9.7/10(668건), 부킹닷컴 8.6/10(5건, 위치 10/10). 부킹닷컴 이용자들도 지하철 접근성과 직원 응대를 좋게 평가했어요. 트립닷컴은 청결 9.8, 위치 9.6, 서비스 9.7이었습니다. 12/5 후기는 지하철 접근성과 친절한 응대를, 12/10 후기는 객실 온도와 숙면을 좋게 봤어요. 12/7 후기는 입구가 눈에 띄지 않고 아침 외벽 공사가 들렸다고 했습니다. 도로 쪽 버스 소리와 옆방 소리를 들은 후기도 있어요.',
        reviewSources:[
          {label:'트립닷컴 · 한국어 투숙객 후기',url:property},
          {label:'부킹닷컴 · Zhenbao Hotel의 평점과 후기 수',url:listing},
          {label:'씨트립 · 도로·객실 소음에 관한 후기',url:'https://hotels.ctrip.com/hotels/136203428.html'}
        ]
      }
    }
  };
})();
