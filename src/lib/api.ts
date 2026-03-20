import { supabase } from './supabase';
import type { TripOptions, DaySchedule, Activity } from './types';

function addIds(days: DaySchedule[]): DaySchedule[] {
  return days.map((d) => ({
    ...d,
    activities: d.activities.map((a: Activity, i: number) => ({
      ...a,
      id: a.id ?? `${d.day}-${i}`,
    })),
  }));
}

export interface ActivityToChange {
  day: number;
  index: number;
  category: string;
  time: string;
  currentPlace: string;
}

export async function generateSchedule(options: TripOptions): Promise<DaySchedule[]> {
  const { data, error } = await supabase.functions.invoke('generate-schedule', {
    body: options,
  });
  if (error) throw new Error(error.message);
  return addIds(data.days);
}

export async function updateSchedule(
  currentSchedule: DaySchedule[],
  activitiesToChange: ActivityToChange[],
  options: TripOptions
): Promise<DaySchedule[]> {
  const { data, error } = await supabase.functions.invoke('update-schedule', {
    body: { currentSchedule, activitiesToChange, options },
  });
  if (error) throw new Error(error.message);
  return addIds(data.days);
}
