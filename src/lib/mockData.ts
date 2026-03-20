import type { Activity, DaySchedule, TripOptions } from './types';

const seoulMainDays: DaySchedule[] = [
  {
    day: 1,
    activities: [
      {
        id: 's1-1',
        time: '09:00',
        place: '경복궁',
        category: 'attraction',
        description: '조선의 법궁, 웅장한 한국 전통 건축 감상',
        address: '서울 종로구 사직로 161',
        tip: '수문장 교대식은 오전 10시, 오후 2시에 열려요!',
      },
      {
        id: 's1-2',
        time: '11:30',
        place: '북촌한옥마을',
        category: 'attraction',
        description: '600년 역사를 품은 전통 한옥 마을 산책',
        address: '서울 종로구 계동길 37',
        tip: '오전 일찍 방문하면 조용하게 감상할 수 있어요',
      },
      {
        id: 's1-3',
        time: '13:00',
        place: '통인시장 도시락카페',
        category: 'food',
        description: '엽전으로 반찬 골라담는 특별한 도시락 체험',
        address: '서울 종로구 자하문로15길 18',
        tip: '기름 떡볶이는 꼭 맛봐야 해요!',
      },
      {
        id: 's1-4',
        time: '15:00',
        place: '삼청동 카페 거리',
        category: 'cafe',
        description: '아기자기한 카페와 갤러리가 늘어선 예술 거리',
        address: '서울 종로구 삼청로',
        tip: '골목골목 숨어있는 카페 찾는 재미가 있어요',
      },
      {
        id: 's1-5',
        time: '18:00',
        place: '광화문 세종마을 음식문화거리',
        category: 'food',
        description: '한정식부터 다양한 한국 요리를 즐길 수 있는 거리',
        address: '서울 종로구 통인동 일대',
        tip: '저녁 시간에는 웨이팅이 있을 수 있어요',
      },
    ],
  },
  {
    day: 2,
    activities: [
      {
        id: 's2-1',
        time: '10:00',
        place: '홍대 거리',
        category: 'attraction',
        description: '젊음의 거리, 독특한 벽화와 길거리 공연 감상',
        address: '서울 마포구 와우산로',
        tip: '주말에는 버스킹 공연을 자주 볼 수 있어요',
      },
      {
        id: 's2-2',
        time: '12:00',
        place: '연남동 맛집',
        category: 'food',
        description: '힙한 연남동의 다국적 음식 거리에서 점심 한 끼',
        address: '서울 마포구 연남동 일대',
        tip: '연트럴파크 근처 식당들은 대부분 맛집이에요',
      },
      {
        id: 's2-3',
        time: '14:00',
        place: '이태원 앤틱가구 거리',
        category: 'attraction',
        description: '다국적 문화가 공존하는 이태원 골목 탐방',
        address: '서울 용산구 이태원로',
        tip: '경리단길도 함께 걸어보세요!',
      },
      {
        id: 's2-4',
        time: '17:00',
        place: '한강공원 (여의도)',
        category: 'attraction',
        description: '한강에서 자전거 타기, 치맥, 야경 감상',
        address: '서울 영등포구 여의동로 330',
        tip: '편의점에서 치킨 배달 가능해요! 한강뷰 최고!',
      },
      {
        id: 's2-5',
        time: '20:00',
        place: '이태원 클럽 & 바 거리',
        category: 'bar',
        description: '이태원의 다양한 분위기의 바에서 즐거운 밤',
        address: '서울 용산구 이태원로 일대',
        tip: '주중에도 분위기 있는 바들이 많아요',
      },
    ],
  },
  {
    day: 3,
    activities: [
      {
        id: 's3-1',
        time: '10:00',
        place: '명동 쇼핑',
        category: 'attraction',
        description: '한국 최대 쇼핑 거리, 길거리 음식과 화장품 쇼핑',
        address: '서울 중구 명동길',
        tip: '명동교자 만두는 줄 서도 먹을 가치가 있어요',
      },
      {
        id: 's3-2',
        time: '12:00',
        place: '명동교자',
        category: 'food',
        description: '70년 전통의 칼국수와 만두가 유명한 노포',
        address: '서울 중구 명동10길 29',
        tip: '오픈 시간에 맞춰 가면 웨이팅을 줄일 수 있어요',
      },
      {
        id: 's3-3',
        time: '14:00',
        place: 'N서울타워',
        category: 'attraction',
        description: '서울의 전경을 한눈에 볼 수 있는 랜드마크',
        address: '서울 용산구 남산공원길 105',
        tip: '케이블카보다 산책로로 올라가면 운동도 되고 경치도 좋아요',
      },
      {
        id: 's3-4',
        time: '16:30',
        place: '코엑스 별마당 도서관',
        category: 'attraction',
        description: '거대한 서가와 독특한 인테리어의 도심 속 도서관',
        address: '서울 강남구 영동대로 513',
        tip: '인스타 명소! 사진 찍기 좋아요',
      },
      {
        id: 's3-5',
        time: '19:00',
        place: '강남 먹자골목',
        category: 'food',
        description: '강남역 인근 다양한 한식, 분식, 고기집',
        address: '서울 강남구 강남대로 일대',
        tip: '강남역 10번 출구 근처에 맛집이 많아요',
      },
      {
        id: 's3-6',
        time: '21:00',
        place: '압구정 디저트 카페',
        category: 'cafe',
        description: '세련된 압구정 카페에서 달콤한 디저트 마무리',
        address: '서울 강남구 압구정로 일대',
        tip: '로데오 거리 주변에 트렌디한 카페들이 모여있어요',
      },
    ],
  },
];

