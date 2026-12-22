import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Film,
  Gauge,
  Home,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
} from 'lucide-react';
import { RHYTHM_VIDEOS } from '../config/gameData';
import { playStageClearChime } from '../utils/soundFx';
import { CountdownOverlay } from './CountdownOverlay';

interface RhythmPlayerViewProps {
  onBackHome: () => void;
  onAllVideosCompleted: () => void;
}

type MediaMode = 'loading' | 'video' | 'placeholder';
type PlayerPhase = 'ready' | 'countdown' | 'playing' | 'paused' | 'ended';

const PLAYBACK_RATES = [0.5, 0.75, 1, 1.25] as const;
type PlaybackRate = (typeof PLAYBACK_RATES)[number];

function formatSeconds(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * 第一種玩法：節奏感挑戰 3 支影片播放介面
 * - 固定 3 支獨立影片（影片一：字體顏色 / 影片二：台語挑戰 / 影片三：台語挑戰）
 * - 每支影片開始前必須由老師按下「倒數開始」→ 3、2、1 倒數 → 播放影片
 * - 影片結束後停止，等待老師手動點選「重新播放」或「下一主題」，絕不自動連續播放
 * - 教師控制按鈕與倍數調整（0.5x / 0.75x / 1x / 1.25x）固定顯示於影片下方
 */
export const RhythmPlayerView: React.FC<RhythmPlayerViewProps> = ({
  onBackHome,
  onAllVideosCompleted,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const playbackRateRef = useRef<PlaybackRate>(1);

  const [videoIndex, setVideoIndex] = useState<number>(0);
  const [mediaMode, setMediaMode] = useState<MediaMode>('loading');
  const [phase, setPhase] = useState<PlayerPhase>('ready');
  const [playbackRate, setPlaybackRate] = useState<PlaybackRate>(1);
  const [placeholderElapsed, setPlaceholderElapsed] = useState<number>(0);
  const [autoplayBlocked, setAutoplayBlocked] = useState<boolean>(false);

  const currentVideo = RHYTHM_VIDEOS[videoIndex];
  const isLastVideo = videoIndex === RHYTHM_VIDEOS.length - 1;
  const nextVideo = !isLastVideo ? RHYTHM_VIDEOS[videoIndex + 1] : null;

  const clearPlaceholderTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  /** 強制停止目前影片並歸零（切換影片或離開頁面時絕不讓上一支影片繼續播放） */
  const stopCurrentPlayback = useCallback(() => {
    clearPlaceholderTimer();
    const video = videoRef.current;
    if (video) {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Ignore seek error when metadata not ready
      }
    }
  }, [clearPlaceholderTimer]);

  /** 每次切換影片或卸載元件時，徹底停止上一支影片並回到「準備畫面」（倍數重置為 1x） */
  useEffect(() => {
    stopCurrentPlayback();
    setMediaMode('loading');
    setPhase('ready');
    setPlaybackRate(1);
    playbackRateRef.current = 1;
    setPlaceholderElapsed(0);
    setAutoplayBlocked(false);

    return () => {
      stopCurrentPlayback();
    };
  }, [videoIndex, stopCurrentPlayback]);

  /** 即時同步影片播放倍數（0.5 / 0.75 / 1 / 1.25） */
  useEffect(() => {
    playbackRateRef.current = playbackRate;
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, mediaMode]);

  /** 單支影片播放完成處理 */
  const handleVideoFinished = useCallback(() => {
    clearPlaceholderTimer();
    if (isLastVideo) {
      stopCurrentPlayback();
      onAllVideosCompleted();
      return;
    }
    playStageClearChime();
    setPhase('ended');
  }, [
    clearPlaceholderTimer,
    isLastVideo,
    onAllVideosCompleted,
    stopCurrentPlayback,
  ]);

  /** 佔位畫面模擬播放計時器（僅於尚未匯入真實影片時供測試暫停、重播、倍數與結束流程） */
  const startPlaceholderTimer = useCallback(
    (initialSec: number) => {
      clearPlaceholderTimer();
      setPhase('playing');
      setPlaceholderElapsed(initialSec);

      let elapsed = initialSec;
      const total = currentVideo.placeholderDurationSec;
      timerRef.current = window.setInterval(() => {
        elapsed += 0.2 * playbackRateRef.current;
        if (elapsed >= total) {
          setPlaceholderElapsed(total);
          clearPlaceholderTimer();
          handleVideoFinished();
        } else {
          setPlaceholderElapsed(elapsed);
        }
      }, 200);
    },
    [
      clearPlaceholderTimer,
      currentVideo.placeholderDurationSec,
      handleVideoFinished,
    ]
  );

  /** 執行影片播放並套用目前選擇的倍數（只要影片非錯誤佔位狀態，一律直接播放真實影片元件） */
  const startActualPlayback = useCallback(
    (fromStart: boolean) => {
      setAutoplayBlocked(false);
      if (mediaMode !== 'placeholder' && videoRef.current) {
        videoRef.current.playbackRate = playbackRateRef.current;
        if (fromStart) {
          try {
            videoRef.current.currentTime = 0;
          } catch {
            // 若中繼資料尚未就緒則從頭播放即可
          }
        }
        videoRef.current
          .play()
          .then(() => {
            setMediaMode('video');
            setPhase('playing');
          })
          .catch(() => {
            setPhase('paused');
            setAutoplayBlocked(true);
          });
        return;
      }

      startPlaceholderTimer(fromStart ? 0 : placeholderElapsed);
    },
    [mediaMode, placeholderElapsed, startPlaceholderTimer]
  );

  /** 3 秒倒數結束後自動開始播放目前影片 */
  const handleCountdownComplete = useCallback(() => {
    startActualPlayback(true);
  }, [startActualPlayback]);

  /** 控制：倒數開始（手動觸發 3、2、1 倒數） */
  const handleStartCountdown = () => {
    stopCurrentPlayback();
    setPlaceholderElapsed(0);
    setPhase('countdown');
  };

  /** 控制：暫停影片 */
  const handlePause = () => {
    if (phase !== 'playing') return;
    if (mediaMode !== 'placeholder' && videoRef.current) {
      videoRef.current.pause();
    } else {
      clearPlaceholderTimer();
    }
    setPhase('paused');
  };

  /** 控制：繼續播放 */
  const handleResume = () => {
    if (phase !== 'paused') return;
    startActualPlayback(false);
  };

  /** 控制：重新播放目前影片 */
  const handleReplay = () => {
    stopCurrentPlayback();
    setPlaceholderElapsed(0);
    startActualPlayback(true);
  };

  /** 控制：下一主題（停止目前影片並進入下一支影片的準備畫面，不可自動播放） */
  const handleNextTheme = () => {
    stopCurrentPlayback();
    if (!isLastVideo) {
      setVideoIndex((prev) => prev + 1);
    } else {
      onAllVideosCompleted();
    }
  };

  /** 控制：返回首頁（先停止影片再離開） */
  const handleBackHome = () => {
    stopCurrentPlayback();
    onBackHome();
  };

  const placeholderProgressPct = Math.min(
    100,
    (placeholderElapsed / currentVideo.placeholderDurationSec) * 100
  );

  return (
    <main className="mx-auto flex h-full min-h-0 w-full max-w-[1380px] flex-1 flex-col justify-between gap-2 overflow-hidden px-4 py-2.5 lg:gap-3 lg:px-8 lg:py-3.5">
      {/* 3 秒倒數覆蓋層（由老師按下「倒數開始」手動觸發） */}
      {phase === 'countdown' && (
        <CountdownOverlay
          title={`${currentVideo.videoLabel}：${currentVideo.displayName}`}
          subtitle={currentVideo.rule}
          accentHex={currentVideo.accentHex}
          onComplete={handleCountdownComplete}
        />
      )}

      {/* 頂部精簡影片標題列 */}
      <header className="flex shrink-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pr-28">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <span
            className="font-display text-lg font-black lg:text-xl"
            style={{ color: currentVideo.accentHex }}
          >
            {currentVideo.videoLabel}（{currentVideo.id} / 3）
          </span>
          <h1 className="font-display text-2xl font-black text-[#0B1D3A] lg:text-3xl">
            {currentVideo.displayName}
          </h1>
        </div>

        <p className="text-sm font-bold text-slate-700 lg:text-base">
          {currentVideo.rule}
        </p>
      </header>

      {/* 核心 16:9 影片顯示區域（以 container-type: size 精準等比縮放，永不擠壓或裁切底部控制列） */}
      <section className="video-stage-container relative flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden">
        <div className="video-stage-box relative overflow-hidden rounded-[1.5rem] bg-slate-950 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.28)] ring-4 ring-white/85 lg:rounded-[2rem]">
          {/* ================================================================
              【★ 影片實際播放位置（外部剪映影片會在此載入播放）★】
              路徑設定位置：src/config/gameData.ts -> VIDEO_UPLOAD_SLOTS
              - 影片一：字體顏色
              - 影片二：台語挑戰
              - 影片三：台語挑戰
              ================================================================ */}
          <video
            key={currentVideo.videoSrc}
            ref={videoRef}
            src={currentVideo.videoSrc}
            playsInline
            preload="auto"
            controls={false}
            onLoadedMetadata={() => {
              setMediaMode('video');
              if (videoRef.current) {
                videoRef.current.playbackRate = playbackRateRef.current;
              }
            }}
            onLoadedData={() => {
              setMediaMode('video');
              if (videoRef.current) {
                videoRef.current.playbackRate = playbackRateRef.current;
              }
            }}
            onError={() => setMediaMode('placeholder')}
            onEnded={handleVideoFinished}
            className={`h-full w-full bg-slate-950 object-contain ${
              mediaMode === 'placeholder' ? 'hidden' : 'block'
            }`}
          />

          {/* 僅在確實未匯入影片（載入錯誤）時顯示佔位畫面，避免影片載入中誤判成佔位畫面 */}
          {mediaMode === 'placeholder' && (
            <div className="flex h-full w-full flex-col items-center justify-between bg-gradient-to-br from-[#F4FAFF] via-[#FFFFFF] to-[#FFF9EE] p-5 text-center lg:p-8">
              <div className="flex w-full items-center justify-between border-b border-slate-200/80 pb-2 text-xs font-bold text-slate-500 lg:text-sm">
                <span className="flex items-center gap-2 text-[#0B1D3A]">
                  <Film
                    className="h-5 w-5"
                    style={{ color: currentVideo.accentHex }}
                  />
                  <span>影片佔位畫面</span>
                </span>
                <span className="font-mono text-xs lg:text-sm">
                  {currentVideo.videoFileName}
                </span>
              </div>

              <div className="my-auto flex flex-col items-center gap-3">
                <div
                  className="font-display flex h-20 w-20 items-center justify-center rounded-[1.5rem] text-white shadow-md lg:h-24 lg:w-24"
                  style={{ backgroundColor: currentVideo.accentHex }}
                >
                  <Film className="h-10 w-10 lg:h-12 lg:w-12" />
                </div>

                <div className="flex flex-col gap-1">
                  <p
                    className="font-display text-lg font-black lg:text-2xl"
                    style={{ color: currentVideo.accentHex }}
                  >
                    {currentVideo.videoLabel} · 播放倍數：{playbackRate}x
                  </p>
                  <h2 className="font-display text-2xl font-black text-[#0B1D3A] lg:text-4xl">
                    {currentVideo.displayName}
                  </h2>
                  <p className="mt-1 text-sm font-bold text-slate-600 lg:text-lg">
                    {phase === 'playing'
                      ? '佔位影片播放中（匯入剪映影片後將直接顯示正式影片內容）'
                      : phase === 'paused'
                        ? '已暫停播放'
                        : '影片尚未匯入，將由此位置播放剪映製作的完整主題影片'}
                  </p>
                </div>
              </div>

              {/* 佔位播放進度條 */}
              <div className="flex w-full max-w-2xl flex-col gap-1.5">
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full transition-all duration-200"
                    style={{
                      width: `${placeholderProgressPct}%`,
                      backgroundColor: currentVideo.accentHex,
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 tabular-nums lg:text-sm">
                  <span>{formatSeconds(placeholderElapsed)}</span>
                  <span>{formatSeconds(currentVideo.placeholderDurationSec)}</span>
                </div>
              </div>
            </div>
          )}

          {/* 影片播放準備畫面（每支影片開始前停留於此，等待老師按下「倒數開始」） */}
          {phase === 'ready' && (
            <div className="animate-pop-in absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EDF8FF]/96 via-[#FFFFFF]/96 to-[#FFF9EE]/96 p-6 text-center backdrop-blur-sm lg:gap-4 lg:p-8">
              <p
                className="font-display text-xl font-black tracking-wider lg:text-3xl"
                style={{ color: currentVideo.accentHex }}
              >
                {currentVideo.videoLabel} · 準備播放
              </p>
              <h2 className="font-display text-4xl font-black text-[#0B1D3A] lg:text-6xl">
                {currentVideo.displayName}
              </h2>
              <p className="max-w-2xl text-lg font-bold text-slate-700 lg:text-2xl">
                {currentVideo.rule}
              </p>
              <p className="mt-1 text-sm font-bold text-slate-500 lg:text-lg">
                請點選下方「倒數開始」，進行 3、2、1 倒數後開始播放
              </p>
            </div>
          )}

          {/* 暫停提示畫面 */}
          {phase === 'paused' && (
            <div className="animate-pop-in absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#0B1D3A]/68 p-6 text-center backdrop-blur-xs">
              <p className="font-display text-3xl font-black text-white lg:text-5xl">
                {autoplayBlocked ? '請點擊下方「繼續播放」開始影片' : '影片已暫停'}
              </p>
            </div>
          )}

          {/* 影片播放完成提示畫面（第一、二支影片結束後停止於此，等待老師操作） */}
          {phase === 'ended' && (
            <div className="animate-pop-in absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-[#0B1D3A]/82 p-6 text-center backdrop-blur-sm lg:gap-5 lg:p-8">
              <div
                className="flex h-16 w-16 items-center justify-center rounded-3xl text-white shadow-lg lg:h-20 lg:w-20"
                style={{ backgroundColor: currentVideo.accentHex }}
              >
                <CheckCircle2 className="h-10 w-10 lg:h-12 lg:w-12" />
              </div>

              <div className="flex flex-col gap-1.5">
                <p className="font-display text-lg font-bold text-amber-300 lg:text-2xl">
                  影片播放完成
                </p>
                <h2 className="font-display text-3xl font-black text-white lg:text-5xl">
                  {currentVideo.videoLabel}：{currentVideo.displayName} 完成！
                </h2>
                {nextVideo && (
                  <p className="mt-1 text-lg font-bold text-slate-200 lg:text-2xl">
                    下一個主題：{nextVideo.displayName}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 固定顯示於影片下方的教師控制列（含倍數調整 0.5 / 0.75 / 1 / 1.25） */}
      <footer
        aria-label="教師影片控制列"
        className="storybook-panel flex shrink-0 flex-wrap items-center justify-between gap-2.5 rounded-[1.25rem] px-3.5 py-2.5 lg:gap-3 lg:rounded-[1.5rem] lg:px-5 lg:py-3"
      >
        {/* 左側／主操作按鈕群 */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 lg:gap-3">
          {/* 狀態 1：影片未開始（準備畫面）→ 顯示「倒數開始」與「返回首頁」 */}
          {(phase === 'ready' || phase === 'countdown') && (
            <>
              <button
                type="button"
                onClick={handleStartCountdown}
                disabled={phase === 'countdown'}
                className="storybook-btn flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl bg-[#FF6B4A] px-7 py-2.5 text-lg font-black text-white shadow-[0_5px_0_#C93F21] hover:bg-[#F35B39] disabled:opacity-50 lg:min-h-[52px] lg:text-xl"
              >
                <Play className="h-5 w-5 fill-current lg:h-6 lg:w-6" />
                <span>倒數開始</span>
              </button>

              <button
                type="button"
                onClick={handleBackHome}
                className="storybook-btn flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl bg-white px-5 py-2.5 text-base font-bold text-slate-700 shadow-[0_5px_0_#CBD5E1] ring-2 ring-slate-200 lg:min-h-[52px] lg:text-lg"
              >
                <Home className="h-5 w-5" />
                <span>返回首頁</span>
              </button>
            </>
          )}

          {/* 狀態 2：影片播放中或暫停 → 固定顯示 [暫停／繼續] [重新播放] [下一主題] [返回首頁] */}
          {(phase === 'playing' || phase === 'paused') && (
            <>
              {phase === 'playing' ? (
                <button
                  type="button"
                  onClick={handlePause}
                  className="storybook-btn flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl bg-[#F59E0B] px-5 py-2.5 text-base font-black text-white shadow-[0_5px_0_#B45309] lg:min-h-[52px] lg:px-6 lg:text-lg"
                >
                  <Pause className="h-5 w-5 fill-current" />
                  <span>暫停影片</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleResume}
                  className="storybook-btn flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl bg-[#10B981] px-5 py-2.5 text-base font-black text-white shadow-[0_5px_0_#047857] lg:min-h-[52px] lg:px-6 lg:text-lg"
                >
                  <Play className="h-5 w-5 fill-current" />
                  <span>繼續播放</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleReplay}
                className="storybook-btn flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl bg-[#0EA5E9] px-5 py-2.5 text-base font-black text-white shadow-[0_5px_0_#0369A1] lg:min-h-[52px] lg:px-6 lg:text-lg"
              >
                <RotateCcw className="h-5 w-5 stroke-[2.5]" />
                <span>重新播放</span>
              </button>

              <button
                type="button"
                onClick={handleNextTheme}
                className="storybook-btn flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl bg-[#FF6B4A] px-5 py-2.5 text-base font-black text-white shadow-[0_5px_0_#C93F21] lg:min-h-[52px] lg:px-6 lg:text-lg"
              >
                <SkipForward className="h-5 w-5 stroke-[2.5]" />
                <span>{isLastVideo ? '完成挑戰' : '下一主題'}</span>
              </button>

              <button
                type="button"
                onClick={handleBackHome}
                className="storybook-btn flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl bg-white px-4 py-2.5 text-base font-bold text-slate-700 shadow-[0_5px_0_#CBD5E1] ring-2 ring-slate-200 lg:min-h-[52px] lg:px-5 lg:text-lg"
              >
                <Home className="h-5 w-5" />
                <span>返回首頁</span>
              </button>
            </>
          )}

          {/* 狀態 3：影片播放完成 → 顯示「重新播放」與「下一主題」（並保留返回首頁） */}
          {phase === 'ended' && (
            <>
              <button
                type="button"
                onClick={handleReplay}
                className="storybook-btn flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl bg-[#0EA5E9] px-6 py-2.5 text-lg font-black text-white shadow-[0_5px_0_#0369A1] lg:min-h-[52px] lg:text-xl"
              >
                <RotateCcw className="h-5 w-5 stroke-[2.5]" />
                <span>重新播放</span>
              </button>

              <button
                type="button"
                onClick={handleNextTheme}
                className="storybook-btn flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl bg-[#FF6B4A] px-7 py-2.5 text-lg font-black text-white shadow-[0_5px_0_#C93F21] lg:min-h-[52px] lg:text-xl"
              >
                <span>下一主題</span>
                <ArrowRight className="h-5 w-5 stroke-[2.75] lg:h-6 lg:w-6" />
              </button>

              <button
                type="button"
                onClick={handleBackHome}
                className="storybook-btn flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl bg-white px-5 py-2.5 text-base font-bold text-slate-700 shadow-[0_5px_0_#CBD5E1] ring-2 ring-slate-200 lg:min-h-[52px] lg:text-lg"
              >
                <Home className="h-5 w-5" />
                <span>返回首頁</span>
              </button>
            </>
          )}
        </div>

        {/* 右側：三支影片共用之播放倍數調整（0.5 / 0.75 / 1 / 1.25） */}
        <div
          role="group"
          aria-label="播放倍數調整"
          className="flex items-center gap-1 rounded-2xl bg-slate-100/95 p-1 ring-1 ring-slate-200"
        >
          <span className="flex items-center gap-1 px-2 text-sm font-black whitespace-nowrap text-slate-600">
            <Gauge className="h-4 w-4 shrink-0 text-slate-500" />
            <span>倍數</span>
          </span>
          {PLAYBACK_RATES.map((rate) => {
            const isActive = playbackRate === rate;
            return (
              <button
                key={rate}
                type="button"
                aria-pressed={isActive}
                onClick={() => setPlaybackRate(rate)}
                className={`min-h-[42px] min-w-[50px] cursor-pointer whitespace-nowrap rounded-xl px-2.5 py-1.5 text-sm font-black tabular-nums transition-colors lg:text-base ${
                  isActive
                    ? 'bg-[#0B1D3A] text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-200/80'
                }`}
              >
                {rate}x
              </button>
            );
          })}
        </div>
      </footer>
    </main>
  );
};
