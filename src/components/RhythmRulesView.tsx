import React from 'react';
import { ArrowLeft, ArrowRight, Play, Volume2 } from 'lucide-react';

interface RhythmRulesViewProps {
  onBackHome: () => void;
  onStartGame: () => void;
}

/**
 * 第一種玩法：節奏感挑戰 → 直接進入「字體顏色」解說頁
 * - 移除所有情境圖片
 * - 呈現清晰的字體顏色規則與大字範例圖（「紅」以綠色大字呈現 → 要說出「綠色」）
 */
export const RhythmRulesView: React.FC<RhythmRulesViewProps> = ({
  onBackHome,
  onStartGame,
}) => {
  return (
    <main className="mx-auto flex h-full min-h-0 w-full max-w-[1320px] flex-1 flex-col justify-between gap-3 overflow-hidden px-5 py-3.5 lg:gap-4 lg:px-10 lg:py-4">
      {/* 標題區 */}
      <header className="shrink-0 pr-24">
        <p className="font-display text-base font-black tracking-wider text-[#FF6B4A] lg:text-lg">
          節奏感挑戰 · 主題一
        </p>
        <h1 className="font-display text-3xl font-black text-[#0B1D3A] lg:text-5xl">
          字體顏色
        </h1>
      </header>

      {/* 主體雙欄：左側遊戲規則解說 ＋ 右側「紅（綠色字體）→ 綠色」視覺範例圖 */}
      <section className="grid min-h-0 flex-1 grid-cols-1 items-stretch gap-4 overflow-y-auto lg:grid-cols-12 lg:gap-6">
        {/* 左側：字體顏色規則說明 */}
        <div className="storybook-panel animate-pop-in flex flex-col justify-center gap-4 rounded-[1.75rem] p-5 lg:col-span-6 lg:gap-5 lg:rounded-[2rem] lg:p-7">
          <h2 className="font-display text-xl font-black text-[#FF6B4A] lg:text-2xl">
            遊戲規則
          </h2>

          <ol className="flex flex-col gap-3.5 lg:gap-4">
            <li className="flex items-start gap-4 rounded-2xl bg-[#FFF4EF] p-4 lg:p-5">
              <span className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF6B4A] text-xl font-black text-white tabular-nums lg:h-12 lg:w-12 lg:text-2xl">
                1
              </span>
              <p className="pt-0.5 text-lg leading-relaxed font-black text-[#0B1D3A] lg:text-2xl lg:leading-snug">
                跟著音樂節拍，依照畫面中的題目依序作答。
              </p>
            </li>

            <li className="flex items-start gap-4 rounded-2xl bg-[#FFF4EF] p-4 lg:p-5">
              <span className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF6B4A] text-xl font-black text-white tabular-nums lg:h-12 lg:w-12 lg:text-2xl">
                2
              </span>
              <p className="pt-0.5 text-lg leading-relaxed font-black text-[#0B1D3A] lg:text-2xl lg:leading-snug">
                說出字的<span className="text-[#16A34A]">「顏色」</span>，不是念出字音！
              </p>
            </li>
          </ol>
        </div>

        {/* 右側：大型高對比視覺範例圖 */}
        <div className="storybook-panel animate-pop-in flex flex-col items-center justify-center gap-4 rounded-[1.75rem] bg-white/95 p-5 text-center lg:col-span-6 lg:gap-5 lg:rounded-[2rem] lg:p-7">
          <p className="font-display text-xl font-black tracking-wide text-slate-600 lg:text-2xl">
            作答範例
          </p>

          {/* 視覺範例區塊：綠色大字「紅」 → 要說出「綠色」 */}
          <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row lg:gap-6">
            {/* 題目字卡：大字「紅」用鮮明綠色字體呈現 */}
            <div
              aria-label="範例題目：紅字以綠色字體呈現"
              className="flex h-36 w-36 shrink-0 flex-col items-center justify-center rounded-[1.75rem] border-4 border-emerald-200 bg-[#F0FDF4] shadow-inner lg:h-44 lg:w-44 lg:rounded-[2rem]"
            >
              <span className="font-display select-none text-[6rem] leading-none font-black text-[#16A34A] lg:text-[7.75rem]">
                紅
              </span>
            </div>

            {/* 指向箭頭 */}
            <div
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 rotate-90 items-center justify-center rounded-2xl bg-[#FF6B4A] text-white shadow-sm sm:rotate-0 lg:h-13 lg:w-13"
            >
              <ArrowRight className="h-7 w-7 stroke-[3]" />
            </div>

            {/* 正確答案提示 */}
            <div className="flex flex-col items-center justify-center gap-1.5 rounded-[1.75rem] border-4 border-[#16A34A] bg-[#16A34A] px-6 py-4 text-white shadow-[0_8px_0_#15803D] lg:rounded-[2rem] lg:px-7 lg:py-6">
              <div className="flex items-center gap-2 text-base font-bold text-emerald-100 lg:text-lg">
                <Volume2 className="h-5 w-5 shrink-0" />
                <span>要說出</span>
              </div>
              <span className="font-display whitespace-nowrap text-4xl font-black tracking-wider lg:text-5xl">
                綠色
              </span>
            </div>
          </div>

          <p className="text-base font-bold text-slate-600 lg:text-xl">
            畫面出現「紅」字，但字體是
            <span className="font-black text-[#16A34A]">綠色</span>
            ，正確答案要說出
            <span className="font-black text-[#16A34A]">「綠色」</span>！
          </p>
        </div>
      </section>

      {/* 底部按鈕：返回首頁 ＋ 開始遊戲 */}
      <footer className="flex shrink-0 items-center justify-between gap-4 pt-1">
        <button
          type="button"
          onClick={onBackHome}
          className="storybook-btn flex min-h-[52px] cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-2xl bg-white px-7 py-3 text-lg font-bold text-slate-700 shadow-[0_5px_0_#CBD5E1] ring-2 ring-slate-200 focus-visible:outline-4 focus-visible:outline-[#FF6B4A] lg:text-xl"
        >
          <ArrowLeft className="h-5 w-5 stroke-[2.75]" />
          <span>返回首頁</span>
        </button>

        <button
          type="button"
          onClick={onStartGame}
          className="storybook-btn flex min-h-[54px] cursor-pointer items-center gap-3 whitespace-nowrap rounded-2xl bg-[#FF6B4A] px-9 py-3 text-xl font-black text-white shadow-[0_6px_0_#C93F21] hover:bg-[#F35B39] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#0B1D3A] lg:text-2xl"
        >
          <Play className="h-6 w-6 fill-current" />
          <span>開始遊戲</span>
        </button>
      </footer>
    </main>
  );
};