const seoulAltDays: DaySchedule[] = [
  {
    day: 1,
    activities: [
      {
        id: 'sa1-1',
        time: '09:00',
        place: '창덕궁 & 후원',
        category: 'attraction',
        description: '유네스코 세계유산, 비밀의 정원 후원 투어',
        address: '서울 종로구 율곡로 99',
        tip: '후원은 사전 예약 필수! 가이드 투어로 진행돼요',
      },
      {
        id: 'sa1-2',
        time: '11:30',
        place: '낙산공원',
        category: 'attraction',
        description: '서울 성곽길을 따라 걷는 도심 속 힐링 코스',
        address: '서울 종로구 낙산길 41',
        tip: '야경도 아름다워요. 저녁에 다시 와도 좋아요',
      },
      {
        id: 'sa1-3',
        time: '13:00',
        place: '광장시장',
        category: 'food',
        description: '100년 역사의 전통시장, 빈대떡·마약김밥·순대',
        address: '서울 종로구 창경궁로 88',
        tip: '마약김밥은 꼭 먹어봐야 해요! 가격도 착해요',
      },
      {
        id: 'sa1-4',
        time: '15:00',
        place: '동대문 DDP',
        category: 'attraction',
        description: '자하 하디드 설계의 독특한 건축물과 디자인 전시',
        address: '서울 중구 을지로 281',
        tip: '야간에 LED 조명이 켜지면 더욱 아름다워요',
      },
      {
        id: 'sa1-5',
        time: '18:00',
        place: '을지로 포장마차 골목',
        category: 'food',
        description: '힙한 을지로에서 즐기는 레트로 감성 포장마차',
        address: '서울 중구 을지로 일대',
        tip: '을지로 3가역 근처 골목들이 핫플이에요',
      },
    ],
  },
  {
    day: 2,
    activities: [
      {
        id: 'sa2-1',
        time: '10:00',
        place: '익선동 한옥마을',
        category: 'attraction',
        description: '한옥 리모델링 카페·식당이 즐비한 힙한 골목',
        address: '서울 종로구 익선동',
        tip: '평일 오전이 가장 한산하게 즐길 수 있어요',
      },
      {
        id: 'sa2-2',
        time: '11:00',
        place: '익선동 카페',
        category: 'cafe',
        description: '한옥을 개조한 개성 있는 카페에서 브런치',
        address: '서울 종로구 익선동',
        tip: '메뉴도 독특하고 인테리어도 예뻐요',
      },
      {
        id: 'sa2-3',
        time: '13:00',
        place: '청계천',
        category: 'attraction',
        description: '도심 속 청계천을 따라 걷는 여유로운 산책',
        address: '서울 종로구 청계천로',
        tip: '청계천 분수 시간에 맞춰 방문하면 볼거리가 많아요',
      },
      {
        id: 'sa2-4',
        time: '15:00',
        place: '남대문시장',
        category: 'attraction',
        description: '500년 역사의 대한민국 최대 재래시장',
        address: '서울 중구 남대문시장4길 21',
        tip: '갈치조림 골목, 떡볶이 골목 등 먹거리가 풍성해요',
      },
      {
        id: 'sa2-5',
        time: '18:00',
        place: '홍대 라이브클럽',
        category: 'bar',
        description: '홍대 클럽 거리에서 라이브 음악과 함께하는 밤',
        address: '서울 마포구 어울마당로 일대',
        tip: '클럽데이(매달 마지막 금요일)에 방문하면 더욱 신나요',
      },
    ],
  },
  {
    day: 3,
    activities: [
      {
        id: 'sa3-1',
        time: '10:00',
        place: '인사동',
        category: 'attraction',
        description: '전통 공예품·갤러리·찻집이 모인 문화 거리',
        address: '서울 종로구 인사동길',
        tip: '쌈지길 내부 공예품 숍들이 개성 넘쳐요',
      },
      {
        id: 'sa3-2',
        time: '12:00',
        place: '인사동 전통 음식점',
        category: 'food',
        description: '인사동 골목의 전통 한식 맛집에서 점심',
        address: '서울 종로구 인사동길 일대',
        tip: '비빔밥·떡갈비 전문점들이 많아요',
      },
      {
        id: 'sa3-3',
        time: '14:00',
        place: '서촌 (세종마을)',
        category: 'attraction',
        description: '윤동주·이상의 흔적이 남은 조용한 골목길',
        address: '서울 종로구 필운동 일대',
        tip: '겸재정선미술관도 가까이 있어요',
      },
      {
        id: 'sa3-4',
        time: '16:30',
        place: '경의선 책거리',
        category: 'cafe',
        description: '폐선된 경의선 위에 들어선 독립 서점·카페 거리',
        address: '서울 마포구 와우산로 일대',
        tip: '책 좋아하는 분들에게 최고의 산책 코스예요',
      },
      {
        id: 'sa3-5',
        time: '19:00',
        place: '망원동 맛집',
        category: 'food',
        description: '핫플 망원동의 개성 있는 레스토랑에서 저녁',
        address: '서울 마포구 망원동 일대',
        tip: '망원시장에서 신선한 과일도 사먹어보세요',
      },
    ],
  },
];

