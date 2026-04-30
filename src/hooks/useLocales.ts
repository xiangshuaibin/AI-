import { useAppContext } from '../context/AppContext';

export const i18n = {
  zh: {
    // Shared
    cancel: '取消',
    confirm: '确定',
    history: '历史',
    historyTasks: '历史任务',
    
    // Start Page
    startTitle: 'AI爆款炼金炉',
    startSubtitle: '自动化视频生成与分发引擎',
    versionInfo: '版本 V2.0.4',
    recentProjects: '最近项目',
    project1: '抖音带货视频分析',
    project2: '小红书种草短片',
    project3: 'B站影视解说生成',
    newProject: '新建项目',
    startCreating: '开始创作',
    
    // Home Page
    mode1Title: '文案驱动生成',
    mode1Desc: '上传带货/剧情文案，系统自动提取角色与分镜，生成连贯视频',
    mode2Title: '视频改写换角',
    mode2Desc: '上传原视频，通过AI保持动作一致性进行角色/场景替换',
    mode3Title: '商品展示生成',
    mode3Desc: '上传商品图片，自动生成各个角度的动态展示与使用场景视频',
    enterWorkspace: '进入工作台',
    
    // Workspace Shared
    settingsTitle: '全局设置',
    settingTextModel: '文本生成大模型',
    settingImageModel: '图片生成大模型',
    settingVideoModel: '视频生成大模型',
    settingColorMode: '界面亮暗',
    settingColorModeDark: '深色模式',
    settingColorModeLight: '浅色模式',
    settingThemeColor: '主题颜色',
    settingLang: '系统语言',
    
    // Workspace Steps
    step1Title: '剧本原案输入',
    step1InputPlaceholder: '请输入或粘贴需要转化为视频的文字剧本、带货文案或故事大纲...',
    step1Extracting: '提取角色和场景...',
    step1ExtractBtn: '开始智能分析',
    
    step2Title: '数字资产库',
    step2Characters: '核心角色数字资产',
    step2CharactersCount: '共 {count} 组',
    step2Scenes: '场景参考资产',
    step2ScenesCount: '{count} / 2',
    step2RolePlaceholder: '角色身份',
    step2AddScene: '添加场景',
    step2ScenePrefix: '场景 {count}',
    step2GenerateStoryboards: '进入分镜推演',
    step2GeneratingStoryboards: '推演全局分镜...',
    
    step3Title: '全局分镜网格',
    step3GenerateGrid: '生成九宫格推演',
    step3GeneratingGrid: '正在生成九宫格...',
    step3GridResult: '为您生成了 4 组分镜预选方案',
    step3RegenerateGrid: '重新生成九宫格',
    step3VerPrefix: '版本 {count}',
    step3Processing: '正在处理视觉几何...',
    step3GlobalRender: '发起全局渲染',
    
    step4Title: '分布式渲染监视器',
    step4GeneratingVideo: '正在渲染全局视频 / {progress}%',
    step4ViewResult: '查看高分渲染结果',
    
    // Mode 2 specific
    mode2UploadVideo: '上传参考视频',
    mode2UploadRequirement: '需为 MP4/MOV 格式',
    mode2UploadHelp: '点击或拖拽上传视频文件',
    
    // Mode 3 specific
    mode3TargetMarkets: '目标市场',
    mode3SelectAll: '全选',
    mode3DeselectAll: '取消全选',
    mode3AspectRatios: '输出比例',
    mode3FoundryStatus: '处理状态',
    mode3FoundryDesc: '基于 Gemini Pro Vision 的焦点增强裁切技术，自动识别画面黄金分割点进行多尺寸溢出填充。',
    mode3MultiOutput: '启动多格式输出'
  },
  en: {
    // Shared
    cancel: 'Cancel',
    confirm: 'Confirm',
    history: 'History',
    historyTasks: 'Task History',
    
    // Start Page
    startTitle: 'AI Viral Crucible',
    startSubtitle: 'Automated Video Generation & Distribution Engine',
    versionInfo: 'Version V2.0.4',
    recentProjects: 'Recent Projects',
    project1: 'Tiktok Commerce Video',
    project2: 'Instagram Reel Ad',
    project3: 'YouTube Shorts Summary',
    newProject: 'New Project',
    startCreating: 'Start Creating',
    
    // Home Page
    mode1Title: 'Text-to-Video Workflow',
    mode1Desc: 'Upload a script, extract characters and scenes, and generate consecutive video clips.',
    mode2Title: 'Video Restyling',
    mode2Desc: 'Upload source video and restyle character or scenes while maintaining motion consistency.',
    mode3Title: 'Product Showcase Showreel',
    mode3Desc: 'Upload product photos to generate dynamic multi-angle showcases and scenario b-rolls.',
    enterWorkspace: 'Enter Workspace',
    
    // Workspace Shared
    settingsTitle: 'Global Settings',
    settingTextModel: 'Text Generation Model',
    settingImageModel: 'Image Generation Model',
    settingVideoModel: 'Video Generation Model',
    settingColorMode: 'Interface Mode',
    settingColorModeDark: 'Dark Mode',
    settingColorModeLight: 'Light Mode',
    settingThemeColor: 'Theme Color',
    settingLang: 'System Language',
    
    // Workspace Steps
    step1Title: 'Original Script Input',
    step1InputPlaceholder: 'Enter or paste the script, outline, or marketing copy here...',
    step1Extracting: 'Extracting Characters & Scenes...',
    step1ExtractBtn: 'Start Smart Analysis',
    
    step2Title: 'Digital Asset Library',
    step2Characters: 'Core Character Assets',
    step2CharactersCount: '{count} UNITS',
    step2Scenes: 'Scene Reference Assets',
    step2ScenesCount: '{count} / 2',
    step2RolePlaceholder: 'Role',
    step2AddScene: 'Add Scene',
    step2ScenePrefix: 'Scene {count}',
    step2GenerateStoryboards: 'Enter Storyboarding',
    step2GeneratingStoryboards: 'Deducing Storyboards...',
    
    step3Title: 'Global Storyboard Grid',
    step3GenerateGrid: 'Generate Initial Grid',
    step3GeneratingGrid: 'Generating Grid...',
    step3GridResult: 'Generated 4 Storyboard Candidates',
    step3RegenerateGrid: 'Regenerate Grid Candidates',
    step3VerPrefix: 'Ver {count}',
    step3Processing: 'Processing Visual Geometry...',
    step3GlobalRender: 'Initiate Global Render',
    
    step4Title: 'Distributed Render Monitor',
    step4GeneratingVideo: 'Rendering Global Video / {progress}%',
    step4ViewResult: 'View Hi-Res Render Result',
    
    // Mode 2 specific
    mode2UploadVideo: 'Upload Reference Video',
    mode2UploadRequirement: 'MP4/MOV required',
    mode2UploadHelp: 'Click or drag and drop video file here',
    
    // Mode 3 specific
    mode3TargetMarkets: 'Target Markets',
    mode3SelectAll: 'SELECT ALL',
    mode3DeselectAll: 'DESELECT ALL',
    mode3AspectRatios: 'Aspect Ratios',
    mode3FoundryStatus: 'Foundry Status',
    mode3FoundryDesc: 'Based on Gemini Pro Vision focus-enhanced cropping to automatically identify the golden ratio for multi-size outpainting.',
    mode3MultiOutput: 'Start Multi-Output'
  },
  ko: {
    // Shared
    cancel: '취소',
    confirm: '확인',
    history: '기록',
    historyTasks: '작업 기록',
    
    // Start Page
    startTitle: 'AI 바이럴 용광로',
    startSubtitle: '자동화 비디오 생성 및 배포 엔진',
    versionInfo: '버전 V2.0.4',
    recentProjects: '최근 프로젝트',
    project1: '틱톡 커머스 비디오',
    project2: '인스타그램 릴스',
    project3: '유튜브 쇼츠 요약',
    newProject: '새 프로젝트',
    startCreating: '생성 시작하기',
    
    // Home Page
    mode1Title: '텍스트 기반 비디오',
    mode1Desc: '스크립트를 업로드하여 캐릭터와 장면을 추출하고 연속적인 비디오를 생성합니다.',
    mode2Title: '비디오 리스타일링',
    mode2Desc: '원본 비디오를 업로드하여 움직임 일관성을 유지하며 캐릭터나 장면을 수정합니다.',
    mode3Title: '제품 쇼케이스',
    mode3Desc: '제품 사진을 업로드하여 다양한 각도의 동적 쇼케이스 비디오를 생성합니다.',
    enterWorkspace: '워크스페이스 입장',
    
    // Workspace Shared
    settingsTitle: '전역 설정',
    settingTextModel: '텍스트 생성 모델',
    settingImageModel: '이미지 생성 모델',
    settingVideoModel: '비디오 생성 모델',
    settingColorMode: '인터페이스 테마',
    settingColorModeDark: '다크 모드',
    settingColorModeLight: '라이트 모드',
    settingThemeColor: '테마 색상',
    settingLang: '시스템 언어',
    
    // Workspace Steps
    step1Title: '원본 스크립트 입력',
    step1InputPlaceholder: '스크립트, 개요 또는 마케팅 문구를 여기에 입력하세요...',
    step1Extracting: '캐릭터 및 장면 추출 중...',
    step1ExtractBtn: '스마트 분석 시작',
    
    step2Title: '디지털 자산 라이브러리',
    step2Characters: '핵심 캐릭터 자산',
    step2CharactersCount: '{count}개',
    step2Scenes: '장면 참고 자산',
    step2ScenesCount: '{count} / 2',
    step2RolePlaceholder: '역할',
    step2AddScene: '장면 추가',
    step2ScenePrefix: '장면 {count}',
    step2GenerateStoryboards: '스토리보드 생성 진행',
    step2GeneratingStoryboards: '스토리보드 도출 중...',
    
    step3Title: '전역 스토리보드 격자',
    step3GenerateGrid: '초기 격자 생성',
    step3GeneratingGrid: '격자 생성 중...',
    step3GridResult: '4개의 스토리보드 후보를 생성했습니다',
    step3RegenerateGrid: '격자 후보 재생성',
    step3VerPrefix: '버전 {count}',
    step3Processing: '시각적 지오메트리 처리 중...',
    step3GlobalRender: '전체 렌더링 시작',
    
    step4Title: '분산 렌더링 모니터',
    step4GeneratingVideo: '전체 비디오 렌더링 중 / {progress}%',
    step4ViewResult: '고해상도 렌더링 결과 보기',
    
    // Mode 2 specific
    mode2UploadVideo: '레퍼런스 비디오 업로드',
    mode2UploadRequirement: 'MP4/MOV 필수',
    mode2UploadHelp: '클릭하거나 비디오 파일을 여기로 끌어다 놓으세요',
    
    // Mode 3 specific
    mode3TargetMarkets: '타겟 시장',
    mode3SelectAll: '모두 선택',
    mode3DeselectAll: '모두 선택 해제',
    mode3AspectRatios: '출력 비율',
    mode3FoundryStatus: '처리 상태',
    mode3FoundryDesc: 'Gemini Pro Vision 기반 크로핑 기술로 여러 크기에 맞게 화면을 자동으로 채웁니다.',
    mode3MultiOutput: '다중 포맷 출력 시작'
  }
};

export function useTranslation() {
  const { language } = useAppContext();
  
  const t = (key: keyof typeof i18n['zh'], replacements?: Record<string, string | number>) => {
    let text = i18n[language][key] || i18n['zh'][key] || key;
    if (replacements) {
      Object.entries(replacements).forEach(([k, v]) => {
        text = text.replace(`{${k}}`, String(v));
      });
    }
    return text;
  };
  
  return { t, language };
}
