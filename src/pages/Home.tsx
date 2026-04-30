import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { FileVideo, Repeat, Globe, ChevronRight } from 'lucide-react';
import { VideoStyle } from '../types';
import { useTranslation } from '../hooks/useLocales';

export const Home: React.FC = () => {
  const { setCurrentView, setCurrentMode, setVideoStyle } = useAppContext();
  const [showMode1Options, setShowMode1Options] = useState(false);
  const { t, language } = useTranslation();

  const handleStartMode1 = (style: VideoStyle) => {
    setVideoStyle(style);
    setCurrentMode('mode1');
    setCurrentView('workspace');
  };

  const handleStart = (mode: 'mode2' | 'mode3') => {
    setCurrentMode(mode);
    setCurrentView('workspace');
  };

  const getText = (zhText: string, enText: string, koText: string) => {
      if (language === 'en') return enText;
      if (language === 'ko') return koText;
      return zhText;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative p-6 bg-[var(--color-background)] overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-accent)] opacity-[0.03] blur-[150px] rounded-full pointer-events-none"></div>

      {/* Top Left Logo */}
      <div className="absolute top-8 left-8 flex items-center gap-4 group cursor-pointer" onClick={() => setCurrentView('start')}>
        <div className="w-10 h-10 bg-[var(--color-accent)] rounded-2xl text-white flex items-center justify-center font-black text-xl shadow-lg shadow-[var(--color-accent)]/30 group-hover:scale-105 transition-transform italic">
          炉
        </div>
        <div className="flex flex-col">
           <span className="text-sm font-black text-[var(--color-text-primary)] tracking-[0.2em] uppercase italic">Alchemic Furnace</span>
           <span className="text-[10px] font-bold text-[var(--color-text-secondary)] tracking-wider uppercase">Project Alpha</span>
        </div>
      </div>

      <div className="max-w-[1200px] w-full mt-10 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div 
            onMouseLeave={() => setShowMode1Options(false)}
            className="group relative h-[400px]"
          >
            <div 
              className={`absolute inset-0 bento-card p-10 flex flex-col items-center text-center transition-all duration-500 justify-center cursor-pointer overflow-hidden ${showMode1Options ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}`}
              onClick={() => setShowMode1Options(true)}
            >
              <div className="w-20 h-20 rounded-3xl bg-[rgba(10,132,255,0.1)] flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-[0_0_50px_rgba(10,132,255,0.1)] group-hover:shadow-[0_0_50px_rgba(10,132,255,0.2)]">
                 <FileVideo className="w-10 h-10 text-[var(--color-accent)]" />
              </div>
              <h2 className="text-2xl font-black text-[var(--color-text-primary)] mb-4 tracking-tight uppercase italic">{getText('全链路成片生成', 'Full-Pipeline Production', '전체 파이프라인 제작')}</h2>
              <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed max-w-[250px]">
                {getText('从脚本解析、素材确认、分镜预览到终版视频，一站式生成', 'From script analysis to asset confirmation, storyboard previews to final video.', '스크립트 분석부터 스토리보드 미리보기, 최종 비디오까지 원스톱 제작.')}
              </p>
            </div>

            <div className={`absolute inset-0 bento-card p-8 flex flex-col justify-center gap-4 transition-all duration-500 shadow-2xl shadow-[var(--color-accent)]/20 ${showMode1Options ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'}`}>
               <h3 className="text-sm font-black text-[var(--color-text-primary)] mb-2 text-center uppercase tracking-widest italic">{getText('选择视频风格', 'Select Video Style', '비디오 스타일 선택')}</h3>
               
               <button onClick={() => handleStartMode1('story')} className="w-full p-4 rounded-2xl bg-black/5 border border-[var(--color-border)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-all flex items-center justify-between group/btn">
                  <div className="flex flex-col items-start gap-1 text-left">
                     <span className="text-sm font-bold text-[var(--color-text-primary)] tracking-tight">{getText('多镜头视频', 'Multi-Shot Video', '멀티 카메라 비디오')}</span>
                     <span className="text-[10px] text-[var(--color-text-secondary)] group-hover/btn:text-[var(--color-text-primary)]">{getText('适合剧情、展示、多段分镜等复杂叙事内容', 'Suitable for stories, showcases, and complex multi-shot narratives.' , '스토리, 쇼케이스 및 복잡한 멀티 카메라 서술형 콘텐츠에 적합합니다.')}</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[var(--color-text-secondary)] group-hover/btn:text-[var(--color-accent)] group-hover/btn:translate-x-1 transition-all" />
               </button>

               <button onClick={() => handleStartMode1('combat')} className="w-full p-4 rounded-2xl bg-black/5 border border-[var(--color-border)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-all flex items-center justify-between group/btn">
                  <div className="flex flex-col items-start gap-1 text-left">
                     <span className="text-sm font-bold text-[var(--color-text-primary)] tracking-tight">{getText('战斗视频', 'Combat Video', '전투 비디오')}</span>
                     <span className="text-[10px] text-[var(--color-text-secondary)] group-hover/btn:text-[var(--color-text-primary)]">{getText('适合刷怪、战斗演示、拟实机 UI 与特效表现', 'Ideal for mob farming, combat demos, and mock UI effects.', '사냥, 전투 데모, 의사 UI 및 효과 표현에 적합합니다.')}</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[var(--color-text-secondary)] group-hover/btn:text-[var(--color-accent)] group-hover/btn:translate-x-1 transition-all" />
               </button>
            </div>
          </div>

          <div 
            onClick={() => handleStart('mode2')}
            className="bento-card h-[400px] p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:border-purple-500/50 transition-all group shadow-lg overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-20 h-20 rounded-3xl bg-purple-500/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-[0_0_50px_rgba(168,85,247,0.1)] group-hover:shadow-[0_0_50px_rgba(168,85,247,0.2)]">
                 <Repeat className="w-10 h-10 text-purple-400" />
              </div>
              <h2 className="text-2xl font-black text-[var(--color-text-primary)] mb-4 tracking-tight uppercase italic">{getText('视频资产置换', 'Video Asset Replacement', '비디오 에셋 교체')}</h2>
              <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed max-w-[250px]">
                {getText('对现有视频进行角色资产置换 / 场景资产置换', 'Replace character or scene assets in existing videos.', '기존 비디오의 캐릭터 및 배경 에셋을 교체합니다.')}
              </p>
            </div>
          </div>

          <div 
            onClick={() => handleStart('mode3')}
            className="bento-card h-[400px] p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:border-blue-500/50 transition-all group shadow-lg overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-20 h-20 rounded-3xl bg-blue-500/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-[0_0_50px_rgba(59,130,246,0.1)] group-hover:shadow-[0_0_50px_rgba(59,130,246,0.2)]">
                 <Globe className="w-10 h-10 text-blue-400" />
              </div>
              <h2 className="text-2xl font-black text-[var(--color-text-primary)] mb-4 tracking-tight uppercase italic">{getText('多语言与多尺寸适配', 'Multi-Lang & Multi-Ratio', '다국어 및 다중 비율 어댑터')}</h2>
              <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed max-w-[250px]">
                {getText('对现有视频做语言本地化和投放尺寸适配', 'Localize and format existing videos for different aspect ratios.', '기존 비디오의 다국어 현지화 및 비율 조정.')}
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
