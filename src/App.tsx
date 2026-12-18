/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import { HomeView } from './components/HomeView';
import { PhysicalRuleView } from './components/PhysicalRuleView';
import { RhythmPlayerView } from './components/RhythmPlayerView';
import { RhythmRulesView } from './components/RhythmRulesView';
import { StorybookBackdrop } from './components/StorybookBackdrop';
import { VictoryView } from './components/VictoryView';
import {
  CHAIN_REACTION_DATA,
  LISTENING_RADAR_DATA,
  type ScreenId,
} from './config/gameData';

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('HOME');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  /** 監聽全螢幕狀態 */
  useEffect(() => {
    const syncFullscreen = () => {
      const doc = document as Document & {
        webkitFullscreenElement?: Element | null;
      };
      setIsFullscreen(
        Boolean(doc.fullscreenElement || doc.webkitFullscreenElement)
      );
    };

    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen);
      document.removeEventListener('webkitfullscreenchange', syncFullscreen);
    };
  }, []);

  /** 切換全螢幕模式 */
  const handleToggleFullscreen = useCallback(async () => {
    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void> | void;
    };
    const rootEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };

    try {
      if (doc.fullscreenElement || doc.webkitFullscreenElement) {
        if (doc.exitFullscreen) {
          await doc.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
      } else {
        if (rootEl.requestFullscreen) {
          await rootEl.requestFullscreen();
        } else if (rootEl.webkitRequestFullscreen) {
          await rootEl.webkitRequestFullscreen();
        }
      }
    } catch {
      // 部分環境限制全螢幕 API 時靜默處理，避免系統提示干擾投影
    }
  }, []);

  const backdropVariant =
    screen === 'VICTORY'
      ? 'celebration'
      : screen === 'RHYTHM_PLAYER'
        ? 'warm'
        : 'sky';

  return (
    <div className="relative isolate flex h-dvh w-full flex-col overflow-hidden pb-[env(safe-area-inset-bottom)]">
      {/* 非首頁時呈現柔和童話背景；首頁則由融合式 16:9 主視覺全版填滿 */}
      {screen !== 'HOME' && <StorybookBackdrop variant={backdropVariant} />}

      {/* 右上角簡潔全螢幕切換鍵 */}
      <button
        type="button"
        onClick={handleToggleFullscreen}
        aria-label={isFullscreen ? '結束全螢幕' : '全螢幕播放'}
        className="fixed top-3 right-3 z-30 flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl bg-white/90 px-3.5 py-2 text-sm font-bold text-slate-800 shadow-sm ring-1 ring-slate-200/90 backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-sky-500"
      >
        {isFullscreen ? (
          <>
            <Minimize2 className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">結束全螢幕</span>
          </>
        ) : (
          <>
            <Maximize2 className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">全螢幕</span>
          </>
        )}
      </button>

      <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-hidden">
        {screen === 'HOME' && (
          <HomeView onSelectChallenge={(target) => setScreen(target)} />
        )}

        {screen === 'RHYTHM_RULES' && (
          <RhythmRulesView
            onBackHome={() => setScreen('HOME')}
            onStartGame={() => setScreen('RHYTHM_PLAYER')}
          />
        )}

        {screen === 'RHYTHM_PLAYER' && (
          <RhythmPlayerView
            onBackHome={() => setScreen('HOME')}
            onAllVideosCompleted={() => setScreen('VICTORY')}
          />
        )}

        {screen === 'LISTENING_RADAR_RULES' && (
          <PhysicalRuleView
            title={LISTENING_RADAR_DATA.title}
            rules={LISTENING_RADAR_DATA.rules}
            accentHex="#0EA5E9"
            surfaceBg="#EDF8FF"
            onBackHome={() => setScreen('HOME')}
          />
        )}

        {screen === 'CHAIN_REACTION_RULES' && (
          <PhysicalRuleView
            title={CHAIN_REACTION_DATA.title}
            rules={CHAIN_REACTION_DATA.rules}
            accentHex="#10B981"
            surfaceBg="#ECFDF5"
            onBackHome={() => setScreen('HOME')}
          />
        )}

        {screen === 'VICTORY' && (
          <VictoryView
            onBackHome={() => setScreen('HOME')}
            onRestart={() => setScreen('RHYTHM_PLAYER')}
          />
        )}
      </div>
    </div>
  );
}
