'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

type Gender = 'male' | 'female';
type Companion = 'solo' | 'couple' | 'friends' | 'family';
type Region = 'domestic' | 'international';
type Purpose = 'sightseeing' | 'relaxation';
type Tempo = 'busy' | 'relaxed';
type Activity = 'hotplace' | 'nature';
type Food = 'waitlist' | 'local';
type Spending = 'frugal' | 'luxury';

const DOMESTIC_DESTINATIONS = [
  { value: 'seoul',     label: '서울 🏙️' },
  { value: 'gyeonggi',  label: '경기도 🌆' },
  { value: 'incheon',   label: '인천 ✈️' },
  { value: 'gangwon',   label: '강원도 🏔️' },
  { value: 'chungcheong', label: '충청도 🌻' },
  { value: 'jeolla',    label: '전라도 🌾' },
  { value: 'busan',     label: '부산 🌊' },
  { value: 'jeju',      label: '제주도 🍊' },
  { value: 'recommend', label: '추천 ⭐' },
  { value: 'other',     label: '기타 📍' },
] as const;

const INTERNATIONAL_DESTINATIONS = [
  { value: 'asia',       label: '아시아 🌏' },
  { value: 'europe',     label: '유럽 🌍' },
  { value: 'america',    label: '아메리카 🌎' },
  { value: 'africa',     label: '아프리카 🦁' },
  { value: 'oceania',    label: '오세아니아 🦘' },
  { value: 'middleeast', label: '중동 🕌' },
  { value: 'recommend',  label: '추천 ⭐' },
  { value: 'other',      label: '기타 📍' },
] as const;

type DomesticDest = typeof DOMESTIC_DESTINATIONS[number]['value'];
type InternationalDest = typeof INTERNATIONAL_DESTINATIONS[number]['value'];
type Destination = DomesticDest | InternationalDest;

function pickRandom(list: readonly { value: string; label: string }[]): string {
  const filtered = list.filter((d) => d.value !== 'recommend' && d.value !== 'other');
  return filtered[Math.floor(Math.random() * filtered.length)].value;
}

function OptionButton({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`py-3 px-4 rounded-2xl font-semibold text-sm sm:text-base transition-all duration-150 ${
        selected
          ? 'bg-sky-500 text-white shadow-md ring-2 ring-sky-400 ring-offset-1'
          : 'bg-white text-sky-800 border-2 border-sky-200 hover:border-sky-400 hover:bg-sky-50'
      }`}
    >
      {children}
    </button>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white rounded-3xl p-5 shadow-sm border border-sky-100">
      <h2 className="text-base font-bold text-sky-900 mb-3">{title}</h2>
      {children}
    </section>
  );
}

