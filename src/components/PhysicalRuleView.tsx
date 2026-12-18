import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface PhysicalRuleViewProps {
  title: string;
  rules: string[];
  accentHex: string;
  surfaceBg: string;
  onBackHome: () => void;
}

/**
 * 實體遊戲規則頁（第二種玩法：聽力雷達、第三種玩法：感應接龍）
 * 已移除所有圖片，放大規則文字版面以利教室投影清晰閱讀，下方僅保留返回首頁按鈕。
 */
export const PhysicalRuleView: React.FC<PhysicalRuleViewProps> = ({
  title,
  rules,
  accentHex,
  surfaceBg,
  onBackHome,
}) => {
  return (
    <main className="mx-auto flex h-full w-full max-w-[1160px] flex-1 flex-col justify-between gap-5 px-6 py-5 lg:gap-7 lg:px-10 lg:py-7">
      {/* 遊戲名稱 */}
      <header className="shrink-0">
        <p
          className="font-display text-lg font-black tracking-wider lg:text-xl"
          style={{ color: accentHex }}
        >
          遊戲規則說明
        </p>
        <h1 className="font-display text-4xl font-black text-[#0B1D3A] lg:text-6xl">
          {title}
        </h1>
      </header>

      {/* 全寬清晰條列遊戲規則（無插圖） */}
      <section className="storybook-panel animate-pop-in flex min-h-0 flex-1 flex-col justify-center rounded-[2.25rem] p-7 lg:p-10">
        <ol className="flex flex-col gap-5 lg:gap-6">
          {rules.map((rule, index) => (
            <li
              key={index}
              className="flex items-start gap-5 rounded-2xl p-5 lg:p-6"
              style={{ backgroundColor: surfaceBg }}
            >
              <span
                className="font-display flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl text-3xl font-black text-white tabular-nums lg:h-15 lg:w-15 lg:text-4xl"
                style={{ backgroundColor: accentHex }}
              >
                {index + 1}
              </span>
              <p className="pt-1.5 text-xl leading-relaxed font-black text-[#0B1D3A] lg:text-3xl lg:leading-snug">
                {rule}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 下方僅保留：返回首頁按鈕 */}
      <footer className="flex shrink-0 items-center justify-start">
        <button
          type="button"
          onClick={onBackHome}
          className="storybook-btn flex min-h-[58px] cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-2xl bg-white px-8 py-3.5 text-lg font-bold text-slate-700 shadow-[0_5px_0_#CBD5E1] ring-2 ring-slate-200 focus-visible:outline-4 focus-visible:outline-sky-500 lg:text-xl"
        >
          <ArrowLeft className="h-5 w-5 stroke-[2.75]" />
          <span>返回首頁</span>
        </button>
      </footer>
    </main>
  );
};
