/**
 * 《超腦力特訓賽》媒體與遊戲設定檔
 * ------------------------------------------------------------
 * 所有圖片與 3 支節奏感挑戰獨立影片路徑集中於此管理，方便日後替換素材。
 * 影片請匯入至：public/assets/videos/
 */

export type ScreenId =
  | 'HOME'
  | 'RHYTHM_RULES'
  | 'RHYTHM_PLAYER'
  | 'LISTENING_RADAR_RULES'
  | 'CHAIN_REACTION_RULES'
  | 'VICTORY';

export type ChallengeKey = 'rhythm' | 'radar' | 'chain';

export interface MediaAsset {
  src: string;
  alt: string;
}

export interface HomeChallengeOption {
  id: ChallengeKey;
  title: string;
  targetScreen: ScreenId;
  accentHex: string;
  buttonBg: string;
  buttonShadow: string;
}

export interface RhythmVideoItem {
  /** 1 | 2 | 3 */
  id: number;
  videoLabel: string;
  themeLabel: string;
  title: string;
  displayName: string;
  rule: string;
  /** 外部匯入影片路徑 */
  videoSrc: string;
  videoFileName: string;
  /** 佔位畫面模擬播放總秒數（僅供尚未匯入影片時測試暫停／重播／播放結束流程） */
  placeholderDurationSec: number;
  accentHex: string;
  surfaceBg: string;
  borderHex: string;
}

/** 依據 Vite base 設定自動補齊部署子路徑（例如 /Super-brain-game/） */
const BASE_URL = import.meta.env.BASE_URL;
const withBase = (assetPath: string): string =>
  `${BASE_URL}${assetPath.replace(/^\/+/, '')}`;

/** 圖片素材集中管理 */
export const IMAGE_ASSETS = {
  heroHome: {
    src: withBase('src/assets/images/hero_home_keyvisual_1797581065901.jpg'),
    alt: '超腦力特訓賽主視覺：左側舉啞鈴的可愛 3D 大腦角色與右側金色 3D 獎盃融合在陽光童話草地背景中',
  },
  sceneRhythm: {
    src: withBase('src/assets/images/scene_rhythm_challenge_1797581065911.jpg'),
    alt: '節奏感挑戰 3D 遊戲情境插圖：小朋友在陽光舞台上跟著音樂節拍歡樂作答',
  },
  sceneRadar: {
    src: withBase(
      'src/assets/images/scene_listening_radar_teacher_1797579933450.jpg'
    ),
    alt: '聽力雷達 3D 遊戲情境插圖：老師在桌前出題，參賽學生準備聽指令搶紙杯',
  },
  sceneChain: {
    src: withBase('src/assets/images/scene_chain_reaction_1797578947344.jpg'),
    alt: '感應接龍 3D 遊戲情境插圖：小朋友在舞台上跟著節拍拍手接龍',
  },
  trophyVictory: {
    src: withBase('src/assets/images/trophy_victory_gold_1797578945207.jpg'),
    alt: '超腦力特訓賽金色 3D 冠軍獎盃',
  },
} as const;

/** 首頁三個大型橫向玩法按鈕（橘紅、藍、綠） */
export const HOME_CHALLENGES: HomeChallengeOption[] = [
  {
    id: 'rhythm',
    title: '節奏感挑戰',
    targetScreen: 'RHYTHM_RULES',
    accentHex: '#FF6B4A',
    buttonBg: 'bg-[#FF6B4A] hover:bg-[#F35B39]',
    buttonShadow: 'shadow-[0_8px_0_#C93F21,0_16px_28px_rgba(201,63,33,0.34)]',
  },
  {
    id: 'radar',
    title: '聽力雷達',
    targetScreen: 'LISTENING_RADAR_RULES',
    accentHex: '#0EA5E9',
    buttonBg: 'bg-[#0EA5E9] hover:bg-[#0284C7]',
    buttonShadow: 'shadow-[0_8px_0_#0369A1,0_16px_28px_rgba(3,105,161,0.34)]',
  },
  {
    id: 'chain',
    title: '感應接龍',
    targetScreen: 'CHAIN_REACTION_RULES',
    accentHex: '#10B981',
    buttonBg: 'bg-[#10B981] hover:bg-[#059669]',
    buttonShadow: 'shadow-[0_8px_0_#047857,0_16px_28px_rgba(4,120,87,0.34)]',
  },
];

