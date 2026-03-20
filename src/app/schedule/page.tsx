import { Suspense } from 'react';

export const dynamic = 'force-dynamic';
import ScheduleContent from './ScheduleContent';

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-sky-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-sky-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-sky-600 font-semibold">일정 불러오는 중...</p>
      </div>
    </div>
  );
}

export default function SchedulePage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <ScheduleContent />
    </Suspense>
  );
}
