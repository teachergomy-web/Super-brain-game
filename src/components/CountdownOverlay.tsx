import React, { useEffect, useRef, useState } from 'react';
import { playCountdownTick } from '../utils/soundFx';

interface CountdownOverlayProps {
  title: string;
  subtitle?: string;
  accentHex: string;
  onComplete: () => void;
}

/**
 * 統一 3 秒倒數畫面（3 → 2 → 1 → 自動進入遊戲或播放影片）
 */
export const CountdownOverlay: React.FC<CountdownOverlayProps> = ({
  title,
  subtitle,
  accentHex,
  onComplete,
}) => {
  const [count, setCount] = useState<number>(3);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    completedRef.current = false;
    setCount(3);
    playCountdownTick(false);

    const t1 = window.setTimeout(() => {
      setCount(2);
      playCountdownTick(false);
    }, 1000);

    const t2 = window.setTimeout(() => {
      setCount(1);
      playCountdownTick(false);
    }, 2000);

    const t3 = window.setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true;
        playCountdownTick(true);
        onCompleteRef.current();
      }
    }, 3000);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="assertive"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0F172A]/82 px-6 text-center backdrop-blur-md"
    >
      <div className="flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-1.5">
          <p className="font-display text-2xl font-black tracking-wide text-white lg:text-4xl">
            {title}
          </p>
          {subtitle && (
            <p className="text-lg font-bold text-slate-200 lg:text-2xl">
              {subtitle}
            </p>
          )}
        </div>

        {/* 巨大的 3、2、1 圓潤立體倒數數字 */}
        <div
          key={count}
          className="animate-pop-in font-display flex h-48 w-48 items-center justify-center rounded-[3rem] text-[7.5rem] leading-none font-black text-white shadow-2xl tabular-nums lg:h-60 lg:w-60 lg:text-[9.5rem]"
          style={{
            backgroundColor: accentHex,
            boxShadow: '0 14px 0 rgba(15, 23, 42, 0.35)',
          }}
        >
          {count}
        </div>

        <p className="font-display text-xl font-bold tracking-widest text-amber-300 lg:text-2xl">
          準備開始！
        </p>
      </div>
    </div>
  );
};
