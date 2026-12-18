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
    <main className="mx-auto flex h-full w-full max-w-[1320px] flex-1 flex-col justify-between gap-4 px-6 py-5 lg:gap-6 lg:px-10 lg:py-6">
      {/* 標題區 */}
      <header className="shrink-0">
        <p className="font-display text-lg font-black tracking-wider text-[#FF6B4A] lg:text-xl">
          節奏感挑戰 · 主題一
        </p>
        <h1 className="font-display text-4xl font-black text-[#0B1D3A] lg:text-6xl">
          字體顏色
        </h1>
      </header>

      {/* 主體雙欄：左側遊戲規則解說 ＋ 右側「紅（綠色字體）→ 綠色」視覺範例圖 */}
      <section className="grid min-h-0 flex-1 grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-7">
        {/* 左側：字體顏色規則說明 */}
        <div className="storybook-panel animate-pop-in flex flex-col justify-center gap-6 rounded-[2rem] p-7 lg:col-span-6 lg:p-9">
          <h2 className="font-display text-2xl font-black text-[#FF6B4A] lg:text-3xl">
            遊戲規則
          </h2>

          <ol className="flex flex-col gap-5">
            <li className="flex items-start gap-4 rounded-2xl bg-[#FFF4EF] p-5">
              <span className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF6B4A] text-2xl font-black text-white tabular-nums">
                1
              </span>
              <p className="pt-1 text-xl leading-relaxed font-black text-[#0B1D3A] lg:text-3xl lg:leading-snug">
                跟著音樂節拍，依照畫面中的題目依序作答。
              </p>
            </li>

            <li className="flex items-start gap-4 rounded-2xl bg-[#FFF4EF] p-5">
              <span className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF6B4A] text-2xl font-black text-white tabular-nums">
                2
              </span>
              <p className="pt-1 text-xl leading-relaxed font-black text-[#0B1D3A] lg:text-3xl lg:leading-snug">
                說出字的<span className="text-[#16A34A]">「顏色」</span>，不是念出字音！
              </p>
            </li>
          </ol>
        </div>

        {/* 右側：大型高對比視覺範例圖 */}
        <div className="storybook-panel animate-pop-in flex flex-col items-center justify-center gap-6 rounded-[2rem] bg-white/95 p-7 text-center lg:col-span-6 lg:p-9">
          <p className="font-display text-2xl font-black tracking-wide text-slate-600 lg:text-3xl">
            作答範例
          </p>

          {/* 視覺範例區塊：綠色大字「紅」 → 要說出「綠色」 */}
          <div className="flex w-full flex-col items-center justify-center gap-6 sm:flex-row lg:gap-7">
            {/* 題目字卡：大字「紅」用鮮明綠色字體呈現 */}
            <div
              aria-label="範例題目：紅字以綠色字體呈現"
              className="flex h-48 w-48 shrink-0 flex-col items-center justify-center rounded-[2rem] border-4 border-emerald-200 bg-[#F0FDF4] shadow-inner lg:h-56 lg:w-56"
            >
              <span className="font-display select-none text-[7.5rem] leading-none font-black text-[#16A34A] lg:text-[9.5rem]">
                紅
              </span>
            </div>

            {/* 指向箭頭 */}
            <div
              aria-hidden="true"
              className="flex h-14 w-14 shrink-0 rotate-90 items-center justify-center rounded-2xl bg-[#FF6B4A] text-white shadow-sm sm:rotate-0"
            >
              <ArrowRight className="h-8 w-8 stroke-[3]" />
            </div>

            {/* 正確答案提示 */}
            <div className="flex flex-col items-center justify-center gap-2 rounded-[2rem] border-4 border-[#16A34A] bg-[#16A34A] px-7 py-6 text-white shadow-[0_8px_0_#15803D] lg:px-8 lg:py-8">
              <div className="flex items-center gap-2 text-lg font-bold text-emerald-100 lg:text-xl">
                <Volume2 className="h-6 w-6 shrink-0" />
                <span>要說出</span>
              </div>
              <span className="font-display whitespace-nowrap text-5xl font-black tracking-wider lg:text-6xl">
                綠色
              </span>
            </div>
          </div>

          <p className="text-lg font-bold text-slate-600 lg:text-2xl">
            畫面出現「紅」字，但字體是
            <span className="font-black text-[#16A34A]">綠色</span>
            ，正確答案要說出
            <span className="font-black text-[#16A34A]">「綠色」</span>！
          </p>
        </div>
      </section>

      {/* 底部按鈕：返回首頁 ＋ 開始遊戲 */}
      <footer className="flex shrink-0 items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="storybook-btn flex min-h-[58px] cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-2xl bg-white px-7 py-3.5 text-lg font-bold text-slate-700 shadow-[0_5px_0_#CBD5E1] ring-2 ring-slate-200 focus-visible:outline-4 focus-visible:outline-[#FF6B4A] lg:text-xl"
        >
          <ArrowLeft className="h-5 w-5 stroke-[2.75]" />
          <span>返回首頁</span>
        </button>

        <button
          type="button"
          onClick={onStartGame}
          className="storybook-btn flex min-h-[62px] cursor-pointer items-center gap-3 whitespace-nowrap rounded-2xl bg-[#FF6B4A] px-10 py-4 text-xl font-black text-white shadow-[0_6px_0_#C93F21] hover:bg-[#F35B39] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#0B1D3A] lg:text-2xl"
        >
          <Play className="h-6 w-6 fill-current" />
          <span>開始遊戲</span>
        </button>
      </footer>
    </main>
  );
};
