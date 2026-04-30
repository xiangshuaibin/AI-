import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { AppMode } from '../types';
import { History, X, ChevronRight, FileVideo, CheckCircle2, ChevronDown, Upload, Trash2, ArrowRight, UserSquare, ImageIcon, MessageSquare, Crop, Sparkles, RefreshCw, Video, ArrowDown, Settings } from 'lucide-react';

export const Workspace: React.FC = () => {
  const { 
    currentMode, setCurrentMode, workspaceStep, workspaceMaxStep, isHistoryOpen, historyDate, toggleHistory, loadHistoryTask, setHistoryDate,
    imageModel, videoModel, setImageModel, setVideoModel, generationCount,
    setWorkspaceStep, referenceVideo, setReferenceVideo, extractScript, scriptText, setScriptText, isRefiningPrompt, refinedPrompt, refinePrompt, proceedToStep2,
    characterUploads, sceneUploads, addCharacterUpload, addSceneUpload, removeCharacterUpload, removeSceneUpload, uploadCharacterImage, uploadSceneImage, startOptimizing,
    isOptimizingAssets, hasOptimizedAssets, assetConfirmTab, setAssetConfirmTab, characterResults, sceneResults, confirmCharacter, confirmScene, proceedToStep4,
    isGeneratingGrid, hasGrid, gridImages, selectedGridIndices, generateGrid, toggleGridSelection, selectAllGrid, proceedToStep5,
    finalStoryboards, reRollFinalStoryboard, confirmFinalStoryboard, startGeneratingVideo,
    handleMockProgress,
    setCurrentView,
    incrementGenerationCount,
    textModel,
    setTextModel,
    language,
    setLanguage,
    colorMode,
    setColorMode,
    defaultTargetLanguages,
    setDefaultTargetLanguages
  } = useAppContext();

  const [isVideoLoading, setIsVideoLoading] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [isImageDropdownOpen, setIsImageDropdownOpen] = useState(false);
  const [isVideoDropdownOpen, setIsVideoDropdownOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const navigateToResult = () => {
    setIsVideoLoading(true);
    setVideoProgress(0);
    const interval = setInterval(() => {
      setVideoProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          incrementGenerationCount();
          setCurrentView('result');
          return 100;
        }
        return p + 5;
      });
    }, 150);
  };

  const handleStartGeneratingVideo = () => {
    startGeneratingVideo();
    navigateToResult();
  };

  const MOCK_HISTORY = [
    { title: '魔法传奇-终版', time: '14:30', phase: '生成视频', status: '已完成', count: 3 },
    { title: '剑与远征-测试', time: '10:15', phase: '素材确认', status: '进行中', count: 1 },
    { title: '赛博纪元-主推', time: '09:00', phase: '分镜确认', status: '进行中', count: 2 },
  ];

  return (
    <div className="h-screen flex text-white overflow-hidden bg-[var(--color-background)] font-sans">
      
      {/* History Drawer */}
      <div className={`flex flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-300 ${isHistoryOpen ? 'w-80' : 'w-16'} justify-between`}>
        {!isHistoryOpen ? (
          <div className="flex flex-col items-center py-4 space-y-4 pt-6 flex-1 cursor-pointer hover:bg-[rgba(255,255,255,0.02)] transition-colors" onClick={toggleHistory}>
            <History className="w-5 h-5 text-[#8E8E93]" />
            <div className="[writing-mode:vertical-lr] text-xs text-[#8E8E93] tracking-widest mt-2 select-none">历史</div>
          </div>
        ) : (
          <div className="flex flex-col flex-1 overflow-hidden">
            <div className="h-16 flex items-center justify-between px-4 border-b border-[var(--color-border)] shrink-0">
              <span className="font-semibold text-sm">历史任务</span>
              <button onClick={toggleHistory} className="text-[#8E8E93] hover:text-white p-1 rounded-md hover:bg-[rgba(255,255,255,0.05)]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 border-b border-[var(--color-border)] shrink-0">
              <input type="date" value={historyDate} onChange={(e) => setHistoryDate(e.target.value)} className="w-full bg-[#2A2C32] border border-[var(--color-border)] text-sm rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[var(--color-accent)]" />
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3">
              {MOCK_HISTORY.map((item, i) => (
                <div key={i} onClick={loadHistoryTask} className="p-3 rounded-xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.02)] hover:bg-[rgba(255,255,255,0.05)] cursor-pointer transition-colors group">
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-medium text-sm text-white group-hover:text-[var(--color-accent)]">{item.title}</div>
                    <span className="text-xs text-[#8E8E93]">{item.time}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#8E8E93]">
                    <span>阶段：{item.phase}</span>
                    <span className={`px-2 py-0.5 rounded ${item.status === '已完成' ? 'bg-[rgba(52,199,89,0.1)] text-[#34C759]' : 'bg-[rgba(255,159,10,0.1)] text-[#FF9F0A]'}`}>{item.status}</span>
                  </div>
                  <div className="mt-2 text-xs text-[#8E8E93] border-t border-[var(--color-border)] pt-2">
                    抽视频：{item.count} 次
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Settings Button */}
        <div className="p-4 border-t border-[var(--color-border)] flex justify-center shrink-0">
           <button onClick={() => setIsSettingsOpen(true)} className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 text-[#8E8E93] hover:text-white transition-all">
              <Settings className="w-5 h-5" />
           </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col relative overflow-hidden">
        
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-[var(--color-border)] bg-[var(--color-surface)] flex-shrink-0">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentView('home')}>
              <div className="w-6 h-6 bg-[var(--color-accent)] rounded text-white flex items-center justify-center font-bold text-xs select-none">全</div>
              <span className="font-semibold text-white tracking-wide text-sm hidden md:block">全链路成片</span>
            </div>
            
            <div className="hidden lg:flex bg-[#2A2C32] p-1 rounded-lg">
              {(['mode1', 'mode2', 'mode3'] as AppMode[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setCurrentMode(mode)}
                  className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors ${currentMode === mode ? 'bg-[rgba(10,132,255,0.15)] text-[var(--color-accent)]' : 'text-[#8E8E93] hover:text-white'}`}
                >
                  {mode === 'mode1' ? '全链路成片' : mode === 'mode2' ? '资产置换' : '多语言与多尺寸'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs">
              <span className="px-2 py-1 rounded bg-[#2A2C32] text-[#8E8E93] border border-[var(--color-border)] select-none whitespace-nowrap">{useAppContext().textModel}</span>
              
              <div className="relative">
                <button onClick={() => setIsImageDropdownOpen(!isImageDropdownOpen)} className="flex items-center gap-1 px-3 py-1 rounded bg-[rgba(255,255,255,0.05)] text-white border border-[var(--color-border)] hover:bg-[rgba(255,255,255,0.1)] transition-colors">
                  {imageModel} <ChevronDown className="w-3 h-3" />
                </button>
                {isImageDropdownOpen && (
                  <div className="absolute top-full right-0 mt-1 w-32 bg-[#2A2C32] border border-[var(--color-border)] rounded-lg shadow-xl z-50 py-1">
                    {['Image2', 'Midjourney'].map(m => (
                      <div key={m} onClick={() => {setImageModel(m); setIsImageDropdownOpen(false);}} className="px-3 py-1.5 text-xs text-white hover:bg-[rgba(10,132,255,0.2)] cursor-pointer">{m}</div>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative">
                <button onClick={() => setIsVideoDropdownOpen(!isVideoDropdownOpen)} className="flex items-center gap-1 px-3 py-1 rounded bg-[rgba(255,255,255,0.05)] text-white border border-[var(--color-border)] hover:bg-[rgba(255,255,255,0.1)] transition-colors">
                  {videoModel} <ChevronDown className="w-3 h-3" />
                </button>
                {isVideoDropdownOpen && (
                  <div className="absolute top-full right-0 mt-1 w-32 bg-[#2A2C32] border border-[var(--color-border)] rounded-lg shadow-xl z-50 py-1">
                    {['Seedance 2.0', 'Runway', 'Pika'].map(m => (
                      <div key={m} onClick={() => {setVideoModel(m); setIsVideoDropdownOpen(false);}} className="px-3 py-1.5 text-xs text-white hover:bg-[rgba(10,132,255,0.2)] cursor-pointer">{m}</div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="text-xs px-3 py-1.5 rounded-md bg-[rgba(255,159,10,0.1)] text-[#FF9F0A] font-medium border border-[rgba(255,159,10,0.2)]">
              本任务抽视频：{generationCount} 次
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-hidden flex flex-col relative">
          {currentMode === 'mode1' && <Mode1Content />}
          {currentMode === 'mode2' && <Mode2Content />}
          {currentMode === 'mode3' && <Mode3Content />}
        </main>

        {/* Settings Modal */}
        {isSettingsOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center animate-fade-in p-4">
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl w-full max-w-lg shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col">
              <div className="p-6 border-b border-[var(--color-border)] flex justify-between items-center bg-white/[0.02]">
                <h2 className="text-xl font-bold tracking-tight text-[var(--color-text-primary)]">全局设置</h2>
                <button onClick={() => setIsSettingsOpen(false)} className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] p-2 rounded-xl hover:bg-black/10 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-8 space-y-8 overflow-y-auto custom-scrollbar max-h-[70vh]">
                {/* 外观模式 */}
                <div className="space-y-4">
                  <label className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider flex items-center gap-1">
                    <div className="w-1 h-1 rounded-full bg-[var(--color-accent)]"></div>
                    外观模式
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'dark', label: '深色' },
                      { id: 'light', label: '浅色' },
                      { id: 'system', label: '系统' }
                    ].map((mode) => (
                      <button
                        key={mode.id}
                        onClick={() => setColorMode(mode.id as any)}
                        className={`py-3 rounded-xl border flex items-center justify-center font-medium transition-all ${colorMode === mode.id ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-white shadow-lg shadow-[var(--color-accent)]/20' : 'bg-black/5 border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent)]/50 hover:text-[var(--color-text-primary)]'}`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 界面语言 */}
                <div className="space-y-4">
                  <label className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider flex items-center gap-1">
                    <div className="w-1 h-1 rounded-full bg-[var(--color-accent)]"></div>
                    界面语言
                  </label>
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                    {[
                      { id: 'zh', label: '简体中文' },
                      { id: 'zh-TW', label: '繁体中文' },
                      { id: 'en', label: 'English' },
                      { id: 'ko', label: '한국어' },
                      { id: 'ja', label: '日本語' }
                    ].map((lang) => (
                      <button
                        key={lang.id}
                        onClick={() => setLanguage(lang.id as any)}
                        className={`py-3 rounded-xl border flex items-center justify-center font-medium transition-all ${language === lang.id ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-white shadow-lg' : 'bg-black/5 border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent)]/50'}`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="p-6 border-t border-[var(--color-border)] bg-white/[0.02] flex justify-end">
                <button 
                  onClick={() => setIsSettingsOpen(false)} 
                  className="w-full py-4 bg-[var(--color-accent)] text-white rounded-2xl font-bold hover:brightness-110 transition-all shadow-xl shadow-[var(--color-accent)]/20"
                >
                  保存设置并关闭
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- Mode 1 Flow ---

const Mode1Content = () => {
  const { workspaceStep, setWorkspaceStep, workspaceMaxStep, videoStyle } = useAppContext();

  const rawSteps = [
    { num: 1, label: '参考视频与脚本' },
    { num: 2, label: '角色与场景素材' },
    { num: 3, label: '素材确认' },
    { num: 4, label: videoStyle === 'combat' ? '拟实机录屏参考帧' : '九宫格分镜总览' },
    { num: 5, label: '终版分镜确认' },
    { num: 6, label: '生成视频' }
  ];

  const steps = rawSteps.filter(s => {
    if (videoStyle === 'combat' && s.num === 5) return false;
    return true;
  }).map((s, i) => ({ ...s, displayNum: i + 1 }));

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-black/40">
      {/* Header & Steps */}
      <div className="flex-shrink-0 pt-8 px-8 flex justify-center">
        <div className="w-full max-w-[1400px] glass-panel px-8 py-4 flex justify-between items-center shadow-2xl">
          {steps.map((s, i) => (
            <React.Fragment key={s.num}>
              <div 
                onClick={() => s.num <= (workspaceMaxStep || 1) ? setWorkspaceStep(s.num as any) : null}
                className={`flex items-center gap-3 group transition-all ${s.num <= (workspaceMaxStep || 1) ? 'cursor-pointer' : 'opacity-40'}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${workspaceStep === s.num ? 'bg-[var(--color-accent)] text-white scale-110 shadow-[0_0_15px_rgba(10,132,255,0.4)]' : s.num <= (workspaceMaxStep || 1) ? 'bg-[#2A2C32] text-[var(--color-accent)] group-hover:bg-[#3A3C42]' : 'bg-[#1A1A1C] text-[#4A4C52]'}`}>
                  {s.num < workspaceStep ? <CheckCircle2 className="w-4 h-4" /> : s.displayNum}
                </div>
                <span className={`text-xs font-semibold tracking-wide ${workspaceStep === s.num ? 'text-white' : 'text-[#8E8E93] group-hover:text-white'}`}>{s.label}</span>
              </div>
              {i < steps.length - 1 && <div className="h-[1px] bg-white/5 flex-1 mx-6"></div>}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Content Area - Split Bento Grid */}
      <div className="flex-1 w-full max-w-[1400px] mx-auto p-8 overflow-hidden">
        <div className="h-full animate-fade-in">
          {workspaceStep === 1 && <Step1 />}
          {workspaceStep === 2 && <Step2 />}
          {workspaceStep === 3 && <Step3 />}
          {workspaceStep === 4 && <Step4 />}
          {workspaceStep === 5 && <Step5 />}
          {workspaceStep === 6 && <Step6 />}
        </div>
      </div>
    </div>
  );
};

// --- Steps Content ---

const Step1 = () => {
  const { referenceVideo, setReferenceVideo, extractScript, isExtractingScript, scriptText, setScriptText, isRefiningPrompt, refinePrompt, refinedPrompt, setRefinedPrompt, proceedToStep2, textModel } = useAppContext();
  
  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-0">
        {/* Left Side: Inputs & Reference */}
        <div className="flex flex-col gap-6 overflow-y-auto custom-scrollbar pr-2">
          {/* Reference Video Card */}
          <div className="bento-card p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white tracking-tight">参考视频与脚本提取</h3>
              <FileVideo className="w-4 h-4 text-[var(--color-accent)]" />
            </div>
            
            <div className="flex flex-col gap-4">
              {!referenceVideo ? (
                <div onClick={() => setReferenceVideo(true)} className="h-40 rounded-2xl border-2 border-dashed border-white/5 hover:border-[var(--color-accent)]/50 bg-white/[0.02] flex flex-col items-center justify-center cursor-pointer transition-all group overflow-hidden relative">
                  <div className="absolute inset-0 bg-[var(--color-accent)]/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <Upload className="w-8 h-8 text-[#8E8E93] mb-3 group-hover:text-white group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium text-[#8E8E93] group-hover:text-white">点击上传或拖入参考视频</span>
                </div>
              ) : (
                <div className="h-40 rounded-2xl bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/30 flex flex-col items-center justify-center relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--color-accent)]" />
                   </div>
                   <div className="w-16 h-16 bg-[var(--color-accent)]/20 rounded-full flex items-center justify-center mb-2">
                      <FileVideo className="w-8 h-8 text-[var(--color-accent)]" />
                   </div>
                   <span className="text-sm text-white font-bold">{videoStyle === 'combat' ? 'combat_gameplay_ref.mp4' : 'demo_video.mp4'} 已就绪</span>
                   <button onClick={() => setReferenceVideo(false)} className="mt-2 text-xs text-[#8E8E93] hover:text-white">重新上传</button>
                </div>
              )}

              <button 
                onClick={extractScript} 
                disabled={!referenceVideo || isExtractingScript} 
                className="w-full py-3 bg-[var(--color-accent-soft)] text-[var(--color-accent)] rounded-xl text-sm font-bold hover:bg-[var(--color-accent)] hover:text-white transition-all disabled:opacity-20 shadow-lg shadow-blue-500/10"
              >
                {isExtractingScript ? 'AI 深度解析中...' : (scriptText ? '重新提取脚本' : `一键提取${videoStyle === 'combat' ? '战斗' : ''}脚本 (${textModel})`)}
              </button>
            </div>
          </div>

          {/* Raw Script Input */}
          <div className="bento-card p-6 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white tracking-tight">{videoStyle === 'combat' ? '战斗脚本大纲 / 玩法描述' : '脚本大纲 / 原始创意'}</h3>
              <MessageSquare className="w-4 h-4 text-[#8E8E93]" />
            </div>
            <textarea 
              value={scriptText} 
              onChange={e => setScriptText(e.target.value)} 
              placeholder={videoStyle === 'combat' ? "描述战斗场景、怪物类型、技能动作及预期的 UI 表现..." : "请输入每一行代表一个镜头、一个节奏点或一个卖点画面..."}
              className="flex-1 w-full bg-black/20 border border-white/5 rounded-xl p-5 text-sm text-white placeholder-[#4A4C52] focus:outline-none focus:border-[var(--color-accent)]/50 resize-none transition-all leading-relaxed"
            />
          </div>
        </div>

        {/* Right Side: AI Refined Result */}
        <div className="flex flex-col gap-6 overflow-y-auto custom-scrollbar">
           <div className="bento-card p-6 flex-1 flex flex-col border-[var(--color-accent)]/20">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                   <div className="w-6 h-6 bg-[var(--color-accent)] rounded-full flex items-center justify-center">
                      <Sparkles className="w-3.5 h-3.5 text-white" />
                   </div>
                   <h3 className="text-sm font-bold text-white tracking-tight">AI 细化后的生成提示词</h3>
                </div>
                {!refinedPrompt && (
                  <button 
                    onClick={refinePrompt} 
                    disabled={!scriptText || isRefiningPrompt} 
                    className="btn-primary flex items-center gap-2"
                  >
                    {isRefiningPrompt ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <ArrowRight className="w-4 h-4" />}
                    <span>AI 细化</span>
                  </button>
                )}
              </div>

              {!refinedPrompt ? (
                <div className="flex-1 border-2 border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center p-12 text-center bg-white/[0.01]">
                   <p className="text-[#4A4C52] text-sm mb-4">请在左侧输入脚本大纲或提取参考视频，点击“AI细化”生成可执行的导演提示词。</p>
                </div>
              ) : (
                <div className="flex-1 flex flex-col animate-fade-in">
                   <textarea 
                    value={refinedPrompt} 
                    onChange={e => setRefinedPrompt(e.target.value)} 
                    className="flex-1 w-full bg-white/[0.03] border border-[var(--color-accent)]/30 rounded-2xl p-6 text-sm text-white leading-loose focus:outline-none focus:border-[var(--color-accent)] resize-none transition-all"
                  />
                  <div className="mt-4 flex items-center gap-3 p-4 bg-[var(--color-accent-soft)] rounded-xl">
                     <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)]" />
                     <p className="text-[#8E8E93] text-xs leading-relaxed">提示：AI 已为您补全了景别、构图、光影及情绪细节，后续将基于此生成分镜。</p>
                  </div>
                </div>
              )}
           </div>
        </div>
      </div>

      {/* Persistent Footer - Non Blocking */}
      <div className="flex-shrink-0 py-4 flex justify-end">
        <button 
          onClick={proceedToStep2} 
          disabled={!scriptText && !refinedPrompt} 
          className="btn-primary h-14 px-12 group"
        >
          <span className="flex items-center gap-3 text-base">
            完成初步规划，下一步
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
        </button>
      </div>
    </div>
  );
};

const Step2 = () => {
  const { characterUploads, sceneUploads, addCharacterUpload, addSceneUpload, removeCharacterUpload, removeSceneUpload, uploadCharacterImage, setCharacterRole, uploadSceneImage, startOptimizing } = useAppContext();
  const totalUploads = characterUploads.length + sceneUploads.length;

  return (
    <div className="h-full flex flex-col gap-6 overflow-hidden">
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
        {/* Scenes Section - Bento Card */}
        <div className="lg:col-span-5 flex flex-col gap-6 overflow-y-auto custom-scrollbar pr-2">
          <div className="bento-card p-6 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <ImageIcon className="w-5 h-5 text-[var(--color-accent)]" />
                <h3 className="text-sm font-bold text-white tracking-tight">场景参考素材</h3>
              </div>
              <span className="text-xs text-[#8E8E93] font-bold">{sceneUploads.length} / 2</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {sceneUploads.map((sc, i) => (
                <div key={sc.id} className="relative group rounded-3xl overflow-hidden bg-black/40 border border-white/5 aspect-video hover:border-[var(--color-accent)]/40 transition-all shadow-xl">
                  {sc.image ? (
                    <>
                      <img src={sc.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                      <button onClick={() => removeSceneUpload(sc.id)} className="absolute top-2 right-2 w-8 h-8 bg-black/60 backdrop-blur-xl rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 scale-90 group-hover:scale-100">
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="absolute bottom-2 left-3">
                         <span className="text-[10px] font-black text-white/50 uppercase tracking-tighter">场景 {i+1}</span>
                      </div>
                    </>
                  ) : (
                    <div onClick={() => uploadSceneImage(sc.id)} className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer hover:bg-white/[0.03] group transition-all">
                      <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center mb-2 group-hover:bg-[var(--color-accent)] group-hover:shadow-[0_0_20px_rgba(10,132,255,0.4)] transition-all">
                        <Upload className="w-5 h-5 text-[#8E8E93] group-hover:text-white" />
                      </div>
                      <span className="text-[10px] font-bold text-[#4A4C52] group-hover:text-white tracking-wide">添加场景</span>
                    </div>
                  )}
                </div>
              ))}
              {sceneUploads.length < 2 && (
                <button onClick={addSceneUpload} className="aspect-video rounded-3xl border-2 border-dashed border-white/5 hover:border-[var(--color-accent)]/40 flex items-center justify-center text-[10px] font-bold text-[#4A4C52] hover:text-[var(--color-accent)] transition-all bg-white/[0.01]">
                  + 场景槽位
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Characters Section - Bento Card */}
        <div className="lg:col-span-7 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
          <div className="bento-card p-6 flex flex-col gap-4 min-h-full">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-3">
                <UserSquare className="w-5 h-5 text-[#FF9F0A]" />
                <h3 className="text-sm font-bold text-white tracking-tight">核心角色数字资产</h3>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-[#8E8E93] font-bold tracking-widest">共 {characterUploads.length} 组</span>
                <button onClick={addCharacterUpload} className="w-8 h-8 flex items-center justify-center bg-[var(--color-accent-soft)] text-[var(--color-accent)] rounded-full hover:bg-[var(--color-accent)] hover:text-white transition-all">
                  +
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
              {characterUploads.map((c, i) => (
                <div key={c.id} className="relative group rounded-3xl overflow-hidden bg-black/40 border border-white/5 aspect-video hover:border-[#FF9F0A]/40 transition-all shadow-xl">
                  {c.image ? (
                    <>
                      <img src={c.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                      <button onClick={() => removeCharacterUpload(c.id)} className="absolute top-2 right-2 w-8 h-8 bg-black/60 backdrop-blur-xl rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 scale-75 group-hover:scale-100">
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="absolute bottom-2 left-3 flex flex-col gap-1 z-10 w-[calc(100%-1.5rem)]">
                        <div className="flex items-center justify-between">
                           <div className="w-5 h-5 bg-[#FF9F0A] rounded-lg flex items-center justify-center text-[10px] font-black text-black shadow-lg">#{i+1}</div>
                        </div>
                        <input value={c.role} onChange={e => setCharacterRole(c.id, e.target.value)} onClick={e => e.stopPropagation()} placeholder="角色身份" className="bg-black/60 border border-white/20 rounded px-2 py-1 text-[10px] text-white focus:border-[#FF9F0A] outline-none w-full shadow-lg h-6" />
                      </div>
                    </>
                  ) : (
                    <div onClick={() => uploadCharacterImage(c.id)} className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer hover:bg-white/[0.03] group transition-all">
                      <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[#FF9F0A] group-hover:rotate-12 transition-all">
                        <Upload className="w-4 h-4 text-[#4A4C52] group-hover:text-black" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-shrink-0 flex justify-center py-4">
        <button onClick={startOptimizing} disabled={totalUploads === 0} className="btn-primary h-14 px-16 group shadow-[0_0_40px_rgba(10,132,255,0.25)]">
          <span className="flex items-center gap-4 text-base tracking-wide">
            同步至 AI 炼金实验室
            <Sparkles className="w-5 h-5 group-hover:rotate-45 transition-transform" />
          </span>
        </button>
      </div>
    </div>
  );
};

const Step3 = () => {
  const { isOptimizingAssets, assetConfirmTab, setAssetConfirmTab, characterResults, sceneResults, confirmCharacter, confirmScene, proceedToStep4, imageModel } = useAppContext();

  if (isOptimizingAssets) {
    return (
      <div className="h-full flex flex-col items-center justify-center">
        <div className="relative w-24 h-24 mb-8">
           <div className="absolute inset-0 rounded-3xl border-4 border-white/5"></div>
           <div className="absolute inset-0 border-4 border-[var(--color-accent)] border-t-transparent rounded-3xl animate-spin shadow-[0_0_20px_rgba(10,132,255,0.4)]"></div>
        </div>
        <h2 className="text-xl font-bold text-white mb-3">AI 正在深度解析您的视觉资产</h2>
        <p className="text-[#8E8E93] text-sm animate-pulse flex items-center gap-2"><Sparkles className="w-4 h-4" /> 正在构建多角度特征一致性模型 (Consistent Character Training)...</p>
      </div>
    );
  }

  const allCharsConfirmed = characterResults.every(c => c.status === 'approved');
  const allScenesConfirmed = sceneResults.every(s => s.status === 'approved');

  return (
    <div className="h-full flex flex-col gap-6 overflow-hidden">
      <div className="flex-shrink-0 flex gap-4 p-2 bg-white/5 rounded-2xl w-fit mx-auto mb-2 shadow-inner">
        <button onClick={() => setAssetConfirmTab('character')} className={`px-8 py-2.5 text-xs font-bold rounded-xl transition-all ${assetConfirmTab === 'character' ? 'bg-[var(--color-accent)] text-white shadow-lg' : 'text-[#8E8E93] hover:text-white'}`}>
          角色资产 ({characterResults.filter(c => c.status==='approved').length}/{characterResults.length})
        </button>
        <button onClick={() => setAssetConfirmTab('scene')} className={`px-8 py-2.5 text-xs font-bold rounded-xl transition-all ${assetConfirmTab === 'scene' ? 'bg-[var(--color-accent)] text-white shadow-lg' : 'text-[#8E8E93] hover:text-white'}`}>
          场景资产 ({sceneResults.filter(s => s.status==='approved').length}/{sceneResults.length})
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-1">
        {assetConfirmTab === 'character' ? (
          <div className="flex flex-col gap-6">
            {characterResults.map((c, i) => (
              <div key={c.id} className="bento-card p-6 flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#FF9F0A] flex items-center justify-center text-xs font-black text-black">#{i+1}</span>
                    <h3 className="text-sm font-bold text-white">{c.role} - 特征一致性资产组</h3>
                  </div>
                  <button onClick={() => confirmCharacter(c.id)} className={`h-10 px-6 rounded-xl text-[10px] font-black tracking-widest uppercase transition-all ${c.status === 'approved' ? 'bg-[#34C759]/10 text-[#34C759] border border-[#34C759]/30' : 'btn-primary'}`}>
                    {c.status === 'approved' ? 'Asset Locked' : '确认并锁定资产'}
                  </button>
                </div>

                <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
                  {/* Original */}
                  <div className="flex flex-col gap-2 shrink-0">
                    <span className="text-[10px] font-black text-[#4A4C52] uppercase tracking-widest px-2">原图</span>
                    <div className="w-[180px] aspect-[16/9] rounded-xl overflow-hidden border border-white/10 bg-black/40">
                      <img src={c.originalImage} className="w-full h-full object-cover" />
                    </div>
                  </div>
                  
                  {/* Refined */}
                  <div className="flex flex-col gap-2 shrink-0">
                    <span className="text-[10px] font-black text-[var(--color-accent)] uppercase tracking-widest px-2">优化图</span>
                    <div className="w-[220px] aspect-[16/9] rounded-xl overflow-hidden border-2 border-[var(--color-accent)]/30 bg-black/40 shadow-[0_0_20px_rgba(10,132,255,0.1)]">
                      <img src={c.mainImage} className="w-full h-full object-cover" />
                    </div>
                  </div>

                  {/* Front */}
                  <div className="flex flex-col gap-2 shrink-0">
                    <span className="text-[10px] font-black text-[#8E8E93] uppercase tracking-widest px-2">正视图</span>
                    <div className="w-[180px] aspect-[16/9] rounded-xl overflow-hidden border border-white/10 bg-black/40">
                      <img src={c.frontImage || c.mainImage} className="w-full h-full object-cover" />
                    </div>
                  </div>

                  {/* Side */}
                  <div className="flex flex-col gap-2 shrink-0">
                    <span className="text-[10px] font-black text-[#8E8E93] uppercase tracking-widest px-2">侧视图</span>
                    <div className="w-[180px] aspect-[16/9] rounded-xl overflow-hidden border border-white/10 bg-black/40">
                      <img src={c.sideImage || c.mainImage} className="w-full h-full object-cover" />
                    </div>
                  </div>

                  {/* Back */}
                  <div className="flex flex-col gap-2 shrink-0">
                    <span className="text-[10px] font-black text-[#8E8E93] uppercase tracking-widest px-2">背视图</span>
                    <div className="w-[180px] aspect-[16/9] rounded-xl overflow-hidden border border-white/10 bg-black/40">
                      <img src={c.backImage || c.mainImage} className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {sceneResults.map((s, i) => (
              <div key={s.id} className="bento-card p-4 overflow-hidden flex flex-col gap-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                   <div className="flex flex-col gap-2">
                      <span className="text-[10px] font-black text-[#4A4C52] uppercase px-2">Original Context</span>
                      <div className="aspect-video rounded-3xl overflow-hidden border border-white/5"><img src={s.originalImage} className="w-full h-full object-cover grayscale opacity-40" /></div>
                   </div>
                   <div className="flex flex-col gap-2">
                      <span className="text-[10px] font-black text-[var(--color-accent)] uppercase px-2">Refined Environment</span>
                      <div className="aspect-video rounded-3xl overflow-hidden border-2 border-[var(--color-accent)]/30 group">
                        <img src={s.mainImage} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                      </div>
                   </div>
                </div>
                <div className="flex justify-between items-center px-2 py-2">
                   <p className="text-xs text-[#8E8E93] font-medium">环境一致性协议已验证。色彩空间：Rec.709 电影级冷调。</p>
                   <button onClick={() => confirmScene(s.id)} className={`h-12 px-10 rounded-xl text-xs font-bold transition-all ${s.status === 'approved' ? 'bg-[#34C759]/10 text-[#34C759] border border-[#34C759]/30' : 'btn-primary'}`}>
                    {s.status === 'approved' ? 'Scene Approved' : '确认场景'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex-shrink-0 flex justify-center py-4">
        <button onClick={proceedToStep4} disabled={!allCharsConfirmed || !allScenesConfirmed || (characterResults.length===0 && sceneResults.length===0)} className="btn-primary h-14 px-16 group shadow-2xl">
          <span className="flex items-center gap-3 text-base">
            资源已就绪，进入分镜规划
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1" />
          </span>
        </button>
      </div>
    </div>
  );
};

const Step4 = () => {
  const { isGeneratingGrid, hasGrid, generateGrid, gridImages, selectedGridIndices, toggleGridSelection, proceedToStep5, refinedPrompt, videoStyle } = useAppContext();

  return (
    <div className="h-full flex flex-col gap-6 overflow-hidden">
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0">
        
        {/* Left Side: Instructions & Selection Summary */}
        <div className="lg:col-span-4 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
           <div className="bento-card p-6 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                 <Sparkles className="w-5 h-5 text-[var(--color-accent)]" />
                 <h3 className="text-sm font-bold text-white tracking-tight">{videoStyle === 'combat' ? '录屏参考帧生成' : '九宫格分镜生成'}</h3>
              </div>
              
              <div className="p-4 bg-white/[0.03] rounded-2xl border border-white/5">
                 <h4 className="text-[10px] uppercase tracking-widest text-[#8E8E93] font-bold mb-2">导演创意摘要</h4>
                 <p className="text-xs text-[#A1A1AA] leading-relaxed line-clamp-4">{refinedPrompt}</p>
                 <button className="mt-3 text-[10px] font-bold text-[var(--color-accent)] hover:opacity-80">查看完整提示词</button>
              </div>

              <div className="flex flex-col gap-3">
                 <div className="flex justify-between text-xs">
                    <span className="text-[#8E8E93]">推荐策略</span>
                    <span className="text-[#34C759] font-bold">Image2 风格增强</span>
                 </div>
                 <div className="flex justify-between text-xs">
                    <span className="text-[#8E8E93]">生成版本</span>
                    <span className="text-white font-bold">v2.0 Beta</span>
                 </div>
              </div>

              <div className="mt-4 pt-6 border-t border-white/5">
                 <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-bold text-white">选择最优版本</h4>
                    <span className="text-[10px] text-[#8E8E93]">从生成的 4 组方案中选择其一</span>
                 </div>
                 <p className="text-[10px] text-[#4A4C52] leading-relaxed">选定方案后，系统将自动对该九宫格进行切片处理，并关联角色资产进行一致化重绘。</p>
              </div>
           </div>
        </div>

        {/* Right Side: Large Grid View */}
        <div className="lg:col-span-8 flex flex-col gap-6 overflow-hidden">
           <div className="bento-card p-6 flex-1 flex flex-col items-center justify-center min-h-0 relative overflow-hidden">
              {!hasGrid && !isGeneratingGrid && (
                <div className="flex flex-col items-center gap-6 animate-fade-in text-center">
                  <div className="w-24 h-24 rounded-[32px] bg-white/[0.02] border border-white/5 flex items-center justify-center shadow-inner">
                    <ImageIcon className="w-10 h-10 text-[var(--color-accent)] opacity-40" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{videoStyle === 'combat' ? '生成首批录屏参考帧' : '生成首批分镜概览'}</h3>
                    <p className="text-sm text-[#8E8E93] max-w-sm">{videoStyle === 'combat' ? '基于角色、场景与战斗脚本，系统将生成多组拟实机录屏参考帧，用于评估 UI 布局、镜头机位、操作反馈与战斗节奏。' : '基于您的资产与脚本，系统将构筑 4 组导演级九宫格视角供您初步评估。'}</p>
                  </div>
                  <button onClick={generateGrid} className="btn-primary h-12 px-10 shadow-[0_0_40px_rgba(10,132,255,0.2)]">{videoStyle === 'combat' ? '生成录屏参考帧' : '立即启动渲染引擎'}</button>
                </div>
              )}

              {isGeneratingGrid && (
                <div className="flex flex-col items-center gap-6">
                   <div className="relative w-16 h-16">
                      <div className="absolute inset-0 rounded-2xl border-4 border-white/5"></div>
                      <div className="absolute inset-0 border-4 border-[var(--color-accent)] border-t-transparent rounded-2xl animate-spin shadow-[0_0_20px_rgba(10,132,255,0.45)]"></div>
                   </div>
                   <p className="text-xs font-black text-white/40 animate-pulse tracking-widest uppercase">正在处理视觉几何...</p>
                </div>
              )}

              {hasGrid && (
                <div className="w-full h-full flex flex-col overflow-y-auto custom-scrollbar pr-2 pb-20">
                   <div className="flex justify-between items-center mb-4 px-2">
                       <h3 className="text-sm font-bold text-white tracking-tight">{videoStyle === 'combat' ? '为您生成了 4 组录屏参考方案' : '为您生成了 4 组分镜预选方案'}</h3>
                       <button onClick={generateGrid} className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold transition-all border border-white/5">
                           <RefreshCw className="w-3.5 h-3.5" />
                           {videoStyle === 'combat' ? '重新生成参考帧' : '重新生成九宫格'}
                       </button>
                   </div>
                   <div className="grid grid-cols-2 gap-6 p-2">
                     {gridImages.slice(0,4).map((img, i) => {
                       const isSelected = selectedGridIndices.includes(i);
                       return (
                         <div key={i} onClick={() => toggleGridSelection(i)} className={`relative rounded-3xl overflow-hidden cursor-pointer group transition-all duration-700 shadow-2xl ${isSelected ? 'ring-4 ring-[var(--color-accent)] ring-offset-4 ring-offset-black scale-[0.98]' : 'hover:ring-2 hover:ring-white/30'}`}>
                           <div className="aspect-square relative">
                             <img src={img} className={`w-full h-full object-cover transition-transform duration-1000 ${isSelected ? 'scale-110 blur-[1px]' : 'group-hover:scale-110'}`} />
                             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                           </div>
                           <div className="absolute top-4 left-4 w-10 h-10 bg-black/60 backdrop-blur-xl rounded-2xl flex items-center justify-center text-xs font-black text-white border border-white/10 shadow-lg">
                             版本 {i + 1}
                           </div>
                           {isSelected && (
                             <div className="absolute inset-0 bg-[var(--color-accent)]/10 animate-fade-in flex items-center justify-center backdrop-blur-[2px]">
                                <CheckCircle2 className="w-16 h-16 text-white shadow-[0_0_30px_rgba(255,255,255,0.5)]" />
                             </div>
                           )}
                         </div>
                       )
                     })}
                   </div>
                </div>
              )}
           </div>
        </div>
      </div>

      <div className="flex-shrink-0 flex justify-center py-6 bg-gradient-to-t from-[#0A0A0B] to-transparent">
        <button onClick={proceedToStep5} disabled={!hasGrid || selectedGridIndices.length === 0} className="btn-primary h-14 px-20 group shadow-2xl relative z-10">
          <span className="flex items-center gap-3 text-base">
            {videoStyle === 'combat' ? '确认参考帧，开始生成视频' : '确认版本，进行分拆细化'}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
        </button>
      </div>
    </div>
  );
};

const Step5 = () => {
  const { finalStoryboards, reRollFinalStoryboard, confirmFinalStoryboard } = useAppContext();
  const allConfirmed = finalStoryboards.length > 0 && finalStoryboards.every(sb => sb.status === 'approved');
  const [previewImg, setPreviewImg] = useState<string | null>(null);

  const pendingCount = finalStoryboards.filter(sb => sb.status === 'loading' || sb.status === 'pending').length;

  return (
    <div className="h-full flex flex-col gap-6 overflow-hidden">
      {/* Dynamic Header */}
      <div className="glass-panel p-4 flex justify-between items-center shadow-xl px-8">
         <div className="flex items-center gap-4">
            <h3 className="text-sm font-bold text-white">终版分镜：高一致性特征重构</h3>
            <div className="h-4 w-[1px] bg-white/10"></div>
            <span className="text-[10px] uppercase font-black text-[#8E8E93] tracking-widest">共 {finalStoryboards.length} 个镜头分拆完成</span>
         </div>
         <div className="flex items-center gap-4">
            <p className="text-[10px] text-[#4A4C52] font-black uppercase tracking-widest">基于三视图资产一致性修正已启用</p>
            {pendingCount > 0 && (
              <div className="flex items-center gap-3 text-xs text-[var(--color-accent)] font-bold animate-pulse">
                 <RefreshCw className="w-4 h-4 animate-spin" />
                 RE-DRAWING FROM ASSETS
              </div>
            )}
         </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-1">
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6 w-full max-w-[1600px] mx-auto pb-12">
          {finalStoryboards.map((sb, idx) => (
            <div key={sb.id} className={`bento-card flex flex-col overflow-hidden transition-all duration-500 group ${sb.status === 'approved' ? 'ring-2 ring-[var(--color-accent)] shadow-[0_0_30px_rgba(10,132,255,0.1)]' : ''}`}>
              {/* Cinematic Preview Area */}
              <div className="aspect-video bg-black relative group overflow-hidden">
                 {sb.status === 'loading' ? (
                   <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-xl">
                      <div className="w-8 h-8 border-2 border-white/5 border-t-[var(--color-accent)] rounded-full animate-spin mb-2"></div>
                      <span className="text-[8px] font-black text-white/30 tracking-[0.3em] uppercase">Re-drawing...</span>
                   </div>
                 ) : (
                   <>
                     {/* Mocking a split view by using a zoomed in version or just the image */}
                     <div className="w-full h-full relative">
                        <img src={sb.imageUrl} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                        <div className="absolute inset-0 border-[2px] border-white/10 group-hover:border-[var(--color-accent)]/30 transition-colors pointer-events-none"></div>
                     </div>
                     <div onClick={() => setPreviewImg(sb.imageUrl)} className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer backdrop-blur-sm shadow-inner">
                        <div className="flex flex-col items-center gap-2">
                           <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                              <Crop className="w-4 h-4 text-white" />
                           </div>
                        </div>
                     </div>
                   </>
                 )}
                 <div className="absolute top-2 left-2 bg-black/80 backdrop-blur-xl text-white text-[8px] font-black px-2 py-0.5 rounded-lg border border-white/10 shadow-2xl">
                    SHOT #{idx + 1} | {sb.duration}
                 </div>
                 <div className="absolute top-2 right-2 bg-[var(--color-accent)]/80 backdrop-blur-xl text-white text-[7px] font-black px-1.5 py-0.5 rounded uppercase">
                    Ref 1
                 </div>
              </div>
              
              {/* Information Bento Area */}
              <div className="p-4 flex flex-col gap-4 flex-1 bg-gradient-to-b from-white/[0.02] to-transparent">
                 <div className="flex justify-between items-start">
                    <h4 className="text-sm font-bold text-white tracking-tight">{sb.title}</h4>
                    {sb.status === 'approved' && (
                      <div className="flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-[#34C759]" />
                      </div>
                    )}
                 </div>

                 <div className="flex flex-col gap-3 flex-1">
                    <div className="flex flex-col gap-1 p-2.5 bg-white/[0.02] rounded-lg border border-white/5 flex-1">
                       <span className="text-[7px] font-black text-[#4A4C52] uppercase tracking-widest">Story Action</span>
                       <p className="text-[10px] text-[#A1A1AA] leading-relaxed line-clamp-2">{sb.descContent}</p>
                    </div>
                    <div className="flex flex-col gap-1 p-2.5 bg-white/[0.02] rounded-lg border border-white/5 flex-1">
                       <span className="text-[7px] font-black text-[#4A4C52] uppercase tracking-widest">Direction Notes</span>
                       <p className="text-[10px] text-[#A1A1AA] leading-relaxed line-clamp-2">{sb.descCamera}</p>
                    </div>
                 </div>
                 
                 {/* Integrated Controls */}
                 <div className="mt-1 pt-3 border-t border-white/5 flex flex-col gap-2">
                    {sb.status === 'approved' ? (
                       <button 
                         onClick={() => useAppContext().cancelFinalStoryboard(sb.id)} 
                         className="w-full h-9 rounded-lg text-[10px] font-black transition-all bg-white/5 text-white hover:bg-white/10 uppercase tracking-widest border border-white/5"
                       >
                         Unlock Shot
                       </button>
                    ) : (
                       <div className="flex gap-2">
                          <button 
                            onClick={() => reRollFinalStoryboard(sb.id)} 
                            disabled={sb.status === 'loading'} 
                            className="flex-1 h-9 bg-white/5 rounded-lg text-[9px] font-black text-white hover:bg-white/10 transition-all disabled:opacity-20 border border-white/5 uppercase tracking-wider flex items-center justify-center gap-1.5"
                          >
                            <RefreshCw className={`w-3 h-3 ${sb.status === 'loading' ? 'animate-spin' : ''}`} />
                            Redraw
                          </button>
                          <button 
                            onClick={() => confirmFinalStoryboard(sb.id)} 
                            disabled={sb.status === 'loading'} 
                            className="flex-[1.2] h-9 rounded-lg text-[9px] font-black transition-all disabled:opacity-20 uppercase tracking-wider bg-white text-black hover:scale-[1.02]"
                          >
                            Confirm Shot
                          </button>
                       </div>
                    )}
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-shrink-0 flex justify-center py-6 bg-gradient-to-t from-black to-transparent">
        <button onClick={useAppContext().startGeneratingVideo} disabled={!allConfirmed} className="btn-primary h-14 px-20 group shadow-[0_0_50px_rgba(10,132,255,0.3)]">
          <span className="flex items-center gap-4 text-base font-bold tracking-widest">
            SYNTHESIZE FULL PROJECT
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
        </button>
      </div>

      {/* Hero Modal Overlay */}
      {previewImg && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-12 backdrop-blur-2xl animate-fade-in" onClick={() => setPreviewImg(null)}>
           <img src={previewImg} className="max-w-full max-h-full object-contain rounded-[40px] shadow-[0_0_100px_rgba(0,0,0,0.8)] border border-white/10" />
           <button className="absolute top-12 right-12 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all">
              <X className="w-6 h-6" />
           </button>
        </div>
      )}
    </div>
  );
};

const Step6 = () => {
    const { videoModel } = useAppContext();
    const [progress, setProgress] = useState(0);

    React.useEffect(() => {
        const i = setInterval(() => {
            setProgress(p => {
                if(p >= 100) {
                    clearInterval(i);
                    useAppContext().setCurrentView('result');
                    return 100;
                }
                return p + 4;
            })
        }, 120);
        return () => clearInterval(i);
    }, []);

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-12 relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-accent)] opacity-[0.03] blur-[120px] rounded-full pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col items-center">
                <div className="w-24 h-24 relative mb-10 group">
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[var(--color-accent)] opacity-20 blur-2xl rounded-full"></div>
                    <div className="relative w-full h-full rounded-[3Array] bg-white/[0.03] border border-white/5 flex items-center justify-center shadow-inner overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-accent)]/20 to-transparent"></div>
                        <RefreshCw className="w-10 h-10 text-[var(--color-accent)] animate-spin [animation-duration:3s]" />
                    </div>
                </div>
                
                <h2 className="text-2xl font-bold text-white mb-3 tracking-tight">炼金工坊正在凝聚成片</h2>
                <p className="text-sm text-[#8E8E93] mb-12 max-w-sm text-center leading-relaxed font-medium">使用 <span className="text-white">{videoModel}</span> 高维度动态生成引擎，正在注入光影细节与物理运动，请稍候...</p>
                
                <div className="w-full max-w-lg flex flex-col gap-3">
                   <div className="flex justify-between items-end px-1">
                      <span className="text-[10px] font-black text-[#4A4C52] tracking-[0.2em] uppercase">Processing Core</span>
                      <span className="text-sm font-black text-white italic">{progress}%</span>
                   </div>
                   <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-[1px]">
                      <div className="h-full bg-gradient-to-r from-[var(--color-accent)] via-[#5AC8FA] to-white rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(10,132,255,0.4)]" style={{width: `${progress}%`}}></div>
                   </div>
                   <div className="flex justify-center mt-6">
                      <div className="flex gap-2 items-center text-[10px] text-[#4A4C52] font-bold">
                         <div className="w-1.5 h-1.5 rounded-full bg-[#34C759] animate-pulse"></div>
                         CLUSTER STATUS: OPTIMAL
                      </div>
                   </div>
                </div>
            </div>
        </div>
    )
}

// --- Mode 2 Flow ---

const Mode2Content = () => {
  const { mode2SubMode, setMode2SubMode } = useAppContext();

  if (mode2SubMode === 'none') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 relative overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[var(--color-accent)] opacity-[0.02] blur-[150px] rounded-full"></div>
        
        <div className="relative z-10 text-center mb-12 animate-fade-in-up">
           <h2 className="text-3xl font-black text-white mb-3 tracking-tighter">AI 爆款局部置换</h2>
           <p className="text-sm text-[#8E8E93] max-w-md mx-auto leading-relaxed">保持核心元素一致，精准重构场景或角色的细节表现</p>
        </div>

        <div className="flex gap-8 max-w-4xl w-full justify-center px-4 animate-fade-in-up [animation-delay:0.2s]">
          <div onClick={() => setMode2SubMode('characters')} className="group flex-1 aspect-[16/14] bento-card p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[var(--color-accent)] hover:bg-white/[0.02] transition-all duration-500 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-24 h-24 rounded-[32px] bg-white/[0.03] border border-white/5 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 shadow-inner overflow-hidden relative">
               <UserSquare className="w-10 h-10 text-[var(--color-accent)] relative z-10" />
               <div className="absolute inset-0 bg-[var(--color-accent)]/10 animate-pulse"></div>
            </div>
            <h3 className="text-xl font-bold text-white mb-4 tracking-tight">角色资产置换</h3>
            <p className="text-xs text-[#8E8E93] leading-relaxed font-medium">保持场景不变，仅替换圈选角色。<br/>通过高维特征匹配实现完美融合。</p>
            
            <div className="mt-8 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
               <div className="px-6 py-2 bg-[var(--color-accent)] text-white text-[10px] font-black rounded-full shadow-lg">START TRANSFORMATION</div>
            </div>
          </div>

          <div onClick={() => setMode2SubMode('scene')} className="group flex-1 aspect-[16/14] bento-card p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[var(--color-accent)] hover:bg-white/[0.02] transition-all duration-500 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-24 h-24 rounded-[32px] bg-white/[0.03] border border-white/5 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-inner overflow-hidden relative">
               <ImageIcon className="w-10 h-10 text-[var(--color-accent)] relative z-10" />
               <div className="absolute inset-0 bg-[var(--color-accent)]/10 animate-pulse [animation-delay:0.5s]"></div>
            </div>
            <h3 className="text-xl font-bold text-white mb-4 tracking-tight">场景资产置换</h3>
            <p className="text-xs text-[#8E8E93] leading-relaxed font-medium">保持角色不变，仅替换背景环境。<br/>一键切换次元空间与氛围基调。</p>

            <div className="mt-8 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
               <div className="px-6 py-2 bg-[var(--color-accent)] text-white text-[10px] font-black rounded-full shadow-lg">ENTER ENVIRONMENT LAB</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center py-6 h-full overflow-hidden">
      <div className="w-full max-w-[1200px] px-8 flex justify-between items-center mb-6">
         <div className="flex items-center gap-4">
             <button onClick={() => setMode2SubMode('none')} className="text-sm text-[#8E8E93] hover:text-white transition-colors">← 返回</button>
             <h2 className="text-base text-white font-medium">{mode2SubMode === 'characters' ? '角色资产置换' : '场景资产置换'}</h2>
         </div>
      </div>
      <div className="flex-1 w-full max-w-[1200px] px-8 overflow-hidden rounded-2xl flex flex-col">
         {mode2SubMode === 'characters' ? <Mode2Characters /> : <Mode2Scene />}
      </div>
    </div>
  );
};

const VideoUploadBox = () => {
    const { globalUploadedVideo, setGlobalUploadedVideo } = useAppContext();
    return (
        <div className="mb-8">
          <h3 className="text-sm font-medium text-white mb-3 flex items-center justify-between">
            <span>原视频参考</span>
            {globalUploadedVideo && <span className="text-[10px] text-[#34C759] font-normal border border-[#34C759] px-2 py-0.5 rounded">视频已解析</span>}
          </h3>
          {!globalUploadedVideo ? (
            <div onClick={() => setGlobalUploadedVideo(true)} className="h-32 rounded-xl border border-dashed border-[#3A3C42] hover:border-[#4A4C52] bg-[rgba(255,255,255,0.01)] flex flex-col items-center justify-center cursor-pointer transition-colors group">
              <Upload className="w-5 h-5 text-[#8E8E93] mb-2 group-hover:text-white" />
              <span className="text-sm text-[#8E8E93] group-hover:text-white">点击丢入视频，自动抽取特征帧</span>
            </div>
          ) : (
            <div className="h-24 rounded-xl border border-[var(--color-accent)] bg-[rgba(10,132,255,0.05)] flex items-center justify-between px-6 cursor-pointer">
              <div className="flex items-center gap-4">
                 <div className="w-16 h-10 bg-black rounded flex items-center justify-center overflow-hidden relative">
                    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=40&w=200" className="w-full h-full object-cover opacity-80" />
                    <CheckCircle2 className="w-5 h-5 text-white absolute" />
                 </div>
                 <div>
                    <div className="text-sm text-[var(--color-accent)] font-medium">source_gameplay.mp4</div>
                    <div className="text-xs text-[#8E8E93]">时长 00:08 · 1920x1080</div>
                 </div>
              </div>
              <button onClick={() => setGlobalUploadedVideo(false)} className="text-xs text-[#8E8E93] hover:text-white">重新上传</button>
            </div>
          )}
        </div>
    )
}

const Mode2Characters = () => {
  const { globalUploadedVideo, mode2CharSelections, mode2TargetChars, setMode2TargetCharImage, startGeneratingVideo } = useAppContext();
  
  return (
    <div className="flex-1 flex flex-col bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-8 overflow-y-auto custom-scrollbar shadow-lg relative">
      <VideoUploadBox />

      {globalUploadedVideo && (
        <div className="flex-1 pb-20 fade-in">
           <h3 className="text-sm font-medium text-white mb-3">特征帧圈选 (支持多选)</h3>
           <div className="flex flex-col xl:flex-row gap-6">
              
              {/* Frame with Selections */}
              <div className="xl:w-[500px] shrink-0">
                  <div className="w-full aspect-video bg-black rounded-lg relative overflow-hidden border border-[#2A2C32] mb-3 group">
                     <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-80" />
                     {/* Selections Overlay */}
                     <div className="absolute top-[20%] left-[30%] w-[120px] h-[180px] border-2 border-[#FF3B30] bg-[#FF3B30]/10 flex items-start p-1 rounded-sm"><span className="text-[10px] bg-[#FF3B30] text-white px-1 font-bold">A</span></div>
                     <div className="absolute top-[30%] left-[60%] w-[100px] h-[150px] border-2 border-[#0A84FF] bg-[#0A84FF]/10 flex items-start p-1 rounded-sm"><span className="text-[10px] bg-[#0A84FF] text-white px-1 font-bold">B</span></div>
                  </div>
                  <div className="flex justify-between items-center text-xs text-[#8E8E93]">
                     <span>当前帧：00:03.45</span>
                     <div className="flex gap-1 h-3">
                        <div className="w-16 bg-[#2A2C32] rounded-full"></div>
                        <div className="w-16 bg-[var(--color-accent)] rounded-full relative"><div className="absolute w-1 h-3 bg-white top-0 left-1/2 -mt-0.5 shadow"></div></div>
                        <div className="w-16 bg-[#2A2C32] rounded-full"></div>
                     </div>
                  </div>
              </div>

              {/* Target Targets */}
              <div className="flex-1 flex flex-col gap-4">
                  {mode2CharSelections.map((sel, i) => {
                      const target = mode2TargetChars.find(c => c.id === sel.id);
                      return (
                          <div key={sel.id} className="p-4 rounded-xl border border-[var(--color-border)] bg-[#2A2C32] flex gap-4">
                             <div className="flex flex-col gap-2 items-center justify-center shrink-0 w-16">
                                <div className="w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-xs" style={{borderColor: sel.color, color: sel.color}}>{i === 0 ? 'A' : 'B'}</div>
                                <span className="text-[10px] text-[#8E8E93]">目标 {i+1}</span>
                             </div>
                             <div className="w-px bg-[var(--color-border)]"></div>
                             <div className="flex-1 flex flex-col">
                                <span className="text-xs text-white mb-2">上传替换角色图</span>
                                <div className="flex gap-3 h-20">
                                   <div onClick={() => !target?.image && setMode2TargetCharImage(sel.id, 'https://images.unsplash.com/photo-1506452819864-dd6cd8fca11a?auto=format&fit=crop&q=40&w=200')} className={`w-20 h-20 rounded-lg bg-[var(--color-background)] border ${!target?.image ? 'border-dashed border-[#4A4C52] hover:bg-[#3A3C42] cursor-pointer' : 'border-[var(--color-accent)]'} flex items-center justify-center overflow-hidden`}>
                                     {target?.image ? <img src={target.image} className="w-full h-full object-cover"/> : <Upload className="w-4 h-4 text-[#8E8E93]" />}
                                   </div>
                                </div>
                             </div>
                          </div>
                      )
                  })}

                  {(mode2TargetChars.every(c => c.image)) && (
                      <div className="p-4 bg-[rgba(10,132,255,0.05)] border border-[rgba(10,132,255,0.2)] rounded-lg mt-2">
                        <h4 className="text-xs text-[var(--color-accent)] font-medium mb-1">系统生成改写 Prompt 预览</h4>
                        <p className="text-[10px] text-[#8E8E93] leading-relaxed">
                          保留原场景和镜头运镜。追踪左侧角色(A)替换为新传入的角色素材1，追踪右侧角色(B)替换为角色素材2，保持原有的交互与动作幅度。
                        </p>
                      </div>
                  )}
              </div>
           </div>
        </div>
      )}

      {globalUploadedVideo && mode2TargetChars.every(c => c.image) && (
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-[var(--color-surface)] border-t border-[var(--color-border)] flex justify-center z-20">
          <button onClick={() => { startGeneratingVideo(); useAppContext().setCurrentView('result'); }} className="btn-primary px-10 py-3 text-sm flex items-center gap-2">
            开始角色置换 <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

const Mode2Scene = () => {
  const { globalUploadedVideo, mode2TargetScene, setMode2TargetScene, startGeneratingVideo } = useAppContext();
  
  return (
    <div className="flex-1 flex flex-col bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-8 overflow-y-auto custom-scrollbar shadow-lg relative">
      <div className="mb-4 flex items-center justify-between">
         <span className="text-sm font-medium text-white">场景参考与视频输入</span>
         <button className="text-xs text-[#8E8E93] hover:text-white px-3 py-1 bg-[#2A2C32] rounded">使用刚才置换角色的结果</button>
      </div>

      <VideoUploadBox />

      {globalUploadedVideo && (
        <div className="flex-1 pb-20 fade-in">
           <h3 className="text-sm font-medium text-white mb-3">特征帧场景圈选 (单选)</h3>
           <div className="flex flex-col xl:flex-row gap-6">
              
              <div className="xl:w-[500px] shrink-0">
                  <div className="w-full aspect-video bg-black rounded-lg relative overflow-hidden border border-[#2A2C32] mb-3 group">
                     <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-80" />
                     {/* Scene Selection Overlay */}
                     <div className="absolute inset-x-[5%] inset-y-[10%] border-2 border-[var(--color-accent)] bg-[rgba(10,132,255,0.05)] flex items-start p-1 rounded-sm"><span className="text-[10px] bg-[var(--color-accent)] text-white px-1 shadow">环境区域</span></div>
                  </div>
                  <div className="flex justify-between items-center text-xs text-[#8E8E93]">
                     <span>当前帧：00:03.45</span>
                     <div className="flex gap-1 h-3">
                        <div className="w-16 bg-[#2A2C32] rounded-full"></div>
                        <div className="w-16 bg-[var(--color-accent)] rounded-full relative"><div className="absolute w-1 h-3 bg-white top-0 left-1/2 -mt-0.5 shadow"></div></div>
                        <div className="w-16 bg-[#2A2C32] rounded-full"></div>
                     </div>
                  </div>
              </div>

              <div className="flex-1 flex flex-col gap-4">
                  <div className="p-4 rounded-xl border border-[var(--color-border)] bg-[#2A2C32] flex gap-4">
                     <div className="flex-1 flex flex-col">
                        <span className="text-sm text-white font-medium mb-3">上传目标场景图</span>
                        <div onClick={() => !mode2TargetScene && setMode2TargetScene('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=40&w=400')} className={`w-full h-32 rounded-lg bg-[var(--color-background)] border ${!mode2TargetScene ? 'border-dashed border-[#4A4C52] hover:bg-[#3A3C42] cursor-pointer' : 'border-[var(--color-accent)]'} flex flex-col items-center justify-center overflow-hidden`}>
                          {mode2TargetScene ? <img src={mode2TargetScene} className="w-full h-full object-cover"/> : <><Upload className="w-5 h-5 text-[#8E8E93] mb-2" /><span className="text-xs text-[#8E8E93]">点击上传场景图</span></>}
                        </div>
                     </div>
                  </div>

                  {mode2TargetScene && (
                      <div className="p-4 bg-[rgba(10,132,255,0.05)] border border-[rgba(10,132,255,0.2)] rounded-lg mt-2">
                        <h4 className="text-xs text-[var(--color-accent)] font-medium mb-1">系统生成改写 Prompt 预览</h4>
                        <p className="text-[10px] text-[#8E8E93] leading-relaxed">
                          完全保留画面内的角色动作和时间线。将指定的外部环境轮廓替换为提供的场景素材风貌，光照材质跟随原视频物理属性。
                        </p>
                      </div>
                  )}
              </div>
           </div>
        </div>
      )}

      {globalUploadedVideo && mode2TargetScene && (
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-[var(--color-surface)] border-t border-[var(--color-border)] flex justify-center z-20">
          <button onClick={() => { startGeneratingVideo(); useAppContext().setCurrentView('result'); }} className="btn-primary px-10 py-3 text-sm flex items-center gap-2">
            开始场景置换 <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

// --- Mode 3 Flow ---

const Mode3Content = () => {
  const { mode3SubMode, setMode3SubMode } = useAppContext();

  if (mode3SubMode === 'none') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 relative overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[var(--color-accent)] opacity-[0.02] blur-[150px] rounded-full"></div>
        
        <div className="relative z-10 text-center mb-12 animate-fade-in-up">
           <h2 className="text-3xl font-black text-white mb-3 tracking-tighter uppercase italic">AI 爆款规模化适配</h2>
           <p className="text-sm text-[#8E8E93] max-w-md mx-auto leading-relaxed">一键生成多语言版本与全平台适配尺寸，快速覆盖全球市场</p>
        </div>

        <div className="flex gap-8 max-w-4xl w-full justify-center px-4 animate-fade-in-up [animation-delay:0.2s]">
          <div onClick={() => setMode3SubMode('language')} className="group flex-1 aspect-[16/14] bento-card p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[var(--color-accent)] hover:bg-white/[0.02] transition-all duration-500 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-24 h-24 rounded-[32px] bg-white/[0.03] border border-white/5 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 shadow-inner overflow-hidden relative">
               <MessageSquare className="w-10 h-10 text-[var(--color-accent)] relative z-10" />
               <div className="absolute inset-0 bg-[var(--color-accent)]/10 animate-pulse"></div>
            </div>
            <h3 className="text-xl font-bold text-white mb-4 tracking-tight">多语言本地化</h3>
            <p className="text-xs text-[#8E8E93] leading-relaxed font-medium">支持 14+ 主流出口语种。<br/>智能文案改写与文化语境重构。</p>
            
            <div className="mt-8 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 text-[10px] font-black text-[var(--color-accent)]">CLICK TO CONFIGURE</div>
          </div>

          <div onClick={() => setMode3SubMode('size')} className="group flex-1 aspect-[16/14] bento-card p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[var(--color-accent)] hover:bg-white/[0.02] transition-all duration-500 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-24 h-24 rounded-[32px] bg-white/[0.03] border border-white/5 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-inner overflow-hidden relative">
               <Crop className="w-10 h-10 text-[var(--color-accent)] relative z-10" />
               <div className="absolute inset-0 bg-[var(--color-accent)]/10 animate-pulse [animation-delay:0.5s]"></div>
            </div>
            <h3 className="text-xl font-bold text-white mb-4 tracking-tight">多尺寸全域输出</h3>
            <p className="text-xs text-[#8E8E93] leading-relaxed font-medium">适配抖音、视频号、TikTok 等全平台。<br/>基于视觉焦点的智能流体裁切。</p>

            <div className="mt-8 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 text-[10px] font-black text-[var(--color-accent)]">CLICK TO CONFIGURE</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col gap-6 overflow-hidden p-6 animate-fade-in">
      <div className="flex justify-between items-center px-4">
          <div className="flex items-center gap-4">
              <button 
                onClick={() => setMode3SubMode('none')} 
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#8E8E93] hover:text-white hover:bg-white/10 transition-all border border-white/5"
              >
                <ArrowDown className="w-4 h-4 rotate-90" />
              </button>
              <h2 className="text-xl font-bold text-white tracking-widest uppercase italic border-l-4 border-[var(--color-accent)] pl-4">
                {mode3SubMode === 'language' ? 'Global Localization Lab' : 'Multi-Format Foundry'}
              </h2>
          </div>
      </div>
      <div className="flex-1 overflow-hidden">
         {mode3SubMode === 'language' ? <Mode3Language /> : <Mode3Size />}
      </div>
    </div>
  );
};

const Mode3Language = () => {
  const { globalUploadedVideo, mode3TargetLangs, toggleMode3TargetLang, selectAllMode3TargetLangs, mode3Strategy, setMode3Strategy, startGeneratingVideo } = useAppContext();
  
  const langs = ['英语', '韩语', '日语', '泰语', '印尼语', '越南语', '法语', '俄语', '德语', '土耳其语', '阿拉伯语', '葡萄牙语', '西班牙语', '港澳台繁中'];

  return (
    <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-8 overflow-hidden pr-2">
      <div className="lg:col-span-5 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
         <div className="bento-card p-6 flex flex-col gap-6">
            <div className="flex items-center gap-3">
               <Video className="w-5 h-5 text-[var(--color-accent)]" />
               <h3 className="text-sm font-bold text-white tracking-tight">原始素材上报</h3>
            </div>
            <VideoUploadBox />
         </div>

         <div className="bento-card p-6 flex flex-col gap-6">
            <div className="flex items-center gap-3">
               <Sparkles className="w-5 h-5 text-purple-400" />
               <h3 className="text-sm font-bold text-white tracking-tight">AI 修改策略</h3>
            </div>
            <div className="flex flex-col gap-4">
               {[
                 { id: 'reconstruct', title: '本地化深度重构', desc: 'AI识别卖点并根据文化语境重构文案、字幕与视觉风格。' },
                 { id: 'text-audio', title: '仅换文字与译制', desc: '保持画面不变。仅翻译文本、替换字幕并生成 AI 同步配音。' }
               ].map(s => (
                 <div 
                   key={s.id} 
                   onClick={() => setMode3Strategy(s.id as any)}
                   className={`p-5 rounded-3xl border cursor-pointer transition-all duration-300 ${mode3Strategy === s.id ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-white shadow-xl scale-[0.98]' : 'bg-white/5 border-white/5 text-[#8E8E93] hover:border-white/20'}`}
                 >
                   <div className="flex items-center gap-3 mb-2">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${mode3Strategy === s.id ? 'border-white' : 'border-[#4A4C52]'}`}>
                         {mode3Strategy === s.id && <div className="w-2 h-2 bg-white rounded-full"></div>}
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest">{s.title}</span>
                   </div>
                   <p className={`text-[10px] leading-relaxed ${mode3Strategy === s.id ? 'text-white/70' : 'text-[#4A4C52]'}`}>{s.desc}</p>
                 </div>
               ))}
            </div>
         </div>
      </div>

      <div className="lg:col-span-7 flex flex-col gap-6 overflow-hidden">
         <div className="bento-card p-8 flex-1 flex flex-col overflow-hidden relative">
            <div className="flex justify-between items-center mb-8">
               <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse"></div>
                  <h3 className="text-xs font-black text-white uppercase tracking-widest">目标市场</h3>
               </div>
               <button 
                 onClick={selectAllMode3TargetLangs} 
                 className="px-6 py-2 bg-white/5 hover:bg-white/10 rounded-full text-[10px] font-black text-white transition-all border border-white/10"
               >
                 {mode3TargetLangs.length === langs.length ? '取消全选' : '全选'}
               </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar pr-4">
               <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                  {langs.map(l => {
                    const isSel = mode3TargetLangs.includes(l);
                    return (
                      <div 
                        key={l}
                        onClick={() => toggleMode3TargetLang(l)}
                        className={`group relative p-4 rounded-2xl border cursor-pointer transition-all duration-500 overflow-hidden ${isSel ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-white shadow-xl' : 'bg-white/[0.02] border-white/5 text-[#8E8E93] hover:border-white/20'}`}
                      >
                         <div className="flex items-center gap-3">
                            {isSel ? <CheckCircle2 className="w-4 h-4" /> : <div className="w-4 h-4 rounded border-2 border-current opacity-30"></div>}
                            <span className="text-xs font-bold tracking-tight">{l}</span>
                         </div>
                      </div>
                    )
                  })}
               </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/5 flex justify-center">
               <button 
                 onClick={() => { startGeneratingVideo(); useAppContext().setCurrentView('result'); }} 
                 disabled={!globalUploadedVideo || mode3TargetLangs.length === 0} 
                 className="btn-primary h-14 px-20 group relative overflow-hidden shadow-[0_0_50px_rgba(10,132,255,0.3)]"
               >
                 <span className="relative z-10 flex items-center gap-4 text-base font-bold tracking-widest uppercase">
                   开始全球分发
                   <ArrowRight className="w-5 h-5 group-hover:translate-x-1" />
                 </span>
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};

const Mode3Size = () => {
  const { globalUploadedVideo, mode3SelectedSizes, toggleMode3Size, selectAllMode3Sizes, startGeneratingVideo } = useAppContext();
  
  const sizes = ['16:9', '9:16', '1:1', '2:3', '4:5'];

  return (
    <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-8 overflow-hidden pr-2">
      <div className="lg:col-span-4 flex flex-col gap-6">
         <div className="bento-card p-6">
            <VideoUploadBox />
         </div>
         <div className="bento-card p-6 flex flex-col gap-4">
            <h3 className="text-xs font-black text-white uppercase tracking-widest text-center">处理状态</h3>
            <p className="text-[10px] text-[#4A4C52] text-center leading-relaxed">基于 <span className="text-[var(--color-accent)] italic font-bold">Gemini Pro Vision</span> 的焦点增强裁切技术，自动识别画面黄金分割点进行多尺寸溢出填充。</p>
         </div>
      </div>

      <div className="lg:col-span-8 flex flex-col gap-6 overflow-hidden">
         <div className="bento-card p-8 flex-1 flex flex-col overflow-hidden">
              <div className="flex justify-between items-center mb-10">
               <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse"></div>
                  <h3 className="text-xs font-black text-white uppercase tracking-widest">输出比例</h3>
               </div>
               <button onClick={selectAllMode3Sizes} className="px-6 py-2 bg-white/5 hover:bg-white/10 rounded-full text-[10px] font-black text-white transition-all border border-white/10">
                  {mode3SelectedSizes.length === sizes.length ? '取消全选' : '全选'}
               </button>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-4">
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
                   {sizes.map(s => {
                     const isSel = mode3SelectedSizes.includes(s);
                     return (
                       <div 
                         key={s}
                         onClick={() => toggleMode3Size(s)}
                         className={`group relative aspect-[3/4] p-4 rounded-2xl border cursor-pointer transition-all duration-500 overflow-hidden flex flex-col items-center justify-center gap-4 ${isSel ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-white shadow-xl' : 'bg-white/[0.02] border-white/5 text-[#8E8E93] hover:border-white/20'}`}
                       >
                          <div className={`border-2 border-current opacity-40 rounded-sm ${s === '16:9' ? 'w-10 h-6' : s === '9:16' ? 'w-6 h-10' : s === '1:1' ? 'w-8 h-8' : s === '2:3' ? 'w-6 h-9' : 'w-8 h-10'}`}></div>
                          <span className="text-xs font-bold tracking-tight">{s}</span>
                          <div className="absolute top-2 right-2">
                             {isSel ? <CheckCircle2 className="w-4 h-4" /> : <div className="w-4 h-4 rounded border-2 border-current opacity-10"></div>}
                          </div>
                       </div>
                     )
                   })}
                </div>
             </div>

             <div className="mt-8 pt-8 border-t border-white/5 flex justify-center">
                <button 
                  onClick={() => { startGeneratingVideo(); useAppContext().setCurrentView('result'); }} 
                  disabled={!globalUploadedVideo || mode3SelectedSizes.length === 0} 
                  className="btn-primary h-14 px-20 group relative overflow-hidden shadow-[0_0_50px_rgba(10,132,255,0.3)]"
                >
                  <span className="relative z-10 flex items-center gap-4 text-base font-bold tracking-widest uppercase">
                    开始智能裁切
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1" />
                  </span>
                </button>
             </div>
          </div>
        </div>

    </div>
  );
};
