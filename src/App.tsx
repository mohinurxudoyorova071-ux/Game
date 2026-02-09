import React, { useState } from "react";
import Header from "./components/Header";
import Disclaimer from "./components/Disclaimer";
import ImageUploader from "./components/ImageUploader";
import ResultDisplay from "./components/ResultDisplay";
import { AppState, AnalysisResult } from "./types";
import { analyzeSkinImage } from "./services/geminiService";

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    image: null,
    analyzing: false,
    result: null,
    error: null,
  });

  const handleImageSelect = (image: string) => {
    setState((prev) => ({ ...prev, image, result: null, error: null }));
  };

  const handleAnalyze = async () => {
    if (!state.image) return;

    setState((prev) => ({ ...prev, analyzing: true, error: null }));
    try {
      const result = await analyzeSkinImage(state.image);
      setState((prev) => ({ ...prev, analyzing: false, result }));
    } catch (err) {
      console.error(err);
      setState((prev) => ({
        ...prev,
        analyzing: false,
        error:
          err instanceof Error ? err.message : "Noma'lum xatolik yuz berdi",
      }));
    }
  };

  const reset = () => {
    setState({
      image: null,
      analyzing: false,
      result: null,
      error: null,
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow max-w-4xl mx-auto px-4 py-8 w-full">
        <Disclaimer />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Rasm yuklash
              </h3>
              <ImageUploader
                image={state.image}
                onImageSelect={handleImageSelect}
                disabled={state.analyzing}
              />

              <button
                onClick={handleAnalyze}
                disabled={!state.image || state.analyzing}
                className={`w-full mt-6 py-4 rounded-xl font-bold text-white transition-all transform active:scale-95 flex items-center justify-center gap-2 ${
                  !state.image || state.analyzing
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-blue-200"
                }`}
              >
                {state.analyzing ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Tahlil qilinmoqda...
                  </>
                ) : (
                  <>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                      />
                    </svg>
                    Tahlilni boshlash
                  </>
                )}
              </button>

              {state.error && (
                <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {state.error}
                </div>
              )}
            </div>

            <div className="hidden md:block">
              <h4 className="font-bold text-gray-700 mb-3 text-sm">
                Qanday ishlaydi?
              </h4>
              <ul className="space-y-3 text-sm text-gray-500">
                <li className="flex gap-2">
                  <span className="text-blue-500 font-bold">1.</span>
                  Teringizdagi o'zgarish yoki muammoli joyning tiniq rasmini
                  oling.
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-500 font-bold">2.</span>
                  Rasmni tizimga yuklang va "Tahlilni boshlash" tugmasini
                  bosing.
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-500 font-bold">3.</span>
                  AI tasvirni millionlab dermatologik ma'lumotlar bilan
                  solishtirib, natija beradi.
                </li>
              </ul>
            </div>
          </div>

          <div>
            {state.result ? (
              <ResultDisplay result={state.result} />
            ) : (
              <div className="h-full min-h-[400px] border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-center p-8 bg-gray-50/50">
                <div className="bg-gray-100 p-4 rounded-full mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-12 text-gray-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
                <h4 className="text-gray-400 font-medium">
                  Natijalar shu yerda ko'rinadi
                </h4>
                <p className="text-gray-400 text-xs mt-2 max-w-[250px]">
                  Rasm yuklab tahlilni boshlaganingizdan so'ng, AI xulosasi
                  ushbu panalda paydo bo'ladi.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-100 py-6 text-center text-gray-400 text-xs">
        <p>© 2024 DermoAI - Inson salomatligi uchun aqlli texnologiyalar</p>
        <p className="mt-1 italic">
          Sog'ligingiz - sizning boyligingiz. Doimo shifokor bilan
          maslahatlashing.
        </p>
      </footer>
    </div>
  );
};

export default App;
