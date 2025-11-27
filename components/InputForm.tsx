import React, { useState } from 'react';
import { FormData, Gender } from '../types';

interface InputFormProps {
  onSubmit: (data: FormData) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [fatherName, setFatherName] = useState('');
  const [motherName, setMotherName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [gender, setGender] = useState<Gender>(Gender.NEUTRAL);
  const [additionalNotes, setAdditionalNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      fatherName,
      motherName,
      birthDate,
      gender,
      additionalNotes
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-slate-100">
      <div className="flex items-center gap-3 mb-6 text-primary-600">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
        </svg>
        <h2 className="text-xl font-semibold">กรอกข้อมูลเพื่อวิเคราะห์</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="fatherName" className="block text-sm font-medium text-slate-700 mb-2">ชื่อเล่นคุณพ่อ</label>
            <input
              type="text"
              id="fatherName"
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white"
              placeholder="เช่น บอย"
              value={fatherName}
              onChange={(e) => setFatherName(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="motherName" className="block text-sm font-medium text-slate-700 mb-2">ชื่อเล่นคุณแม่</label>
            <input
              type="text"
              id="motherName"
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-secondary-500 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white"
              placeholder="เช่น จอย"
              value={motherName}
              onChange={(e) => setMotherName(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="birthDate" className="block text-sm font-medium text-slate-700 mb-2">วันเกิด / กำหนดคลอด</label>
            <input
              type="date"
              id="birthDate"
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="gender" className="block text-sm font-medium text-slate-700 mb-2">เพศ (เพื่อเลือกชื่อที่เหมาะสม)</label>
            <select
              id="gender"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white appearance-none"
              value={gender}
              onChange={(e) => setGender(e.target.value as Gender)}
            >
              {Object.values(Gender).map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div>
           <label htmlFor="notes" className="block text-sm font-medium text-slate-700 mb-2">เพิ่มเติม (เช่น อยากได้ชื่อพยางค์เดียว)</label>
            <input
              type="text"
              id="notes"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white"
              placeholder="ระบุความต้องการพิเศษ (ถ้ามี)"
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
            />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 px-6 rounded-xl font-semibold text-white shadow-lg shadow-primary-500/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0
            ${isLoading ? 'bg-slate-400 cursor-not-allowed shadow-none' : 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700'}
          `}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              กำลังวิเคราะห์ดวงดาว...
            </span>
          ) : 'ค้นหาชื่อมงคล'}
        </button>
      </form>
    </div>
  );
};

export default InputForm;