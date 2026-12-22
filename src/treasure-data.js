// The public Trip.com search quotes one hotel in each booking window. Prices include taxes and service charges.
(() => {
  'use strict';
  const property = 'https://kr.trip.com/hotels/shanghai-hotel-detail-136203428/shanghai-the-bund-nanjing-road-pedestrian-street-treasure-hotel/';
  const offer = (arrival, departure, children = 2) => 'https://kr.trip.com/hotels/list?city=2&checkin='+arrival+'&checkout='+departure+'&optionId=136203428&optionType=Hotel&crn=1&adult=2&children='+children+'&curr=KRW'+(children ? '&ages=8%2C5' : '');
  const firstThree = offer('2026-12-28','2026-12-31');
  const lastNight = offer('2026-12-31','2027-01-01');
  const fourNights = offer('2026-12-28','2027-01-01');
  const family = fourNights;
  const listing = 'https://www.booking.com/hotel/cn/shang-hai-wai-tan-nan-jing-dong-lu-bu-xing-jie-zhen-bao-jiu-dian.ko.html';
  const unit = '가족 4인 · 연속 4박 미표시';
  const quoteNote = '12/22 가족 4인 연속 4박 미표시. 3박과 1박 분리 시 총 1,205,276원이며 객실이 달라집니다.';
  window.TRIP_TREASURE = {
    release:'2026-12-22',
    place:{
      id:'h-treasure-nanjing', kind:'hotel', name:'상하이 와이탄 난징루 보행가 트래저 호텔',
      localName:'上海外滩南京路步行街珍宝酒店', address:'上海市黄浦区河南中路505号',
      area:'황푸 · 난징둥루역', category:'난징루 산책 · 와이탄', art:'urban',
      lat:31.24097, lng:121.47946, status:'candidate', notes:'',
      description:'허난중루 505호 진싱빌딩에 2026년 문을 열었습니다. 트립닷컴 표기로 난징둥루역(2·10호선)은 100m 이내, 난징루 보행가는 약 200m예요. 와이탄까지 걸을 수 있고 트립닷컴의 대표 지점까지는 1.8km입니다.',
      familyNote:'첫 3박은 퀸과 싱글 각 1개, 마지막 밤은 퀸 1개입니다. 아동 정원과 객실 이동을 확인하세요.',
      sourceUrl:property, sourceLabel:'트립닷컴 · 객실, 주소 및 어린이 정책',
      priceValue:null, priceHigh:null, currency:'KRW', priceUnit:unit, priceNote:quoteNote,
      priceSourceUrl:fourNights, priceSourceLabel:'트립닷컴 한국 · 여행일 4박 실조회',
      stayResearch:{
        checkedAt:'2026.12.22 17:41 KST',
        sourceLabel:'가족 4명 · 8세와 5세 포함 4박 다시 조회', sourceUrl:family,
        segments:[
          {label:'12/28~12/31 · 첫 3박',cash:'875,449원',note:'패밀리룸 · 퀸 1개와 싱글 1개 · 무료 취소',sourceUrl:firstThree,sourceLabel:'가족 4인 · 3박'},
          {label:'12/31~1/1 · 마지막 1박',cash:'329,827원',note:'프리미엄 더블 · 퀸 1개 · 무료 취소',sourceUrl:lastNight,sourceLabel:'가족 4인 · 1박'},
          {label:'12/28~1/1 · 전체 4박',cash:'연속 객실 미표시',note:quoteNote,sourceUrl:fourNights,sourceLabel:'가족 4인 · 4박'}
        ],
        priceSummary:quoteNote+' 세금과 서비스비 포함. 예약 전 두 객실의 정원과 무료 취소 마감일을 확인하세요.',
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
