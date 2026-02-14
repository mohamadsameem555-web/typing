
import React, { useState } from 'react';
import { translateText } from '../services/gemini';

const TranslationTool: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [sourceLang, setSourceLang] = useState('English');
  const [targetLang, setTargetLang] = useState('Tamil');

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    setIsTranslating(true);
    try {
      const result = await translateText(inputText, sourceLang, targetLang);
      setTranslatedText(result || '');
    } catch (error) {
      console.error(error);
      setTranslatedText('Translation failed. Please try again.');
    } finally {
      setIsTranslating(false);
    }
  };

  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(translatedText);
    setTranslatedText('');
  };

  return (
    <section id="translate" className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-2xl">
          <div className="text-center mb-10">
            <span className="inline-block px-4 py-1 rounded-full bg-blue-600/10 text-blue-400 text-sm font-semibold mb-3">AI Powered</span>
            <h2 className="text-3xl font-bold text-white">Instant Translation Preview</h2>
            <p className="text-slate-400 mt-2">Get a quick preview of our professional translation quality.</p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
            <div className="flex-1 w-full">
              <select 
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="English">English</option>
                <option value="Tamil">Tamil</option>
              </select>
            </div>
            
            <button 
              onClick={swapLanguages}
              className="p-2 text-slate-400 hover:text-blue-400 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </button>

            <div className="flex-1 w-full">
              <select 
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="Tamil">Tamil</option>
                <option value="English">English</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Enter text to translate..."
                className="w-full h-48 bg-slate-800 border border-slate-700 text-white p-4 rounded-xl resize-none focus:ring-2 focus:ring-blue-500 outline-none placeholder-slate-500"
              />
              <button
                onClick={handleTranslate}
                disabled={isTranslating || !inputText}
                className="absolute bottom-4 right-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isTranslating ? 'Translating...' : 'Translate'}
              </button>
            </div>
            <div className="w-full h-48 bg-slate-950 border border-slate-800 text-slate-300 p-4 rounded-xl overflow-auto">
              {translatedText ? (
                <p className="whitespace-pre-wrap">{translatedText}</p>
              ) : (
                <span className="text-slate-600 italic">Translation result will appear here...</span>
              )}
            </div>
          </div>
          <p className="text-center text-xs text-slate-500 mt-6">
            Note: This is an AI-generated preview. Final human-polished translations provided by Express Typing are even more accurate.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TranslationTool;