// ============================================================================
// 【★ 影片上傳與替換位置（節奏感挑戰：共 3 支獨立影片）★】
// ----------------------------------------------------------------------------
// 使用方式：
//   1. 請將剪映製作完成的 3 支 .mp4 影片上傳／放入資料夾：
//      public/assets/videos/
//   2. 依照下列預設檔名命名即可自動載入播放；
//      若更改檔名或改用外部影片連結，請直接修改下方 3 個路徑。
// ============================================================================
export const VIDEO_UPLOAD_SLOTS = {
  /** 【影片一上傳位置 — 已匯入】主題一：字體顏色 */
  video1ColorSlow: withBase(
    'assets/aistudio/video_645512046871838760-ExDfkpMV_94b76bc9.mp4'
  ),

  /** 【影片二上傳位置 — 已匯入】主題二：台語挑戰 */
  video2TaiwaneseMedium: withBase(
    'assets/aistudio/video_645511338923130882-z2vKKpA6_a33a9c8e.mp4'
  ),

  /** 【影片三上傳位置 — 已匯入】主題三：台語挑戰 */
  video3TaiwaneseFast: withBase(
    'assets/aistudio/video_645511651281338682-GaMuBlYP_0f5e502a.mp4'
  ),
} as const;

/** 第一種玩法：節奏感挑戰 — 3 支獨立影片架構（速度由老師透過倍數控制自行決定） */
export const RHYTHM_VIDEOS: RhythmVideoItem[] = [
  {
    // ────────── 【影片一設定區：字體顏色 — 已匯入正式影片】 ──────────
    id: 1,
    videoLabel: '影片一',
    themeLabel: '主題一',
    title: '字體顏色',
    displayName: '字體顏色',
    rule: '跟著音樂節拍，說出字的顏色，不是字音。',
    videoFileName: 'video_645512046871838760-ExDfkpMV_94b76bc9.mp4',
    videoSrc: VIDEO_UPLOAD_SLOTS.video1ColorSlow, // ← 影片一實際讀取路徑
    placeholderDurationSec: 12,
    accentHex: '#FF6B4A',
    surfaceBg: '#FFF4EF',
    borderHex: '#FFD1C4',
  },
  {
    // ────────── 【影片二設定區：台語挑戰 — 已匯入正式影片】 ──────────
    id: 2,
    videoLabel: '影片二',
    themeLabel: '主題二',
    title: '台語挑戰',
    displayName: '台語挑戰',
    rule: '依照畫面中的圖片，跟著音樂節拍說出圖片代表的台語詞彙。',
    videoFileName: 'video_645511338923130882-z2vKKpA6_a33a9c8e.mp4',
    videoSrc: VIDEO_UPLOAD_SLOTS.video2TaiwaneseMedium, // ← 影片二實際讀取路徑
    placeholderDurationSec: 10,
    accentHex: '#0EA5E9',
    surfaceBg: '#EEF8FF',
    borderHex: '#BAE6FD',
  },
  {
    // ────────── 【影片三設定區：台語挑戰 — 已匯入正式影片】 ──────────
    id: 3,
    videoLabel: '影片三',
    themeLabel: '主題三',
    title: '台語挑戰',
    displayName: '台語挑戰',
    rule: '依照畫面中的圖片，跟著音樂節拍說出圖片代表的台語詞彙。',
    videoFileName: 'video_645511651281338682-GaMuBlYP_0f5e502a.mp4',
    videoSrc: VIDEO_UPLOAD_SLOTS.video3TaiwaneseFast, // ← 影片三實際讀取路徑
    placeholderDurationSec: 8,
    accentHex: '#F59E0B',
    surfaceBg: '#FFFBEB',
    borderHex: '#FDE68A',
  },
];

export const RHYTHM_RULES_INTRO = '跟著音樂節拍，依照畫面中的題目依序作答。';

/** 第二種玩法：聽力雷達（實體遊戲，僅呈現規則頁） */
export const LISTENING_RADAR_DATA = {
  title: '聽力雷達',
  sceneImage: IMAGE_ASSETS.sceneRadar,
  rules: [
    '每組派一人到台前，雙手跟著老師做動作（如：摸頭、摸下巴等）。',
    '當老師喊「抓」時，最快抓起桌上的紙杯即可獲勝。',
    '若老師喊出陷阱字（如：瓜、碰），誤抓則淘汰。',
  ],
};

/** 第三種玩法：感應接龍（實體遊戲，僅呈現規則頁） */
export const CHAIN_REACTION_DATA = {
  title: '感應接龍',
  sceneImage: IMAGE_ASSETS.sceneChain,
  rules: [
    '各隊派人上台競賽，猜拳決定答題順序。',
    '老師出指定主題，以「啪、啪、啪」的節奏（拍大腿兩次再拍手）。',
    '雙手擊掌時說出相關答案。',
    '答案不能重複，也不能卡詞。',
  ],
};
