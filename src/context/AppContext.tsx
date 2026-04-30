import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AppState, CharacterUpload, SceneUpload, CharacterResult, SceneResult, FinalStoryboardData, AppMode } from '../types';

interface AppContextType extends AppState {
  setDefaultTargetLanguages: (langs: string[]) => void;
  setCurrentView: (view: 'start' | 'home' | 'workspace' | 'result') => void;
  setCurrentMode: (mode: AppMode) => void;
  setWorkspaceStep: (step: 1 | 2 | 3 | 4 | 5 | 6) => void;
  setHistoryDate: (date: string) => void;
  setImageModel: (model: string) => void;
  setVideoModel: (model: string) => void;
  
  setLanguage: (lang: import('../types').Language) => void;
  setColorMode: (mode: import('../types').ColorMode) => void;
  setThemeColor: (color: import('../types').ThemeColor) => void;
  setTextModel: (model: string) => void;
  setVideoStyle: (style: import('../types').VideoStyle | null) => void;
  
  // History
  toggleHistory: () => void;
  loadHistoryTask: () => void;

  // Step 1: Video & Script
  setReferenceVideo: (val: boolean) => void;
  isExtractingScript: boolean;
  extractScript: () => void;
  setScriptText: (text: string) => void;
  refinePrompt: () => void;
  setRefinedPrompt: (text: string) => void;
  proceedToStep2: () => void;

  // Step 2: Uploads
  addCharacterUpload: () => void;
  addSceneUpload: () => void;
  removeCharacterUpload: (id: string) => void;
  removeSceneUpload: (id: string) => void;
  uploadCharacterImage: (id: string) => void;
  setCharacterRole: (id: string, role: string) => void;
  uploadSceneImage: (id: string) => void;
  startOptimizing: () => void;
  
  // Step 3: Asset Confirmation
  setAssetConfirmTab: (tab: 'character' | 'scene') => void;
  confirmCharacter: (id: string) => void;
  confirmScene: (id: string) => void;
  proceedToStep4: () => void;
  
  // Step 4: 9-Grid Storyboard
  generateGrid: () => void;
  toggleGridSelection: (index: number) => void;
  selectAllGrid: () => void;
  proceedToStep5: () => void;

  // Step 5: Final Storyboards
  reRollFinalStoryboard: (id: string) => void;
  confirmFinalStoryboard: (id: string) => void;
  cancelFinalStoryboard: (id: string) => void;
  startGeneratingVideo: () => void;
  
  // Misc
  resetProject: () => void;
  handleMockProgress: (callback: () => void) => void;
  incrementGenerationCount: () => void;
  
  // Mocks for Mode 2/3 Steps
  setGlobalUploadedVideo: (val: boolean) => void;
  setMode2SubMode: (sub: 'none' | 'characters' | 'scene') => void;
  setMode2Step: (step: number) => void;
  setMode2TargetCharImage: (id: string, image: string) => void;
  setMode2TargetScene: (image: string) => void;
  setMode3SubMode: (sub: 'none' | 'language' | 'size') => void;
  setMode3Step: (step: number) => void;
  toggleMode3TargetLang: (lang: string) => void;
  selectAllMode3TargetLangs: () => void;
  setMode3Strategy: (stra: 'reconstruct' | 'text-audio' | null) => void;
  toggleMode3Size: (size: string) => void;
  selectAllMode3Sizes: () => void;
}

