import React, { useState } from 'react';
import './App.css';
import HeroBanner from './components/HeroBanner';
import SearchBar from './components/SearchBar';
import CategoryTabs from './components/CategoryTabs';
import AppCard from './components/AppCard';
import QuickViewModal from './components/QuickViewModal';

// Mock Data
const MOCK_APPS = [
  {
    id: 1,
    title: '일본어 홍보물 번역기',
    description: '일본어 텍스트를 자연스러운 한국어 홍보 문구로 번역해주는 도구입니다.',
    category: 'language',
    categoryLabel: '어학 및 번역',
    icon: '🇯🇵',
    iconBg: '#FFE4E1',
    features: ['자연스러운 의역 제공', '상황별 톤앤매너 설정', '자주 쓰는 표현 저장']
  },
  {
    id: 2,
    title: '컬러링부 학생 참여도 기록기',
    description: '동아리 학생들의 활동 참여도와 평가를 시각적으로 기록하고 관리합니다.',
    category: 'club',
    categoryLabel: '동아리 활동 관리',
    icon: '🎨',
    iconBg: '#E0FFFF',
    features: ['학생별 진행도 차트', '원클릭 출석 체크', '구글 스프레드시트 연동 내보내기']
  },
  {
    id: 3,
    title: '브레인스토밍 메모 구조화',
    description: '어지러운 아이디어 메모를 논리적인 구조로 자동 정리해줍니다.',
    category: 'productivity',
    categoryLabel: '생산성 및 데이터',
    icon: '🧠',
    iconBg: '#FFFACD',
    features: ['마인드맵 뷰 지원', '키워드 자동 추출', '텍스트 및 CSV 내보내기']
  },
  {
    id: 4,
    title: '상황별 자연스러운 표현 찾기',
    description: '다양한 외국어(영어, 중국어 등) 상황별 필수 표현을 빠르게 검색합니다.',
    category: 'language',
    categoryLabel: '어학 및 번역',
    icon: '💬',
    iconBg: '#F0FFF0',
    features: ['원어민 발음 듣기', '상황별 롤플레이 시나리오', '개인 단어장 추가']
  },
  {
    id: 5,
    title: '단어 암기 플래시카드',
    description: '외국어 단어를 쉽게 외울 수 있도록 도와주는 인터랙티브 플래시카드 앱입니다.',
    category: 'language',
    categoryLabel: '어학 및 번역',
    icon: '📇',
    iconBg: '#FFE4E1',
    features: ['오답 노트 자동 생성', '에빙하우스 망각 곡선 적용', '나만의 단어장 만들기']
  },
  {
    id: 6,
    title: '동아리 회비 관리부',
    description: '투명하고 간편하게 동아리 회비 입출금 내역을 관리하고 공유합니다.',
    category: 'club',
    categoryLabel: '동아리 활동 관리',
    icon: '💰',
    iconBg: '#E0FFFF',
    features: ['영수증 사진 첨부', '월별 통계 리포트', '회비 납부 현황 한눈에 보기']
  },
  {
    id: 7,
    title: '주간 스터디 플래너',
    description: '이번 주 학습 목표를 세우고 일별 진도를 체크하는 귀여운 스터디 플래너입니다.',
    category: 'productivity',
    categoryLabel: '생산성 및 데이터',
    icon: '📅',
    iconBg: '#FFFACD',
    features: ['스티커 꾸미기', '목표 달성률 위젯', '친구들과 진행 상황 공유']
  },
  {
    id: 8,
    title: '교환학생 회화 연습봇',
    description: '실제 교환학생이 겪을 수 있는 상황들을 AI 챗봇과 대화하며 연습해봅니다.',
    category: 'language',
    categoryLabel: '어학 및 번역',
    icon: '🤖',
    iconBg: '#F0FFF0',
    features: ['음성 인식(STT)', '문법 교정 피드백', '상황별 롤플레이']
  },
  {
    id: 9,
    title: '조별 과제 역할 분담기',
    description: '모두가 만족할 수 있는 조별 과제 역할 분담을 도와주는 룰렛 및 투표 도구입니다.',
    category: 'productivity',
    categoryLabel: '생산성 및 데이터',
    icon: '🎯',
    iconBg: '#FFF0F5',
    features: ['랜덤 룰렛', '익명 투표', '기여도 자가 평가']
  }
];

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedApp, setSelectedApp] = useState(null);

  const filteredApps = MOCK_APPS.filter(app => {
    const matchesSearch = app.title.includes(searchQuery) || app.description.includes(searchQuery);
    const matchesCategory = selectedCategory === 'all' || app.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app-container">
      <HeroBanner />
      
      <SearchBar 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
      />
      
      <CategoryTabs 
        selectedCategory={selectedCategory} 
        setSelectedCategory={setSelectedCategory} 
      />
      
      <main className="app-gallery">
        {filteredApps.length > 0 ? (
          filteredApps.map(app => (
            <AppCard 
              key={app.id} 
              app={app} 
              onClick={(appData) => setSelectedApp(appData)} 
            />
          ))
        ) : (
          <div className="no-results" style={{ gridColumn: '1 / -1' }}>
            앗! 검색 결과가 없어요. 다른 키워드로 검색해볼까요? 🔍
          </div>
        )}
      </main>

      {/* Quick View Modal */}
      {selectedApp && (
        <QuickViewModal 
          app={selectedApp} 
          onClose={() => setSelectedApp(null)} 
        />
      )}
    </div>
  );
}

export default App;
