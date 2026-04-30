import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Download, Repeat, ArrowRight, Sparkles, TrendingUp, Share2, Play } from 'lucide-react';
import { useTranslation } from '../hooks/useLocales';

export const Result: React.FC = () => {
  const { 
    resetProject, referenceVideo, characterUploads, sceneUploads, 
    currentMode, imageModel, videoModel, generationCount, 
    setWorkspaceStep, incrementGenerationCount
  } = useAppContext();
  const { language } = useTranslation();

  const handleRegenerate = () => {
    incrementGenerationCount();
    setWorkspaceStep(6);
    useAppContext().setCurrentView('workspace');
  }

  const getText = (zhText: string, enText: string, koText: string) => {
      if (language === 'en') return enText;
      if (language === 'ko') return koText;
      return zhText;
  }

  const modeName = currentMode === 'mode1' 
    ? getText('分镜驱动生成', 'Storyboard Driven', '스토리보드 기반 생성') 
    : currentMode === 'mode2' 
      ? getText('视频资产置换', 'Video Asset Replacement', '비디오 에셋 교체') 
      : getText('规模化适配', 'Scale Adaptation', '다중 비율 어댑터');

  return (
    <div className="h-screen flex flex-col bg-[var(--color-background)] overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[800px] h-screen bg-[var(--color-accent)] opacity-[0.03] blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      
      <header className="w-full h-20 flex items-center justify-between px-10 border-b border-white/5 bg-black/40 backdrop-blur-xl shrink-0 z-50">
        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => useAppContext().setCurrentView('home')}>
          <div className="w-10 h-10 bg-[var(--color-accent)] rounded-2xl text-white flex items-center justify-center font-black text-xl shadow-lg shadow-[var(--color-accent)]/30 group-hover:scale-105 transition-transform italic">炉</div>
          <div className="flex flex-col">
             <span className="text-sm font-black text-white tracking-[0.2em] uppercase italic">Alchemic Furnace</span>
             <span className="text-[10px] font-bold text-[#8E8E93] tracking-wider uppercase">Project Alpha</span>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
           <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-[#FF9F0A] uppercase tracking-widest flex items-center gap-2">
              <TrendingUp className="w-3 h-3" />
              {getText(`生成次数：${generationCount}`, `Efficiency: ${generationCount} Rounds`, `생성 횟수: ${generationCount}회`)}
           </div>
           <button onClick={resetProject} className="text-[10px] font-black text-[#8E8E93] hover:text-white transition-colors uppercase tracking-[0.2em] border-l border-white/10 pl-6">
              {getText('清理当前项目', 'Dispose Project', '현재 프로젝트 삭제')}
           </button>
        </div>
      </header>

      <main className="flex-1 overflow-hidden p-8 animate-fade-in">
        <div className="h-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 overflow-hidden">
          <div className="lg:col-span-8 flex flex-col gap-6 overflow-hidden">
            <div className="flex-1 bento-card border-white/10 shadow-3xl relative group overflow-hidden bg-black flex flex-col">
               <div className="flex-1 relative overflow-hidden flex items-center justify-center">
                  <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200" alt="Result" className="w-full h-full object-cover opacity-90 transition-transform duration-1000 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  
                  <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition-all duration-500 hover:bg-black/40 cursor-pointer">
                     <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-3xl border border-white/20 flex items-center justify-center group-hover:scale-110 group-hover:shadow-[0_0_50px_rgba(255,255,255,0.2)] transition-all">
                        <Play className="w-10 h-10 text-white fill-white ml-2" />
                     </div>
                  </div>

                  <div className="absolute bottom-8 left-8 flex gap-3">
                     <div className="px-5 py-2 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10 flex flex-col">
                        <span className="text-[8px] font-black text-[#8E8E93] uppercase tracking-widest">{getText('分辨率', 'Resolution', '해상도')}</span>
                        <span className="text-xs font-black text-white">4K NEURAL HD</span>
                     </div>
                     <div className="px-5 py-2 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10 flex flex-col">
                        <span className="text-[8px] font-black text-[#8E8E93] uppercase tracking-widest">{getText('帧数', 'FPS', '프레임 수')}</span>
                        <span className="text-xs font-black text-white">60 DYNAMIC</span>
                     </div>
                  </div>
               </div>

               <div className="h-24 px-8 border-t border-white/5 flex items-center justify-between bg-white/[0.02]">
                  <div className="flex gap-2">
                     <button className="h-10 px-6 rounded-full bg-white text-black font-black text-[10px] tracking-widest uppercase hover:bg-[#34C759] hover:text-white transition-all flex items-center gap-2">
                        <Download className="w-3.5 h-3.5" /> {getText('直接导出', 'Direct Export', '직접 내보내기')}
                     </button>
                     <button className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-all">
                        <Share2 className="w-4 h-4" />
                     </button>
                  </div>
                  <div className="flex items-center gap-4">
                     <span className="text-[10px] font-black text-[#4A4C52] tracking-widest uppercase italic">{getText(`由 ${videoModel} 生成`, `Synthesized via ${videoModel}`, `${videoModel} 모델로 생성됨`)}</span>
                  </div>
               </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6 h-full overflow-y-auto custom-scrollbar">
             <div className="bento-card p-8 flex flex-col gap-8 bg-gradient-to-br from-white/[0.03] to-transparent">
                <div className="flex flex-col gap-2">
                   <h3 className="text-[10px] font-black text-[#34C759] tracking-[0.3em] uppercase">{getText('状态：已完成', 'Status: Finalized', '상태: 완료')}</h3>
                   <h2 className="text-3xl font-black text-white leading-tight uppercase italic">{modeName}</h2>
                </div>

                <div className="grid grid-cols-1 gap-4">
                   <div className="p-5 rounded-3xl bg-white/[0.03] border border-white/5 flex justify-between items-center">
                      <div className="flex flex-col">
                         <span className="text-[8px] font-black text-[#8E8E93] uppercase tracking-widest mb-1">{getText('视觉引擎', 'Visual Engine', '시각 엔진')}</span>
                         <span className="text-sm font-black text-white italic">{imageModel}</span>
                      </div>
                      <Sparkles className="w-5 h-5 text-purple-400" />
                   </div>
                   <div className="p-5 rounded-3xl bg-white/[0.03] border border-white/5 flex justify-between items-center">
                      <div className="flex flex-col">
                         <span className="text-[8px] font-black text-[#8E8E93] uppercase tracking-widest mb-1">{getText('动态矩阵', 'Motion Matrix', '모션 매트릭스')}</span>
                         <span className="text-sm font-black text-white italic">{videoModel}</span>
                      </div>
                      <ArrowRight className="w-5 h-5 text-[var(--color-accent)]" />
                   </div>
                </div>

                <div className="flex flex-col gap-4 py-4">
                   <div className="flex justify-between text-[10px] font-black tracking-widest border-b border-white/5 pb-2">
                      <span className="text-[#8E8E93]">{getText('角色资产', 'CHARACTER ASSETS', '캐릭터 에셋')}</span>
                      <span className="text-white">{characterUploads.length} {getText('组', 'UNITS', '개')}</span>
                   </div>
                   <div className="flex justify-between text-[10px] font-black tracking-widest border-b border-white/5 pb-2">
                      <span className="text-[#8E8E93]">{getText('环境数据', 'ENVIRONMENT DATA', '환경 데이터')}</span>
                      <span className="text-white">{sceneUploads.length} {getText('项', 'NODES', '개')}</span>
                   </div>
                   <div className="flex justify-between text-[10px] font-black tracking-widest border-b border-white/5 pb-2">
                      <span className="text-[#8E8E93]">{getText('生成方式', 'REF LOGIC', '참조 로직')}</span>
                      <span className="text-white">{referenceVideo ? getText('视频原图推演', 'ACTIVE PROXY', '활성 프록시') : getText('文本直出', 'DIRECT GENERATION', '전체 생성')}</span>
                   </div>
                </div>
             </div>

             <div className="bento-card p-1 bg-[var(--color-accent)] shadow-2xl shadow-[var(--color-accent)]/20">
                <button onClick={handleRegenerate} className="w-full py-8 text-black bg-white rounded-3xl font-black tracking-[0.2em] uppercase text-sm hover:bg-black hover:text-white transition-all flex items-center justify-center gap-4 group">
                   <Repeat className="w-5 h-5 group-hover:rotate-180 transition-transform duration-700" />
                   {getText('重新推演', 'Re-Matrix Selection', '다시 추론하기')}
                </button>
             </div>

             <div className="bento-card p-6 bg-white/5 text-center flex flex-col items-center gap-2 group cursor-pointer hover:bg-white/10 transition-colors" onClick={resetProject}>
                <span className="text-[8px] font-black text-[#4A4C52] tracking-[0.4em] uppercase">{getText('准备进行下个项目？', 'Ready for Next?', '준비되셨나요?')}</span>
                <span className="text-xs font-bold text-[#8E8E93] group-hover:text-white transition-colors">{getText('开启新工作台', 'Start New Alchemic Workspace', '새 프로젝트 시작하기')}</span>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};
