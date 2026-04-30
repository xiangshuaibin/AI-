export type VideoStyle = 'story' | 'showcase' | 'combat';

export interface CharacterUpload {
  id: string;
  image: string | null;
  role: string;
}

export interface SceneUpload {
  id: string;
  image: string | null;
}

export interface CharacterResult {
  id: string;
  originalImage: string;
  mainImage: string;
  frontImage?: string;
  sideImage?: string;
  backImage?: string;
  role: string;
  status: 'pending' | 'approved';
}

export interface SceneResult {
  id: string;
  originalImage: string;
  mainImage: string;
  status: 'pending' | 'approved';
}

export interface FinalStoryboardData {
  id: string;
  gridIndex: number;
  imageUrl: string;
  title: string;
  duration: string;
  descTarget: string;
  descContent: string;
  descCamera: string;
  descEmotion: string;
  status: 'pending' | 'approved' | 'loading';
}

export type AppMode = 'mode1' | 'mode2' | 'mode3';

export type Language = 'zh' | 'zh-TW' | 'en' | 'ko' | 'ja';
export type ColorMode = 'dark' | 'light' | 'system';
export type ThemeColor = 'blue' | 'purple' | 'green' | 'orange';

export interface AppState {
  language: Language;
  colorMode: ColorMode;
  themeColor: ThemeColor;
  defaultTargetLanguages: string[];
  
  currentView: 'start' | 'home' | 'workspace' | 'result';
  currentMode: AppMode;
  videoStyle: VideoStyle | null;
  workspaceStep: 1 | 2 | 3 | 4 | 5 | 6;
  workspaceMaxStep: 1 | 2 | 3 | 4 | 5 | 6;
  
  isHistoryOpen: boolean;
  historyDate: string;

  textModel: string;
  imageModel: string;
  videoModel: string;
  generationCount: number;

  // Step 1: Video & Script
  referenceVideo: boolean;
  scriptText: string;
  isExtractingScript: boolean;
  isRefiningPrompt: boolean;
  refinedPrompt: string | null;

  // Step 2: Uploads
  characterUploads: CharacterUpload[];
  sceneUploads: SceneUpload[];

  // Step 3: Asset Confirmation
  isOptimizingAssets: boolean;
  hasOptimizedAssets: boolean;
  assetConfirmTab: 'character' | 'scene';
  characterResults: CharacterResult[];
  sceneResults: SceneResult[];

  // Step 4: 9-grid Storyboard
  isGeneratingGrid: boolean;
  hasGrid: boolean;
  gridImages: string[];
  selectedGridIndices: number[];

  // Step 5: Final Storyboards
  finalStoryboards: FinalStoryboardData[];

  // Mocks for Mode 2/3 Steps
  globalUploadedVideo: boolean;
  
  mode2SubMode: 'none' | 'characters' | 'scene';
  mode2Step: 1 | 2 | 3 | 4;
  mode2CharSelections: { id: string; color: string }[];
  mode2TargetChars: { id: string; color: string; image: string | null }[];
  mode2TargetScene: string | null;
  mode2PromptRefined: boolean;

  mode3SubMode: 'none' | 'language' | 'size';
  mode3Step: 1 | 2 | 3 | 4 | 5;
  mode3TargetLangs: string[];
  mode3Strategy: 'reconstruct' | 'text-audio' | null;
  mode3SelectedSizes: string[];
}