const defaultState: AppState = {
  language: 'zh',
  colorMode: 'dark',
  themeColor: 'blue',
  defaultTargetLanguages: [],
  currentView: 'start',
  currentMode: 'mode1',
  videoStyle: null,
  workspaceStep: 1,
  workspaceMaxStep: 1,
  
  isHistoryOpen: false,
  historyDate: new Date().toISOString().split('T')[0],

  textModel: 'Gemini Pro',
  imageModel: 'Image2',
  videoModel: 'Seedance 2.0',
  generationCount: 0,

  referenceVideo: false,
  scriptText: '',
  isExtractingScript: false,
  isRefiningPrompt: false,
  refinedPrompt: null,

  characterUploads: [],
  sceneUploads: [],
  
  isOptimizingAssets: false,
  hasOptimizedAssets: false,
  assetConfirmTab: 'character',
  characterResults: [],
  sceneResults: [],

  isGeneratingGrid: false,
  hasGrid: false,
  gridImages: [],
  selectedGridIndices: [],

  finalStoryboards: [],

  globalUploadedVideo: false,

  mode2SubMode: 'none',
  mode2Step: 1,
  mode2CharSelections: [
    { id: 'sel1', color: '#FF3B30' },
    { id: 'sel2', color: '#0A84FF' },
  ],
  mode2TargetChars: [
    { id: 'sel1', color: '#FF3B30', image: null },
    { id: 'sel2', color: '#0A84FF', image: null },
  ],
  mode2TargetScene: null,
  mode2PromptRefined: false,

  mode3SubMode: 'none',
  mode3Step: 1,
  mode3TargetLangs: [],
  mode3Strategy: null,
  mode3SelectedSizes: [],
};

