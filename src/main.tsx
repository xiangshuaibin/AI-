import React, { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { AppProvider, useAppContext } from './context/AppContext';
import { Start } from './pages/Start';
import { Home } from './pages/Home';
import { Workspace } from './pages/Workspace';
import { Result } from './pages/Result';
import './index.css';

const Main: React.FC = () => {
  const { currentView, colorMode, themeColor } = useAppContext();

  useEffect(() => {
    // Apply color mode
    const applyColorMode = (mode: string) => {
      if (mode === 'light') {
        document.body.classList.add('light-mode');
      } else if (mode === 'dark') {
        document.body.classList.remove('light-mode');
      } else if (mode === 'system') {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
          document.body.classList.add('light-mode');
        } else {
          document.body.classList.remove('light-mode');
        }
      }
    };

    applyColorMode(colorMode);

    const mediaQueryList = window.matchMedia('(prefers-color-scheme: light)');
    const listener = () => {
      if (colorMode === 'system') {
        applyColorMode('system');
      }
    };
    mediaQueryList.addEventListener('change', listener);
    
    // Apply theme color
    const root = document.documentElement;
    if (themeColor === 'blue') {
      root.style.setProperty('--color-accent', '#0A84FF');
      root.style.setProperty('--color-accent-soft', 'rgba(10, 132, 255, 0.15)');
    } else if (themeColor === 'purple') {
      root.style.setProperty('--color-accent', '#BF5AF2');
      root.style.setProperty('--color-accent-soft', 'rgba(191, 90, 242, 0.15)');
    } else if (themeColor === 'green') {
      root.style.setProperty('--color-accent', '#30D158');
      root.style.setProperty('--color-accent-soft', 'rgba(48, 209, 88, 0.15)');
    } else if (themeColor === 'orange') {
      root.style.setProperty('--color-accent', '#FF9F0A');
      root.style.setProperty('--color-accent-soft', 'rgba(255, 159, 10, 0.15)');
    }

    return () => {
      mediaQueryList.removeEventListener('change', listener);
    };
  }, [colorMode, themeColor]);

  switch (currentView) {
    case 'start':
      return <Start />;
    case 'home':
      return <Home />;
    case 'workspace':
      return <Workspace />;
    case 'result':
      return <Result />;
    default:
      return <Start />;
  }
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProvider>
      <Main />
    </AppProvider>
  </StrictMode>,
);
