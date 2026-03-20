export interface Activity {
  id: string;
  time: string;
  place: string;
  category: 'attraction' | 'food' | 'cafe' | 'bar' | 'accommodation' | 'nature' | 'transport' | 'shopping';
  description: string;
  address: string;
  tip?: string;
}

export interface DaySchedule {
  day: number;
  activities: Activity[];
}

export interface TripOptions {
  days: number;
  gender: string;
  companion: string;
  region: string;
  destination: string;
  purpose: string;    // 관광형 | 휴양형
  tempo: string;      // 촘촘한 갓생 | 느긋한 힐링
  activity: string;   // 로컬 핫플 | 자연/풍경
  food: string;       // 웨이팅 맛집 | 로컬 식당
  spending: string;   // 알뜰살뜰 실속파 | 아낌없이 럭셔리
}