const MOCK_IMAGES = [
  'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=40&w=600',
  'https://images.unsplash.com/photo-1506452819864-dd6cd8fca11a?auto=format&fit=crop&q=40&w=600',
  'https://images.unsplash.com/photo-1475440197465-b5672cba23bb?auto=format&fit=crop&q=40&w=600',
  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=40&w=600',
  'https://images.unsplash.com/photo-1563200787-8e6dcbff7c8f?auto=format&fit=crop&q=40&w=600',
  'https://images.unsplash.com/photo-1578589318433-39b511d76378?auto=format&fit=crop&q=40&w=600',
  'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=40&w=600',
  'https://images.unsplash.com/photo-1511216113906-8f56fba11b81?auto=format&fit=crop&q=40&w=600',
  'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&q=40&w=600'
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const savedSettings = localStorage.getItem('alchemic_settings');
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);
        return {
          ...defaultState,
          language: parsed.language || 'zh',
          colorMode: parsed.colorMode || 'dark',
          defaultTargetLanguages: parsed.defaultTargetLanguages || []
        };
      }
    } catch(e) {}
    return defaultState;
  });

  const saveSettings = (newState: Partial<AppState>) => {
    try {
      const current = localStorage.getItem('alchemic_settings');
      const parsed = current ? JSON.parse(current) : {};
      localStorage.setItem('alchemic_settings', JSON.stringify({
        ...parsed,
        ...newState
      }));
    } catch(e) {}
  };

  const setDefaultTargetLanguages = (langs: string[]) => {
    setState(s => ({ ...s, defaultTargetLanguages: langs }));
    saveSettings({ defaultTargetLanguages: langs });
  };
  const setCurrentView = (view: 'start' | 'home' | 'workspace' | 'result') => setState(s => ({ ...s, currentView: view }));
  const setCurrentMode = (mode: AppMode) => setState(s => ({ ...s, currentMode: mode }));
  const setLanguage = (lang: import('../types').Language) => {
    setState(s => ({ ...s, language: lang }));
    saveSettings({ language: lang });
  };
  const setColorMode = (mode: import('../types').ColorMode) => {
    setState(s => ({ ...s, colorMode: mode }));
    saveSettings({ colorMode: mode });
  };
  const setThemeColor = (color: import('../types').ThemeColor) => setState(s => ({ ...s, themeColor: color }));
  const setTextModel = (model: string) => setState(s => ({ ...s, textModel: model }));
  const setVideoStyle = (style: import('../types').VideoStyle | null) => setState(s => {
    if (style === 'combat') {
      return {
        ...s,
        videoStyle: style,
        referenceVideo: true,
        scriptText: '1. 界面初始化：展示标准的 2.5D 横版动作 RPG UI 布局，包含血槽与金币。\n2. 遭遇战：银发主角手持大剑在遗迹森林中面对成群的骷髅斧手，进行快速横斩连击。\n3. 暴击反馈：华丽的黄色斩击特效，伴随屏幕震动与伤害数字跳动（20, 99）。\n4. 稀有掉落：玩家击杀怪物后获得 SSR 级“火精剑”，界面弹出精美装备属性框。\n5. 终极觉醒：主角背后爆发火红双翼，剑身缠绕烈焰，进入强化战斗姿态。\n6. BOSS 混战：在堆满枯骨的圆形竞技场与巨型鬼面 BOSS 决战，满屏红黄交错的火焰斩击。',
        refinedPrompt: '【拟实机战斗视频风格：包含UI与动作硬直表现】\n主体：银发赤膊战士，背负火红羽翼纹样，手持燃烧的阔剑。\n视觉：2.5D 横版动作 RPG 游戏画面，高饱和度二次元动漫风格，Rec.709 电影级冷调背景与暖色特效对比。\n动态：极其华丽的火焰粒子特效，完美的打击感与动作帧冻结反馈，模拟实机 60fps 流畅度。\nUI构成：包含顶部 HP/MP 条、头像、小地图（右上）、金币计数以及右下角的技能轮盘布局。\n环境：压抑幽暗的森林遗迹，带有深度错视效果的远景植被与前景破碎石块。\n物理交互：每次重击引起强烈的屏幕抖动与碎屑飞溅。'
      };
    }
    return { ...s, videoStyle: style };
  });
  const setWorkspaceStep = (step: 1 | 2 | 3 | 4 | 5 | 6) => setState(s => ({ ...s, workspaceStep: step, workspaceMaxStep: Math.max(s.workspaceMaxStep, step) as any }));
  const setHistoryDate = (date: string) => setState(s => ({ ...s, historyDate: date }));
  const setImageModel = (model: string) => setState(s => ({ ...s, imageModel: model }));
  const setVideoModel = (model: string) => setState(s => ({ ...s, videoModel: model }));
  const setGlobalUploadedVideo = (val: boolean) => setState(s => ({ ...s, globalUploadedVideo: val }));
  
  const toggleHistory = () => setState(s => ({ ...s, isHistoryOpen: !s.isHistoryOpen }));
  
  const loadHistoryTask = () => {
    setState(s => ({
      ...defaultState,
      generationCount: 3,
      isHistoryOpen: false,
      workspaceStep: 2,
      workspaceMaxStep: 2,
      referenceVideo: true,
      scriptText: '1. 近景：主角拔剑，眼神坚毅\n2. 远景：千军万马从山丘冲下',
      refinedPrompt: '氛围：昏暗、史诗感、写实风格。角色：男战士，手持发光巨剑。',
    }));
  };

  const setReferenceVideo = (val: boolean) => setState(s => ({ ...s, referenceVideo: val }));
  
  const extractScript = () => {
    setState(s => ({ ...s, isExtractingScript: true }));
    setTimeout(() => {
      setState(s => {
        let text = '1. 近景：主角拔剑，眼神坚毅\n2. 远景：千军万马从山丘冲下\n3. 特写：反派冷笑\n4. 全景：主角开启大招，屏幕被光芒吞没';
        
        if (s.videoStyle === 'combat') {
          text = '1. 界面初始化：展示标准的 2.5D 横版动作 RPG UI 布局。\n2. 遭遇：银发主角面对成群的骷髅斧手，进行快速连击。\n3. 击杀与掉落：华丽的斩击特效伴随掉落物弹出。\n4. 装备展示：玩家获得 SSR “火精剑”，界面弹出详细属性框。\n5. BOSS 战场景：主角带火翼特效与巨型鬼面 BOSS 对峙。\n6. 全力输出：连续触发的高额伤害数字与屏幕震动。';
        }

        return {
           ...s, 
           isExtractingScript: false,
           scriptText: text
        };
      });
    }, 1500);
  };
  
  const setScriptText = (text: string) => setState(s => ({ ...s, scriptText: text }));

  const setRefinedPrompt = (text: string) => setState(s => ({ ...s, refinedPrompt: text }));

  const refinePrompt = () => {
    setState(s => ({ ...s, isRefiningPrompt: true }));
    setTimeout(() => {
      setState(s => {
        let prefix = '【默认多镜头视频风格】\n';
        if (s.videoStyle === 'combat') prefix = '【拟实机战斗视频风格：包含UI与动作硬直表现】\n';
        if (s.videoStyle === 'story') prefix = '【多镜头视频风格：适合剧情、展示、角色展示、技能展示等多段分镜叙事内容】\n';

        return {
          ...s,
          isRefiningPrompt: false,
          refinedPrompt: prefix + '主体与角色身份：一位身穿重型金属战甲、布满战损痕迹的银发老将。\n场景与环境信息：荒芜的破败战场，背景是火山灰弥漫的天空与断壁残垣。\n动作顺序与关键行为：缓慢举起巨剑，剑身开始发光，同时眼神始终锁定前方。\n镜头角度、景别、构图：先给脸部特写（紧绷的下颌线），随后平滑后拉至半身近景（Low-angle shot）。\n光影、色彩、材质：高反差电影级打光（Rembrandt lighting），铠甲反射出冷峻的蓝光与火光。\n情绪目标与节奏推进：压抑、蓄势待发，带来决战前的沉重史诗感。\n物理反馈：周围的碎石因主角释放剑气而轻微悬浮。\n生成限制：请勿包含过多血腥场面，保持动作干脆利落。'
        };
      });
    }, 1500);
  };

  const proceedToStep2 = () => setWorkspaceStep(2);

  const addCharacterUpload = () => {
    setState(s => {
      if (s.characterUploads.length + s.sceneUploads.length >= 12) return s;
      return { ...s, characterUploads: [...s.characterUploads, { id: `char_${Date.now()}`, image: null, role: '主角' }] };
    });
  };

  const addSceneUpload = () => {
    setState(s => {
      if (s.sceneUploads.length >= 2) return s;
      if (s.characterUploads.length + s.sceneUploads.length >= 12) return s;
      return { ...s, sceneUploads: [...s.sceneUploads, { id: `scene_${Date.now()}`, image: null }] };
    });
  };

  const removeCharacterUpload = (id: string) => setState(s => ({ ...s, characterUploads: s.characterUploads.filter(c => c.id !== id) }));
  const removeSceneUpload = (id: string) => setState(s => ({ ...s, sceneUploads: s.sceneUploads.filter(c => c.id !== id) }));

  const uploadCharacterImage = (id: string) => {
    setState(s => ({
      ...s,
      characterUploads: s.characterUploads.map(c => 
        c.id === id ? { ...c, image: MOCK_IMAGES[0] } : c
      )
    }));
  };

  const setCharacterRole = (id: string, role: string) => {
    setState(s => ({
      ...s,
      characterUploads: s.characterUploads.map(c => 
        c.id === id ? { ...c, role } : c
      )
    }));
  };

  const uploadSceneImage = (id: string) => {
    setState(s => ({
      ...s,
      sceneUploads: s.sceneUploads.map(sc => 
        sc.id === id ? { ...sc, image: MOCK_IMAGES[1] } : sc
      )
    }));
  };

  const startOptimizing = () => {
    setState(s => ({ ...s, isOptimizingAssets: true, workspaceStep: 3, workspaceMaxStep: Math.max(s.workspaceMaxStep, 3) as any, assetConfirmTab: 'character' }));
    setTimeout(() => {
      setState(s => {
        const cResults: CharacterResult[] = s.characterUploads.map((c, i) => ({
          id: c.id,
          originalImage: c.image || MOCK_IMAGES[2],
          mainImage: MOCK_IMAGES[3],
          frontImage: MOCK_IMAGES[4],
          sideImage: MOCK_IMAGES[5],
          backImage: MOCK_IMAGES[6],
          role: c.role,
          status: 'pending'
        }));
        const sResults: SceneResult[] = s.sceneUploads.map((sc, i) => ({
          id: sc.id,
          originalImage: sc.image || MOCK_IMAGES[7],
          mainImage: MOCK_IMAGES[8],
          status: 'pending'
        }));
        return {
          ...s,
          isOptimizingAssets: false,
          hasOptimizedAssets: true,
          characterResults: cResults,
          sceneResults: sResults,
        };
      });
    }, 2000);
  };

  const setAssetConfirmTab = (tab: 'character' | 'scene') => setState(s => ({ ...s, assetConfirmTab: tab }));
  
  const confirmCharacter = (id: string) => {
    setState(s => ({ ...s, characterResults: s.characterResults.map(c => c.id === id ? { ...c, status: 'approved' } : c) }));
  };

  const confirmScene = (id: string) => {
    setState(s => ({ ...s, sceneResults: s.sceneResults.map(sc => sc.id === id ? { ...sc, status: 'approved' } : sc) }));
  };

  const proceedToStep4 = () => setWorkspaceStep(4);

  const generateGrid = () => {
    setState(s => ({ ...s, isGeneratingGrid: true, hasGrid: false }));
    setTimeout(() => {
      setState(s => ({
        ...s,
        isGeneratingGrid: false,
        hasGrid: true,
        gridImages: MOCK_IMAGES,
        selectedGridIndices: []
      }));
    }, 2500);
  };

  const toggleGridSelection = (index: number) => {
    setState(s => ({ ...s, selectedGridIndices: [index] }));
  };

  const selectAllGrid = () => {
    // For single selection, we can just select the first one if none selected
    setState(s => ({ ...s, selectedGridIndices: s.selectedGridIndices.length > 0 ? [] : [0] }));
  };

  const proceedToStep5 = () => {
    if (state.videoStyle === 'combat') {
      startGeneratingVideo();
      return;
    }
    setState(s => {
      const selectedIndex = s.selectedGridIndices[0] ?? 0;
      const baseImage = s.gridImages[selectedIndex] || MOCK_IMAGES[0];
      
      // Creating 9 "split" frames from the one selected grid
      const storyboards: FinalStoryboardData[] = Array.from({ length: 9 }).map((_, i) => ({
        id: `fb_${selectedIndex}_${i}_${Date.now()}`,
        gridIndex: selectedIndex,
        imageUrl: baseImage, // In a real app, this would be the cropped/split image
        title: `镜头 0${i + 1} 细化帧`,
        duration: `${(Math.random() * 2 + 1).toFixed(1)}s`,
        descTarget: `镜头 ${i + 1}：根据选定九宫格 Ver ${selectedIndex + 1} 进行特征提取`,
        descContent: `AI 正在根据角色资产重构画面细节，包含第 ${i + 1} 块区域的构图逻辑。`,
        descCamera: i % 2 === 0 ? '推近镜头' : '平移拉远',
        descEmotion: '动感、充满张力',
        status: 'loading'
      }));
      return { ...s, workspaceStep: 5, workspaceMaxStep: Math.max(s.workspaceMaxStep, 5) as any, finalStoryboards: storyboards };
    });
    
    // Simulate progressive loading of final storyboards
    setTimeout(() => {
      setState(s => ({
        ...s,
        finalStoryboards: s.finalStoryboards.map(fb => ({ ...fb, status: 'pending' }))
      }));
    }, 2000);
  };

  const reRollFinalStoryboard = (id: string) => {
    setState(s => ({ ...s, finalStoryboards: s.finalStoryboards.map(fb => fb.id === id ? { ...fb, status: 'loading' } : fb) }));
    setTimeout(() => {
      setState(s => ({
        ...s,
        finalStoryboards: s.finalStoryboards.map(fb => fb.id === id ? { ...fb, status: 'pending', imageUrl: MOCK_IMAGES[Math.floor(Math.random() * 9)] } : fb)
      }));
    }, 2000);
  };

  const confirmFinalStoryboard = (id: string) => {
    setState(s => ({ ...s, finalStoryboards: s.finalStoryboards.map(fb => fb.id === id ? { ...fb, status: 'approved' } : fb) }));
  };

  const cancelFinalStoryboard = (id: string) => {
    setState(s => ({ ...s, finalStoryboards: s.finalStoryboards.map(fb => fb.id === id ? { ...fb, status: 'pending' } : fb) }));
  };

  const startGeneratingVideo = () => {
    setState(s => ({ ...s, workspaceStep: 6, workspaceMaxStep: Math.max(s.workspaceMaxStep, 6) as any, generationCount: s.generationCount + 1 }));
  };

  const setMode2SubMode = (sub: any) => setState(s => ({ ...s, mode2SubMode: sub }));
  const setMode2Step = (step: number) => setState(s => ({ ...s, mode2Step: step }));
  const setMode2TargetCharImage = (id: string, image: string) => setState(s => ({ ...s, mode2TargetChars: s.mode2TargetChars.map(c => c.id === id ? { ...c, image } : c) }));
  const setMode2TargetScene = (image: string) => setState(s => ({ ...s, mode2TargetScene: image }));

  const setMode3SubMode = (sub: any) => setState(s => ({ ...s, mode3SubMode: sub }));
  const setMode3Step = (step: number) => setState(s => ({ ...s, mode3Step: step }));
  const toggleMode3TargetLang = (lang: string) => setState(s => ({ 
    ...s, 
    mode3TargetLangs: s.mode3TargetLangs.includes(lang) ? s.mode3TargetLangs.filter(l => l !== lang) : [...s.mode3TargetLangs, lang] 
  }));
  const selectAllMode3TargetLangs = () => setState(s => {
    const langs = ['英语', '韩语', '日语', '泰语', '印尼语', '越南语', '法语', '俄语', '德语', '土耳其语', '阿拉伯语', '葡萄牙语', '西班牙语', '港澳台繁中'];
    if (s.mode3TargetLangs.length === langs.length) {
      return { ...s, mode3TargetLangs: [] };
    }
    return { ...s, mode3TargetLangs: langs };
  });
  const setMode3Strategy = (stra: 'reconstruct' | 'text-audio' | null) => setState(s => ({ ...s, mode3Strategy: stra }));
  const toggleMode3Size = (size: string) => setState(s => ({ 
    ...s, 
    mode3SelectedSizes: s.mode3SelectedSizes.includes(size) ? s.mode3SelectedSizes.filter(sz => sz !== size) : [...s.mode3SelectedSizes, size] 
  }));
  const selectAllMode3Sizes = () => setState(s => {
    const sizes = ['16:9', '9:16', '1:1', '2:3', '4:5'];
    if (s.mode3SelectedSizes.length === sizes.length) {
      return { ...s, mode3SelectedSizes: [] };
    }
    return { ...s, mode3SelectedSizes: sizes };
  });

  const resetProject = () => {
    setState(s => ({
      ...defaultState,
      currentView: 'home',
      currentMode: 'mode1',
      generationCount: s.generationCount
    }));
  };
  
  const incrementGenerationCount = () => {
    setState(s => ({ ...s, generationCount: s.generationCount + 1 }));
  }

  const handleMockProgress = (callback: () => void) => {
    setTimeout(callback, 3000);
  };

  return (
    <AppContext.Provider value={{
      ...state,
      setDefaultTargetLanguages,
      setCurrentView,
      setCurrentMode,
      setWorkspaceStep,
      setHistoryDate,
      setImageModel,
      setVideoModel,
      setTextModel,
      setLanguage,
      setColorMode,
      setThemeColor,
      setVideoStyle,
      toggleHistory,
      loadHistoryTask,
      setReferenceVideo,
      extractScript,
      setScriptText,
      refinePrompt,
      setRefinedPrompt,
      proceedToStep2,
      addCharacterUpload,
      addSceneUpload,
      removeCharacterUpload,
      removeSceneUpload,
      uploadCharacterImage,
      setCharacterRole,
      uploadSceneImage,
      startOptimizing,
      setAssetConfirmTab,
      confirmCharacter,
      confirmScene,
      proceedToStep4,
      generateGrid,
      toggleGridSelection,
      selectAllGrid,
      proceedToStep5,
      reRollFinalStoryboard,
      confirmFinalStoryboard,
      cancelFinalStoryboard,
      startGeneratingVideo,
      setGlobalUploadedVideo,
      setMode2SubMode,
      setMode2Step,
      setMode2TargetCharImage,
      setMode2TargetScene,
      setMode3SubMode,
      setMode3Step,
      toggleMode3TargetLang,
      selectAllMode3TargetLangs,
      setMode3Strategy,
      toggleMode3Size,
      selectAllMode3Sizes,
      resetProject,
      handleMockProgress,
      incrementGenerationCount
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
