import React, { useState } from 'react';
import { generateBabyNames } from './services/geminiService';
import { FormData, ApiResponse } from './types';
import InputForm from './components/InputForm';
import NameCard from './components/NameCard';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (data: FormData) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await generateBabyNames(data);
      setResult(response);
    } catch (err) {
      setError("เกิดข้อผิดพลาดในการเชื่อมต่อกับ AI กรุณาลองใหม่อีกครั้ง");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-pink-50 text-slate-800 font-sans pb-20">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-lg">
              N
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-600">
              Namtang
            </h1>
          </div>
          <div className="text-sm font-medium text-slate-500">
            ตั้งชื่อลูกมงคลด้วย AI
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        
        {/* Hero Section */}
        <section className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            ตั้งชื่อเล่นลูก <span className="text-primary-500">เท่ๆ</span> <br/>
            แต่ยัง <span className="text-secondary-500">มงคล</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            ผสานชื่อคุณพ่อและคุณแม่ วิเคราะห์ร่วมกับวันเกิดลูกน้อย <br className="hidden md:inline" />
            เพื่อได้ชื่อที่ไพเราะ ทันสมัย และเป็นสิริมงคลที่สุด
          </p>
        </section>

        {/* Input Form */}
        <section className="max-w-3xl mx-auto">
          <InputForm onSubmit={handleFormSubmit} isLoading={isLoading} />
        </section>

        {/* Error Message */}
        {error && (
          <div className="max-w-3xl mx-auto p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-center animate-fade-in">
            {error}
          </div>
        )}

        {/* Results Section */}
        {result && (
          <section className="space-y-8 animate-fade-in-up">
            <div className="flex flex-col items-center justify-center space-y-4">
               <div className="h-1 w-20 bg-gradient-to-r from-primary-300 to-secondary-300 rounded-full"></div>
               <h3 className="text-2xl font-bold text-slate-800">ผลการวิเคราะห์</h3>
            </div>
            
            {/* Summary Card */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 md:p-8 text-white shadow-xl max-w-4xl mx-auto">
              <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path fillRule="evenodd" d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.576 2.576l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.576 2.576l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.576-2.576l-2.846-.813a.75.75 0 010-1.442l2.846-.813a3.75 3.75 0 002.576-2.576l.813-2.846A.75.75 0 019 4.5zM9 15a.75.75 0 01.75.75v1.5h1.5a.75.75 0 010 1.5h-1.5v1.5a.75.75 0 01-1.5 0v-1.5h-1.5a.75.75 0 010-1.5h1.5v-1.5A.75.75 0 019 15z" clipRule="evenodd" />
                </svg>
                บทสรุปดวงดาว
              </h4>
              <p className="text-indigo-100 leading-relaxed">
                {result.summary}
              </p>
            </div>

            {/* Names Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {result.names.map((name, index) => (
                <NameCard key={index} nameData={name} index={index} />
              ))}
            </div>
            
            <div className="text-center mt-12">
               <button 
                  onClick={() => {
                    const element = document.getElementById('root');
                    element?.scrollIntoView({ behavior: 'smooth' });
                    setResult(null);
                  }}
                  className="px-6 py-2 rounded-full border border-slate-300 text-slate-500 hover:bg-slate-50 transition-colors"
                >
                  ค้นหาใหม่อีกครั้ง
                </button>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 mt-20 py-8 text-center text-slate-400 text-sm">
        <p>© 2024 Namtang. Powered by Gemini AI.</p>
      </footer>
    </div>
  );
};

export default App;