const tokyoMainDays: DaySchedule[] = [
  {
    day: 1,
    activities: [
      {
        id: 't1-1',
        time: '09:00',
        place: '시부야 스크램블 교차로',
        category: 'attraction',
        description: '세계에서 가장 유명한 교차로, 도쿄의 상징',
        address: '東京都渋谷区道玄坂2丁目',
        tip: '스타벅스 2층에서 내려다보는 뷰가 최고예요',
      },
      {
        id: 't1-2',
        time: '11:00',
        place: '하라주쿠 다케시타 거리',
        category: 'attraction',
        description: '일본 팝 컬처와 독특한 패션의 성지',
        address: '東京都渋谷区神宮前1丁目',
        tip: '크레페는 하라주쿠에서 꼭 먹어봐야 해요!',
      },
      {
        id: 't1-3',
        time: '13:00',
        place: '오모테산도 레스토랑',
        category: 'food',
        description: '도쿄의 샹젤리제, 세련된 레스토랑에서 점심',
        address: '東京都渋谷区神宮前4丁目',
        tip: '오모테산도 힐스 지하 푸드코트도 좋아요',
      },
      {
        id: 't1-4',
        time: '15:30',
        place: '신주쿠 쇼핑',
        category: 'attraction',
        description: '이세탄, 다카시마야 등 백화점과 전자제품 쇼핑',
        address: '東京都新宿区新宿3丁目',
        tip: '돈키호테에서 면세 쇼핑도 추천해요',
      },
      {
        id: 't1-5',
        time: '19:00',
        place: '신주쿠 이자카야',
        category: 'bar',
        description: '골든가이 골목의 아늑한 이자카야에서 하루 마무리',
        address: '東京都新宿区歌舞伎町1丁目',
        tip: '영어 메뉴 있는 곳 많아요. 꼬치구이 꼭 시켜보세요!',
      },
    ],
  },
  {
    day: 2,
    activities: [
      {
        id: 't2-1',
        time: '09:00',
        place: '아사쿠사 센소지',
        category: 'attraction',
        description: '도쿄에서 가장 오래된 사찰, 전통 일본 정취',
        address: '東京都台東区浅草2丁目3-1',
        tip: '나카미세 거리에서 닌교야키(인형빵) 꼭 사먹어요!',
      },
      {
        id: 't2-2',
        time: '11:00',
        place: '우에노 공원',
        category: 'attraction',
        description: '도쿄국립박물관과 넓은 공원에서 여유로운 시간',
        address: '東京都台東区上野公園',
        tip: '벚꽃 시즌에는 최고의 꽃구경 명소예요',
      },
      {
        id: 't2-3',
        time: '13:00',
        place: '아키하바라 라멘 맛집',
        category: 'food',
        description: '전자상가 아키하바라에서 진한 국물 라멘 한 그릇',
        address: '東京都千代田区外神田',
        tip: '이치란 라멘 혼밥 시스템 꼭 체험해봐요',
      },
      {
        id: 't2-4',
        time: '15:00',
        place: '아키하바라 전자상가',
        category: 'attraction',
        description: '세계 최대의 전자제품·애니메이션 문화 성지',
        address: '東京都千代田区外神田1丁目',
        tip: '요도바시카메라에서 전자제품 면세 쇼핑 가능해요',
      },
      {
        id: 't2-5',
        time: '18:30',
        place: '긴자 맛집',
        category: 'food',
        description: '도쿄 최고급 쇼핑가 긴자에서 특별한 저녁',
        address: '東京都中央区銀座',
        tip: '긴자 식스 내 레스토랑들 분위기 좋아요',
      },
    ],
  },
  {
    day: 3,
    activities: [
      {
        id: 't3-1',
        time: '10:00',
        place: '모리 미술관 (롯폰기)',
        category: 'attraction',
        description: '53층 전망대와 현대미술 전시를 함께 즐기는 공간',
        address: '東京都港区六本木6-10-1',
        tip: '도쿄 전망을 한눈에 볼 수 있어요',
      },
      {
        id: 't3-2',
        time: '12:30',
        place: '롯폰기 점심',
        category: 'food',
        description: '롯폰기 힐스 주변 다양한 레스토랑에서 점심',
        address: '東京都港区六本木',
        tip: '롯폰기 힐스 B1 푸드코트도 알차요',
      },
      {
        id: 't3-3',
        time: '14:00',
        place: '오다이바',
        category: 'attraction',
        description: '레인보우 브릿지와 자유의 여신상이 보이는 베이 뷰',
        address: '東京都江東区青海',
        tip: '다이버시티 1층 실물 크기 건담 포토스팟 놓치지 마세요',
      },
      {
        id: 't3-4',
        time: '17:00',
        place: '시모키타자와',
        category: 'attraction',
        description: '빈티지 의류와 라이브 음악의 보헤미안 동네',
        address: '東京都世田谷区北沢',
        tip: '빈티지 숍 탐방은 2-3시간 여유 있게 잡아요',
      },
      {
        id: 't3-5',
        time: '20:00',
        place: '시모키타자와 바',
        category: 'bar',
        description: '아늑한 라이브 클럽과 개성 있는 바에서 마지막 밤',
        address: '東京都世田谷区北沢2丁目',
        tip: '입장료 있는 라이브 클럽은 고퀄리티 공연을 즐길 수 있어요',
      },
    ],
  },
];

