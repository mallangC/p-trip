'use client';

import { useState, useCallback, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import type { TripOptions, DaySchedule, Activity } from '@/lib/types';
import { getDestination, CATEGORY_ICONS } from '@/lib/mockData';
import { generateSchedule, updateSchedule, type ActivityToChange } from '@/lib/api';



function ensureIds(days: DaySchedule[]): DaySchedule[] {
  return days.map((d) => ({
    ...d,
    activities: d.activities.map((a, i) => ({
      ...a,
      id: a.id || `${d.day}-${i}`,
    })),
  }));
}

function parseOptions(params: URLSearchParams): TripOptions {
  return {
    days: Number(params.get('days') ?? 3),
    gender: params.get('gender') ?? 'male',
    companion: params.get('companion') ?? 'friends',
    region: params.get('region') ?? 'domestic',
    destination: params.get('destination') ?? 'seoul',
    purpose: params.get('purpose') ?? 'sightseeing',
    tempo: params.get('tempo') ?? 'relaxed',
    activity: params.get('activity') ?? 'hotplace',
    food: params.get('food') ?? 'local',
    spending: params.get('spending') ?? 'frugal',
  };
}

const COMPANION_LABELS: Record<string, string> = {
  solo: '혼자', couple: '커플', friends: '친구', family: '가족',
};

const SPENDING_LABELS: Record<string, string> = {
  frugal: '실속파', luxury: '럭셔리',
};

function ActivityRow({
  activity, checked, onToggle,
}: {
  activity: Activity; checked: boolean; onToggle: () => void;
}) {
  const isAccommodation = activity.category === 'accommodation';
  const checkIn = new Date(); checkIn.setDate(checkIn.getDate() + 1);
  const checkOut = new Date(); checkOut.setDate(checkOut.getDate() + 2);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  const agodaUrl = `https://kr.trip.com/hotels/list?searchWord=${encodeURIComponent(activity.place)}&searchType=H&checkin=${fmt(checkIn)}&checkout=${fmt(checkOut)}&crn=1&adult=2&curr=KRW&locale=ko-KR&allianceid=7978391&sid=301201587`;

  return (
    <tr
      className={`border-b border-sky-100 transition-colors cursor-pointer ${checked ? 'bg-sky-50' : 'hover:bg-gray-50'}`}
      onClick={onToggle}
    >
      <td className="px-3 py-3 w-8">
        <input type="checkbox" checked={checked} onChange={onToggle}
          onClick={(e) => e.stopPropagation()}
          className="w-4 h-4 rounded accent-sky-500 cursor-pointer" />
      </td>
      <td className="px-2 py-3 whitespace-nowrap">
        <span className="text-xs font-mono bg-sky-100 text-sky-700 px-2 py-1 rounded-full">
          {activity.time}
        </span>
      </td>
      <td className="px-2 py-3 text-center text-lg" title={activity.category}>
        {CATEGORY_ICONS[activity.category]}
      </td>
      <td className="px-3 py-3">
        <p className="font-bold text-sky-900 text-sm">{activity.place}</p>
        <p className="text-gray-500 text-xs mt-0.5">{activity.description}</p>
        {activity.tip && activity.tip !== 'null' && (
          <p className="text-amber-600 text-xs mt-1">
            <span className="font-semibold">💡</span> {activity.tip}
          </p>
        )}
        {isAccommodation && (
          <a
            href={agodaUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 mt-2 px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white text-xs font-bold rounded-full transition-colors"
          >
            🏨 트립닷컴에서 찾기
          </a>
        )}
      </td>
      <td className="px-3 py-3 hidden sm:table-cell">
        <p className="text-gray-400 text-xs">{activity.address}</p>
      </td>
    </tr>
  );
}

function DayCard({
  daySchedule, selectedDays, selectedActivities, onToggleDay, onToggleActivity,
}: {
  daySchedule: DaySchedule;
  selectedDays: Set<number>;
  selectedActivities: Set<string>;
  onToggleDay: (day: number) => void;
  onToggleActivity: (id: string, day: number) => void;
}) {
  const { day, activities } = daySchedule;
  const isDaySelected = selectedDays.has(day);
  const selectedCount = activities.filter(a => isDaySelected || selectedActivities.has(a.id)).length;
  const isIndeterminate = !isDaySelected && selectedCount > 0 && selectedCount < activities.length;
  const isAllSelected = isDaySelected || (activities.length > 0 && selectedCount === activities.length);

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-sky-100 overflow-hidden">
      <div
        className={`flex items-center gap-3 px-5 py-4 cursor-pointer transition-colors ${isDaySelected ? 'bg-sky-500' : 'bg-sky-50 hover:bg-sky-100'}`}
        onClick={() => onToggleDay(day)}
      >
        <input type="checkbox" checked={isAllSelected}
          ref={(el) => { if (el) el.indeterminate = isIndeterminate; }}
          onChange={() => onToggleDay(day)}
          onClick={(e) => e.stopPropagation()}
          className="w-4 h-4 rounded accent-sky-500 cursor-pointer" />
        <h3 className={`font-black text-lg ${isDaySelected ? 'text-white' : 'text-sky-800'}`}>
          Day {day}
        </h3>
        {selectedCount > 0 && !isDaySelected && (
          <span className="ml-auto text-xs text-sky-500 font-semibold">
            {selectedCount}/{activities.length} 선택됨
          </span>
        )}
        {isDaySelected && (
          <span className="ml-auto text-xs text-white/80 font-semibold">전체 선택됨 ✓</span>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-sky-100 bg-gray-50/50">
              <th className="px-3 py-2 w-8" />
              <th className="px-2 py-2 text-left text-xs text-gray-400 font-semibold">시간</th>
              <th className="px-2 py-2 text-xs text-gray-400 font-semibold">분류</th>
              <th className="px-3 py-2 text-left text-xs text-gray-400 font-semibold">장소 & 설명</th>
              <th className="px-3 py-2 text-left text-xs text-gray-400 font-semibold hidden sm:table-cell">주소</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((activity) => (
              <ActivityRow
                key={activity.id}
                activity={activity}
                checked={isDaySelected || selectedActivities.has(activity.id)}
                onToggle={() => onToggleActivity(activity.id, day)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function ScheduleContent() {
  const searchParams = useSearchParams();
  const scheduleParam = searchParams.get('schedule');
  const options = parseOptions(searchParams);

  const [schedule, setSchedule] = useState<DaySchedule[]>([]);
  const [isGenerating, setIsGenerating] = useState(true);
  const [generateError, setGenerateError] = useState<string | null>(null);
  const [selectedDays, setSelectedDays] = useState<Set<number>>(new Set());
  const [selectedActivities, setSelectedActivities] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    if (scheduleParam) {
      try {
        const decoded = JSON.parse(decodeURIComponent(escape(atob(scheduleParam)))) as DaySchedule[];
        setSchedule(ensureIds(decoded));
      } catch {
        setGenerateError('공유 링크가 올바르지 않아요.');
      }
      setIsGenerating(false);
      return;
    }

    generateSchedule(options)
      .then((days) => {
        setSchedule(ensureIds(days));
        setIsGenerating(false);
      })
      .catch((err: Error) => {
        setGenerateError(err.message);
        setIsGenerating(false);
      });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasSelection = selectedDays.size > 0 || selectedActivities.size > 0;

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2500);
  }, []);

  const handleToggleDay = (day: number) => {
    setSelectedDays((prev) => {
      const next = new Set(prev);
      if (next.has(day)) {
        next.delete(day);
      } else {
        next.add(day);
        const dayActivities = schedule.find((d) => d.day === day)?.activities ?? [];
        setSelectedActivities((prevA) => {
          const nextA = new Set(prevA);
          dayActivities.forEach((a) => nextA.delete(a.id));
          return nextA;
        });
      }
      return next;
    });
  };

  const handleToggleActivity = (id: string, day: number) => {
    if (selectedDays.has(day)) {
      const dayActivities = schedule.find((d) => d.day === day)?.activities ?? [];
      setSelectedDays((prev) => { const next = new Set(prev); next.delete(day); return next; });
      setSelectedActivities((prev) => {
        const next = new Set(prev);
        dayActivities.forEach((a) => { if (a.id !== id) next.add(a.id); });
        return next;
      });
    } else {
      setSelectedActivities((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
          const dayActivities = schedule.find((d) => d.day === day)?.activities ?? [];
          const allSelected = dayActivities.every((a) => next.has(a.id));
          if (allSelected) {
            dayActivities.forEach((a) => next.delete(a.id));
            setSelectedDays((prevD) => { const nextD = new Set(prevD); nextD.add(day); return nextD; });
          }
        }
        return next;
      });
    }
  };

  const handleChangeSchedule = async () => {
    setIsLoading(true);

    // 교체할 활동 목록 (날짜, 인덱스, 카테고리 포함)
    const activitiesToChange: ActivityToChange[] = schedule.flatMap((d) => {
      if (selectedDays.has(d.day)) {
        return d.activities.map((a, idx) => ({
          day: d.day, index: idx, category: a.category, time: a.time, currentPlace: a.place,
        }));
      }
      return d.activities
        .map((a, idx) => ({ day: d.day, index: idx, category: a.category, time: a.time, currentPlace: a.place, selected: selectedActivities.has(a.id) }))
        .filter((x) => x.selected)
        .map(({ selected: _, ...rest }) => rest);
    });

    try {
      const updatedDays = await updateSchedule(schedule, activitiesToChange, options);
      setSchedule(ensureIds(updatedDays));
      setSelectedDays(new Set());
      setSelectedActivities(new Set());
      showToast('✅ 일정이 변경됐어요!');
    } catch {
      showToast('❌ 일정 변경에 실패했어요');
    } finally {
      setIsLoading(false);
    }
  };

  const handleShare = async () => {
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(schedule))));
    const params = new URLSearchParams(searchParams.toString());
    params.set('schedule', encoded);
    const shareUrl = `${window.location.origin}/schedule?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('🔗 링크가 복사됐어요!');
    } catch {
      showToast('❌ 링크 복사에 실패했어요');
    }
  };

  const destination = getDestination(options);

  // 일정 생성 중
  if (isGenerating) {
    return (
      <div className="min-h-screen bg-sky-50 flex flex-col items-center justify-center gap-6 px-4">
        <div className="text-6xl animate-bounce">✈️</div>
        <div className="text-center">
          <p className="text-xl font-black text-sky-800">AI가 일정을 짜는 중이에요</p>
          <p className="text-sky-500 mt-1 text-sm">{destination} {options.days}일 맞춤 일정 생성 중...</p>
        </div>
        <div className="w-10 h-10 border-4 border-sky-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // 오류
  if (generateError) {
    return (
      <div className="min-h-screen bg-sky-50 flex flex-col items-center justify-center gap-4 px-4">
        <div className="text-5xl">😥</div>
        <p className="text-lg font-bold text-sky-800">일정 생성에 실패했어요</p>
        <p className="text-sm text-gray-500">{generateError}</p>
        <Link href="/plan" className="px-6 py-3 bg-sky-500 text-white font-bold rounded-2xl">
          다시 시도하기
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-50">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b border-sky-100">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link href="/plan" className="text-sky-500 hover:text-sky-700 font-bold text-lg px-1">←</Link>
          <div>
            <h1 className="text-base font-black text-sky-800">{destination} {options.days}일 여행</h1>
            <p className="text-xs text-gray-400">
              {COMPANION_LABELS[options.companion]} · {SPENDING_LABELS[options.spending]}
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        <div className="bg-sky-100 rounded-2xl px-4 py-3 text-sm text-sky-700">
          <span className="font-bold">💡 팁:</span> 변경할 날짜나 일정을 선택한 후 아래 버튼을 눌러봐요!
        </div>

        {schedule.map((daySchedule) => (
          <DayCard
            key={daySchedule.day}
            daySchedule={daySchedule}
            selectedDays={selectedDays}
            selectedActivities={selectedActivities}
            onToggleDay={handleToggleDay}
            onToggleActivity={handleToggleActivity}
          />
        ))}

        <div className="flex flex-col gap-3 pt-2 pb-8">
          <button
            onClick={handleChangeSchedule}
            disabled={!hasSelection || isLoading}
            className={`w-full py-4 rounded-2xl font-black text-lg transition-all duration-200 ${
              hasSelection && !isLoading
                ? 'bg-sky-500 hover:bg-sky-600 active:scale-95 text-white shadow-lg hover:shadow-xl'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin inline-block" />
                AI가 새 일정 짜는 중...
              </span>
            ) : '🔄 일정 변경하기'}
          </button>

          <button
            onClick={handleShare}
            className="w-full py-4 bg-white border-2 border-sky-300 hover:border-sky-500 hover:bg-sky-50 active:scale-95 text-sky-600 font-black text-lg rounded-2xl transition-all duration-200"
          >
            🔗 공유하기
          </button>
        </div>
      </div>

      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white text-sm font-semibold px-5 py-3 rounded-full shadow-xl animate-fade-in">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
