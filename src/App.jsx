import React, { useState } from 'react';

function App() {
  const messages = [
    <>오늘도 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">힘내세요!</span><br/>화이팅!</>,
    <>오늘도 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">해냈어요!</span></>,
    <>조금씩 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">나아지고</span> 있어요</>,
    <>이대로 계속 가봅시다.<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Keep going!</span></>
  ];

  const [index, setIndex] = useState(0);

  const nextMessage = () => {
    setIndex((prevIndex) => (prevIndex + 1) % messages.length);
  };

  const buttonStyles = [
    "bg-yellow-400 hover:bg-yellow-500 text-slate-900 shadow-yellow-100",
    "bg-orange-500 hover:bg-orange-600 text-white shadow-orange-100",
    "bg-green-500 hover:bg-green-600 text-white shadow-green-100",
    "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-100"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-200 flex items-center justify-center p-6">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-gray-200 to-gray-300 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        
        <div className="relative bg-white/80 backdrop-blur-sm border border-white/20 px-12 py-16 rounded-3xl shadow-2xl flex flex-col items-center max-w-2xl mx-auto min-h-[450px] justify-center text-center">
          <div className="w-12 h-1 bg-blue-600 rounded-full mb-8"></div>
          
          <h1 style={{ fontSize: '40px' }} className="font-extrabold text-slate-900 tracking-tight leading-tight h-[150px] flex items-center justify-center">
            {messages[index]}
          </h1>
          
          <p className="mt-6 text-slate-500 font-medium text-lg mb-10">
            당신의 첫번째 아이디어를 응원합니다.
          </p>

          <button 
            onClick={nextMessage}
            className={`${buttonStyles[index]} font-bold py-4 px-10 rounded-2xl shadow-lg transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2`}
          >
            다음 문장 보기
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
