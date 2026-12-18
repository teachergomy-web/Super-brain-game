import React from 'react';

interface StorybookBackdropProps {
  variant?: 'sky' | 'warm' | 'celebration';
}

/**
 * 柔和 3D 童話風格平滑背景（純漸層與圓滑山丘雲朵，絕不使用波點、網點或點狀裝飾）
 */
export const StorybookBackdrop: React.FC<StorybookBackdropProps> = ({
  variant = 'sky',
}) => {
  const gradientClass =
    variant === 'celebration'
      ? 'from-[#FFF9E6] via-[#FFF3D6] to-[#EAF8FF]'
      : variant === 'warm'
        ? 'from-[#F0F9FF] via-[#F8FCFF] to-[#FFF9EE]'
        : 'from-[#DFF2FF] via-[#F2FAFF] to-[#FFFBF0]';

  return (
    <div
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden bg-gradient-to-b ${gradientClass}`}
      aria-hidden="true"
    >
      {/* 柔和陽光光暈 */}
      <div
        className="absolute -top-28 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            variant === 'celebration'
              ? 'radial-gradient(circle, rgba(253,224,71,0.55) 0%, rgba(255,255,255,0) 70%)'
              : 'radial-gradient(circle, rgba(254,240,138,0.45) 0%, rgba(255,255,255,0) 70%)',
        }}
      />

      {/* 左上柔和雲朵 */}
      <svg
        className="absolute left-[-4%] top-[6%] w-64 text-white/80 lg:w-80"
        viewBox="0 0 320 120"
        fill="none"
      >
        <path
          d="M52 104h216c24 0 40-15 40-34 0-18-14-32-34-34-6-21-26-36-50-36-20 0-37 10-46 25-7-5-16-8-26-8-22 0-40 16-43 37-2-1-5-1-8-1-22 0-39 14-39 32 0 11 10 19 20 19z"
          fill="currentColor"
        />
      </svg>

      {/* 右上柔和雲朵 */}
      <svg
        className="absolute right-[-3%] top-[10%] w-56 text-white/75 lg:w-72"
        viewBox="0 0 320 120"
        fill="none"
      >
        <path
          d="M46 104h228c22 0 38-14 38-32 0-17-14-30-32-32-8-22-29-38-55-38-21 0-40 11-49 28-8-6-18-9-29-9-23 0-42 16-45 38-20 2-36 14-36 30 0 9 9 15 20 15z"
          fill="currentColor"
        />
      </svg>

      {/* 底部童話綠丘層次 */}
      <svg
        className="absolute bottom-0 left-0 h-[26vh] w-full min-h-[120px]"
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 150C210 80 430 90 690 148C950 206 1210 112 1440 132V260H0V150Z"
          fill="#D7F3E3"
          fillOpacity="0.65"
        />
        <path
          d="M0 196C290 136 560 226 890 176C1130 140 1310 162 1440 192V260H0V196Z"
          fill="#BFEAD1"
          fillOpacity="0.72"
        />
      </svg>
    </div>
  );
};
