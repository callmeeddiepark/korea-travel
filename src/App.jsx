import React, { useState, useEffect } from 'react';
import { Play, ChevronRight, MapPin, Camera, Coffee, Heart, Music, Utensils } from 'lucide-react';

const App = () => {
  const [step, setStep] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [persona, setPersona] = useState({
    ageGender: '',
    purpose: '',
    activity: ''
  });

  const handleStart = () => setStep(1);

  const handleSelect = (category, value) => {
    setPersona(prev => ({ ...prev, [category]: value }));
    if (step < 3) {
      setStep(step + 1);
    } else {
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
        setStep(4);
      }, 2500);
    }
  };

  const getRecommendation = () => {
    const { purpose, activity } = persona;
    if (purpose === 'K-Culture' || activity === 'K-Pop/Drama') {
      return "서울 성수동의 트렌디한 팝업 스토어와 홍대의 활기찬 밤거리, 그리고 K-Pop 댄스 클래스 체험을 추천합니다. 당신의 심장을 뛰게 할 다이내믹한 한국을 만나보세요.";
    } else if (purpose === 'Food' || activity === 'Local Food') {
      return "전주 한옥마을에서의 전통 한정식 체험과 서울 광장시장의 생동감 넘치는 길거리 음식 투어를 제안합니다. 미각을 깨우는 잊지 못할 한국의 맛을 경험하세요.";
    } else if (purpose === 'Healing' || activity === 'Temple Stay') {
      return "제주도의 에메랄드빛 바다를 품은 럭셔리 리조트에서의 휴식, 혹은 깊은 산속 사찰에서의 평화로운 템플스테이를 추천합니다. 진정한 쉼을 위한 완벽한 여정입니다.";
    } else {
      return "경복궁에서의 우아한 한복 스냅 촬영과 북촌 한옥마을 골목길 산책을 제안합니다. 과거와 현재가 아름답게 공존하는 한국의 독특한 매력에 빠져보세요.";
    }
  };

  const seasons = [
    { name: 'Spring', title: '설레는 봄, 벚꽃의 향연', color: 'bg-pink-100', text: 'text-pink-600', icon: '🌸' },
    { name: 'Summer', title: '푸른 여름, 뜨거운 페스티벌', color: 'bg-blue-100', text: 'text-blue-600', icon: '🌊' },
    { name: 'Autumn', title: '낭만적인 가을, 붉은 단풍', color: 'bg-orange-100', text: 'text-orange-600', icon: '🍁' },
    { name: 'Winter', title: '눈부신 겨울, 순백의 설원', color: 'bg-slate-100', text: 'text-slate-600', icon: '❄️' }
  ];

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-800 font-sans flex flex-col items-center justify-center p-4">
      {/* Step 0: Landing */}
      {step === 0 && (
        <div className="max-w-2xl w-full text-center space-y-8 animate-fade-in-up">
          <div className="mb-8">
            <svg viewBox="0 0 100 100" className="w-20 h-20 mx-auto mb-6 drop-shadow-md">
              <circle cx="50" cy="50" r="48" fill="#0047A0" />
              <path d="M 2 50 A 48 48 0 0 1 98 50 A 24 24 0 0 0 50 50 A 24 24 0 0 1 2 50 Z" fill="#CD2E3A" />
            </svg>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 mb-4">
              Discover <span className="text-blue-600">Your</span> Korea
            </h1>
            <p className="text-lg text-neutral-600 max-w-lg mx-auto">
              한국이 품고 있는 3,000만 가지의 매력.<br />
              당신에게 완벽하게 어울리는 단 하나의 여행을 찾아드립니다.
            </p>
          </div>
          <button
            onClick={handleStart}
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white bg-blue-600 rounded-full overflow-hidden transition-all hover:bg-blue-700 hover:scale-105 shadow-lg"
          >
            나만의 여행 찾기 시작
            <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      )}

      {/* Step 1: Age & Gender */}
      {step === 1 && (
        <div className="max-w-2xl w-full animate-fade-in">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">당신에 대해 알려주세요</h2>
          <div className="grid grid-cols-2 gap-4">
            {['20대 남성', '20대 여성', '30대 남성', '30대 여성', '40대 이상 남성', '40대 이상 여성'].map((opt) => (
              <button
                key={opt}
                onClick={() => handleSelect('ageGender', opt)}
                className="p-6 bg-white rounded-2xl shadow-sm border border-neutral-200 hover:border-blue-500 hover:shadow-md transition-all text-lg font-medium"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Purpose */}
      {step === 2 && (
        <div className="max-w-2xl w-full animate-fade-in">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">이번 여행의 가장 큰 목적은 무엇인가요?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button onClick={() => handleSelect('purpose', 'Healing')} className="flex flex-col items-center p-8 bg-white rounded-2xl shadow-sm border border-neutral-200 hover:border-blue-500 hover:shadow-md transition-all">
              <Heart className="w-10 h-10 mb-4 text-rose-500" />
              <span className="text-lg font-medium">휴식과 힐링</span>
            </button>
            <button onClick={() => handleSelect('purpose', 'K-Culture')} className="flex flex-col items-center p-8 bg-white rounded-2xl shadow-sm border border-neutral-200 hover:border-blue-500 hover:shadow-md transition-all">
              <Music className="w-10 h-10 mb-4 text-purple-500" />
              <span className="text-lg font-medium">K-컬처 경험</span>
            </button>
            <button onClick={() => handleSelect('purpose', 'Food')} className="flex flex-col items-center p-8 bg-white rounded-2xl shadow-sm border border-neutral-200 hover:border-blue-500 hover:shadow-md transition-all">
              <Utensils className="w-10 h-10 mb-4 text-orange-500" />
              <span className="text-lg font-medium">미식 탐험</span>
            </button>
            <button onClick={() => handleSelect('purpose', 'Culture')} className="flex flex-col items-center p-8 bg-white rounded-2xl shadow-sm border border-neutral-200 hover:border-blue-500 hover:shadow-md transition-all">
              <MapPin className="w-10 h-10 mb-4 text-emerald-500" />
              <span className="text-lg font-medium">자연과 역사 탐방</span>
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Activity */}
      {step === 3 && (
        <div className="max-w-2xl w-full animate-fade-in">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">한국에서 가장 해보고 싶은 활동은?</h2>
          <div className="space-y-4">
            {[
              { id: 'Hanbok', text: '전통 한복을 입고 고궁 거닐기', icon: <Camera className="w-6 h-6 mr-4 text-neutral-500" /> },
              { id: 'Local Food', text: '현지인들이 찾는 숨은 골목 맛집 투어', icon: <Utensils className="w-6 h-6 mr-4 text-neutral-500" /> },
              { id: 'Cafe', text: '트렌디한 핫플레이스 카페와 쇼핑', icon: <Coffee className="w-6 h-6 mr-4 text-neutral-500" /> },
              { id: 'Temple Stay', text: '고즈넉한 사찰에서의 템플스테이', icon: <Heart className="w-6 h-6 mr-4 text-neutral-500" /> }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => handleSelect('activity', item.id)}
                className="w-full flex items-center p-6 bg-white rounded-2xl shadow-sm border border-neutral-200 hover:border-blue-500 hover:shadow-md transition-all text-left"
              >
                {item.icon}
                <span className="text-lg font-medium">{item.text}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Loading */}
      {isAnalyzing && (
        <div className="flex flex-col items-center justify-center animate-pulse">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-6"></div>
          <h2 className="text-xl font-bold text-neutral-700">당신만의 한국 여행을 디자인하는 중...</h2>
          <p className="text-neutral-500 mt-2">수백만 개의 데이터 분석 중</p>
        </div>
      )}

      {/* Step 4: Result & Videos */}
      {step === 4 && (
        <div className="max-w-4xl w-full animate-fade-in py-10">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl mb-12 border border-neutral-100 text-center">
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 font-semibold rounded-full mb-6">
              {persona.ageGender}을 위한 맞춤 제안
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-900 mb-6 leading-tight">
              당신을 기다리는<br />특별한 한국의 순간
            </h2>
            <p className="text-lg md:text-xl text-neutral-600 leading-relaxed max-w-2xl mx-auto">
              {getRecommendation()}
            </p>
          </div>

          <div className="mb-12">
            <h3 className="text-2xl font-bold text-center mb-2">한국의 다채로운 사계절</h3>
            <p className="text-center text-neutral-500 mb-8">영상을 클릭하여 각 계절의 아름다움을 미리 만나보세요</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {seasons.map((season) => (
                <div key={season.name} className="relative group cursor-pointer overflow-hidden rounded-2xl aspect-video bg-neutral-800">
                  <div className={`absolute inset-0 ${season.color} opacity-40 group-hover:opacity-30 transition-opacity`}></div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center z-10 transition-transform group-hover:scale-105">
                    <span className="text-5xl mb-3 drop-shadow-md">{season.icon}</span>
                    <Play className="w-12 h-12 text-white opacity-80 group-hover:opacity-100 mb-2 drop-shadow-lg" fill="currentColor" />
                    <h4 className="text-white font-bold text-xl drop-shadow-md">{season.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <button className="px-10 py-5 bg-neutral-900 text-white text-lg font-bold rounded-full hover:bg-neutral-800 transition-colors shadow-lg">
              지금 바로 비행기표 알아보기
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
