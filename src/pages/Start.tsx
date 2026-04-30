import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from '../hooks/useLocales';

const QUOTES = [
  "token 不是风刮来的，先想清楚再点生成。",
  "每一次点击，都是预算与欲望的正面交锋。",
  "灵感可以野，token 不能乱花。",
  "真正昂贵的不是生成，是没想清楚就生成。",
  "模型会遗忘，账单不会。",
  "少一次乱抽，多一次成片。",
  "先确认，再生成，别让 token 替你交学费。",
  "你以为你在点按钮，其实你在燃烧预算。",
  "伟大的片子，往往始于一次克制的点击。",
  "token 很轻，预算很重。",
  "每一个 token 都应该死得其所。",
  "不要用 token 试探命运。",
  "先把分镜想明白，再让模型上战场。",
  "随手生成一时爽，月底复盘火葬场。",
  "AI 可以很快，但预算不会无限。",
  "好创意值得生成，坏想法值得冷静。",
  "点击之前，先问问它配不配花 token。",
  "克制，是最高级的提示词。",
  "不是每个脑洞，都值得烧一次模型。",
  "把 token 留给确定性，把犹豫留给草稿纸。"
];

export const Start: React.FC = () => {
  const { setCurrentView, workspaceStep, finalStoryboards, language, setLanguage } = useAppContext();
  const [quote, setQuote] = useState('');
  const { t } = useTranslation();

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    setQuote(QUOTES[randomIndex]);
  }, []);

  const handleStart = () => {
    if (workspaceStep > 1 || finalStoryboards.length > 0) {
      setCurrentView('workspace');
    } else {
      setCurrentView('home');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] flex flex-col items-center justify-between py-20 px-8 selection:bg-[var(--color-accent)] selection:text-white pb-32 relative">
      {/* Top right language toggle */}
      <div className="absolute top-8 right-8 flex items-center gap-4">
         <span className={`text-xs font-bold cursor-pointer transition-colors ${language === 'zh' ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)]'}`} onClick={() => setLanguage('zh')}>中文</span>
         <div className="w-[1px] h-3 bg-[var(--color-border)]"></div>
         <span className={`text-xs font-bold cursor-pointer transition-colors ${language === 'en' ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)]'}`} onClick={() => setLanguage('en')}>EN</span>
         <div className="w-[1px] h-3 bg-[var(--color-border)]"></div>
         <span className={`text-xs font-bold cursor-pointer transition-colors ${language === 'ko' ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)]'}`} onClick={() => setLanguage('ko')}>한국어</span>
      </div>

      {/* Top Section - Quote */}
      <div className="w-full flex justify-center text-center mt-10">
        <p className="text-[var(--color-text-secondary)] text-sm tracking-widest font-medium opacity-80 max-w-lg leading-relaxed">
          "{quote}"
        </p>
      </div>

      {/* Main Center Section */}
      <div className="flex flex-col items-center justify-center flex-1 w-full mt-10 mb-20 gap-6">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-[var(--color-text-primary)] italic uppercase italic">
          {t('startTitle')}
        </h1>
        <p className="text-[var(--color-text-secondary)] text-lg font-medium tracking-wide">
          {t('startSubtitle')}
        </p>
      </div>

      {/* Bottom Section - Action */}
      <div className="w-full flex justify-center">
        <button 
          onClick={handleStart}
          className="bg-[var(--color-accent)] text-white px-12 py-4 rounded-full font-bold tracking-widest hover:bg-[var(--color-accent)]/90 transition-all shadow-xl hover:shadow-[var(--color-accent)]/30 hover:scale-[1.02]"
        >
          {t('startCreating')}
        </button>
      </div>
    </div>
  );
};