const CATEGORY_ICONS: Record<Activity['category'], string> = {
  attraction: '🏛️',
  food: '🍽️',
  cafe: '☕',
  bar: '🍺',
  accommodation: '🏨',
  nature: '🌿',
  transport: '✈️',
  shopping: '🛍️',
};

export { CATEGORY_ICONS };

function filterActivities(activities: Activity[]): Activity[] {
  return activities;
}

export function getMockSchedule(options: TripOptions): DaySchedule[] {
  const isInternational = options.region === 'international';
  const mainTemplates = isInternational ? tokyoMainDays : seoulMainDays;

  return Array.from({ length: options.days }, (_, i) => {
    const template = mainTemplates[i % mainTemplates.length];
    return {
      day: i + 1,
      activities: filterActivities(
        template.activities.map((a) => ({ ...a, id: `${a.id}-d${i + 1}` }))
      ),
    };
  });
}

export function getAlternativeSchedule(
  current: DaySchedule[],
  changedDays: Set<number>,
  changedActivities: Set<string>,
  options: TripOptions
): DaySchedule[] {
  const isInternational = options.region === 'international';
  const altTemplates = isInternational ? tokyoMainDays : seoulAltDays;
  const ts = Date.now();

  return current.map((daySchedule) => {
    if (changedDays.has(daySchedule.day)) {
      const altTemplate = altTemplates[(daySchedule.day - 1) % altTemplates.length];
      return {
        day: daySchedule.day,
        activities: filterActivities(
          altTemplate.activities.map((a) => ({ ...a, id: `${a.id}-alt-d${daySchedule.day}-${ts}` }))
        ),
      };
    }

    const dayActivityIds = new Set(daySchedule.activities.map((a) => a.id));
    const hasChangedActivity = [...changedActivities].some((id) => dayActivityIds.has(id));

    if (hasChangedActivity) {
      const altTemplate = altTemplates[(daySchedule.day - 1) % altTemplates.length];
      const altPool = filterActivities(altTemplate.activities);

      return {
        day: daySchedule.day,
        activities: daySchedule.activities.map((activity, idx) => {
          if (changedActivities.has(activity.id)) {
            const alt = altPool[idx % altPool.length];
            return {
              ...alt,
              id: `${alt.id}-alt-${ts}-${idx}`,
              time: activity.time,
            };
          }
          return activity;
        }),
      };
    }

    return daySchedule;
  });
}

const DESTINATION_LABELS: Record<string, string> = {
  // 국내
  seoul:   '서울 🏙️',
  incheon: '인천 ✈️',
  busan:   '부산 🌊',
  jeolla:  '전라도 🌾',
  jeju:    '제주도 🍊',
  other:   '국내 여행 🇰🇷',
  // 해외
  asia:       '아시아 🌏',
  europe:     '유럽 🌍',
  america:    '아메리카 🌎',
  africa:     '아프리카 🦁',
  oceania:    '오세아니아 🦘',
  middleeast: '중동 🕌',
};

export function getDestination(options: TripOptions): string {
  // 기타 직접 입력값은 DESTINATION_LABELS에 없으므로 그대로 반환
  return DESTINATION_LABELS[options.destination] ?? `${options.destination} 📍`;
}