export default function PlanPage() {
  const router = useRouter();
  const [days, setDays] = useState<number | null>(null);
  const [gender, setGender] = useState<Gender | null>(null);
  const [companion, setCompanion] = useState<Companion | null>(null);
  const [region, setRegion] = useState<Region | null>(null);
  const [destination, setDestination] = useState<Destination | null>(null);
  const [customDest, setCustomDest] = useState('');
  const [purpose, setPurpose] = useState<Purpose | null>(null);
  const [tempo, setTempo] = useState<Tempo | null>(null);
  const [activity, setActivity] = useState<Activity | null>(null);
  const [food, setFood] = useState<Food | null>(null);
  const [spending, setSpending] = useState<Spending | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isOther = destination === 'other';

  const canStart =
    days !== null &&
    gender !== null &&
    companion !== null &&
    region !== null &&
    destination !== null &&
    (!isOther || customDest.trim().length > 0) &&
    purpose !== null &&
    tempo !== null &&
    activity !== null &&
    food !== null &&
    spending !== null;

  useEffect(() => {
    if (isOther) inputRef.current?.focus();
  }, [isOther]);

  const handleRegionChange = (val: Region) => {
    setRegion(val);
    setDestination(null);
    setCustomDest('');
  };

  const handleDestChange = (val: Destination) => {
    setDestination(val);
    if (val !== 'other') setCustomDest('');
  };

  const handleStart = () => {
    if (!canStart) return;

    let resolvedDest: string = destination!;
    if (resolvedDest === 'recommend') {
      const list = region === 'domestic' ? DOMESTIC_DESTINATIONS : INTERNATIONAL_DESTINATIONS;
      resolvedDest = pickRandom(list);
    } else if (resolvedDest === 'other') {
      resolvedDest = customDest.trim();
    }

    const params = new URLSearchParams({
      days: String(days),
      gender: gender!,
      companion: companion!,
      region: region!,
      destination: resolvedDest,
      purpose: purpose!,
      tempo: tempo!,
      activity: activity!,
      food: food!,
      spending: spending!,
    });
    router.push(`/schedule?${params.toString()}`);
  };

  const destList =
    region === 'domestic'
      ? DOMESTIC_DESTINATIONS
      : region === 'international'
      ? INTERNATIONAL_DESTINATIONS
      : null;

  return (
    <div className="min-h-screen bg-linear-to-b from-sky-100 to-white">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b border-sky-100">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
          <Link href="/" className="text-sky-500 hover:text-sky-700 font-bold text-lg px-1">
            ←
          </Link>
          <h1 className="text-base font-bold text-sky-800">✈️ 여행 설정</h1>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-4">
        <Section title="📅 며칠 여행할까요?">
          <div className="grid grid-cols-10 gap-1.5">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((d) => (
              <button
                key={d}
                onClick={() => setDays(d)}
                className={`aspect-square w-full rounded-full font-bold text-sm transition-all duration-150 ${
                  days === d
                    ? 'bg-sky-500 text-white shadow-md scale-110 ring-2 ring-sky-400 ring-offset-1'
                    : 'bg-sky-50 text-sky-700 border-2 border-sky-200 hover:border-sky-400 hover:scale-105'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </Section>

        <Section title="👤 성별이 어떻게 되세요?">
          <div className="grid grid-cols-2 gap-2">
            <OptionButton selected={gender === 'male'} onClick={() => setGender('male')}>
              남자 👦
            </OptionButton>
            <OptionButton selected={gender === 'female'} onClick={() => setGender('female')}>
              여자 👧
            </OptionButton>
          </div>
        </Section>

        <Section title="👥 누구와 함께?">
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['solo', '혼자 🙋'],
                ['couple', '커플 💑'],
                ['friends', '친구 🧑‍🤝‍🧑'],
                ['family', '가족 👨‍👩‍👧‍👦'],
              ] as [Companion, string][]
            ).map(([val, label]) => (
              <OptionButton key={val} selected={companion === val} onClick={() => setCompanion(val)}>
                {label}
              </OptionButton>
            ))}
          </div>
        </Section>

        <Section title="💳 소비 스타일은?">
          <div className="grid grid-cols-2 gap-2">
            <OptionButton selected={spending === 'frugal'} onClick={() => setSpending('frugal')}>
              알뜰살뜰 실속파 🪙
            </OptionButton>
            <OptionButton selected={spending === 'luxury'} onClick={() => setSpending('luxury')}>
              아낌없이 럭셔리 💎
            </OptionButton>
          </div>
        </Section>

        <Section title="🌍 어디로 갈까요?">
          <div className="grid grid-cols-2 gap-2 mb-3">
            <OptionButton
              selected={region === 'domestic'}
              onClick={() => handleRegionChange('domestic')}
            >
              국내 🇰🇷
            </OptionButton>
            <OptionButton
              selected={region === 'international'}
              onClick={() => handleRegionChange('international')}
            >
              해외 🌏
            </OptionButton>
          </div>

          {destList && (
            <>
              <div className="grid grid-cols-3 gap-2 pt-1 border-t border-sky-100">
                {destList.map(({ value, label }) => (
                  <OptionButton
                    key={value}
                    selected={destination === value}
                    onClick={() => handleDestChange(value as Destination)}
                  >
                    {label}
                  </OptionButton>
                ))}
              </div>

              {isOther && (
                <div className="mt-3">
                  <input
                    ref={inputRef}
                    type="text"
                    value={customDest}
                    onChange={(e) => setCustomDest(e.target.value)}
                    placeholder={
                      region === 'domestic'
                        ? '여행지를 입력해주세요 (예: 강릉)'
                        : '여행지를 입력해주세요 (예: 방콕)'
                    }
                    maxLength={30}
                    className="w-full px-4 py-3 rounded-2xl border-2 border-sky-300 focus:border-sky-500 focus:outline-none text-sky-900 placeholder-sky-300 text-sm font-medium bg-sky-50"
                  />
                </div>
              )}
            </>
          )}
        </Section>

        <Section title="🎯 여행의 목적은?">
          <div className="grid grid-cols-2 gap-2">
            <OptionButton selected={purpose === 'sightseeing'} onClick={() => setPurpose('sightseeing')}>
              관광형 🏛️
            </OptionButton>
            <OptionButton selected={purpose === 'relaxation'} onClick={() => setPurpose('relaxation')}>
              휴양형 🏖️
            </OptionButton>
          </div>
        </Section>

        <Section title="⏱️ 여행의 템포는?">
          <div className="grid grid-cols-2 gap-2">
            <OptionButton selected={tempo === 'busy'} onClick={() => setTempo('busy')}>
              촘촘한 갓생 🔥
            </OptionButton>
            <OptionButton selected={tempo === 'relaxed'} onClick={() => setTempo('relaxed')}>
              느긋한 힐링 🌿
            </OptionButton>
          </div>
        </Section>

        <Section title="🗺️ 활동의 성격은?">
          <div className="grid grid-cols-2 gap-2">
            <OptionButton selected={activity === 'hotplace'} onClick={() => setActivity('hotplace')}>
              로컬 핫플 📸
            </OptionButton>
            <OptionButton selected={activity === 'nature'} onClick={() => setActivity('nature')}>
              자연/풍경 🌄
            </OptionButton>
          </div>
        </Section>

        <Section title="🍽️ 식도락 스타일은?">
          <div className="grid grid-cols-2 gap-2">
            <OptionButton selected={food === 'waitlist'} onClick={() => setFood('waitlist')}>
              웨이팅 맛집 ⭐
            </OptionButton>
            <OptionButton selected={food === 'local'} onClick={() => setFood('local')}>
              로컬 식당 🥢
            </OptionButton>
          </div>
        </Section>

        <div className="pt-2 pb-8">
          <button
            onClick={handleStart}
            disabled={!canStart}
            className={`w-full py-5 font-black text-xl rounded-2xl transition-all duration-200 ${
              canStart
                ? 'bg-sky-500 hover:bg-sky-600 active:scale-95 text-white shadow-lg hover:shadow-xl'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            🚀 여행 시작하기
          </button>
        </div>
      </div>
    </div>
  );
}
