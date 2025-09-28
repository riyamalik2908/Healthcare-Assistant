import { useState } from "react";
import { submitSymptoms } from "../api";

export default function SymptomForm({ onSubmitted }) {
  const [symptoms, setSymptoms] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!symptoms.trim()) return;
    
    setIsLoading(true);
    try {
      await submitSymptoms({ symptoms });
    } catch (error) {
      console.log("API not available, using demo mode");
    } finally {
      setIsLoading(false);
      onSubmitted?.();
    }
  };

  return (
    <div className="healthcare-card rounded-3xl shadow-2xl border border-brandLite/20 p-10 animate-slideUp relative overflow-hidden">
      {/* Healthcare background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-6 right-6 w-24 h-24 bg-brand rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-6 left-6 w-32 h-32 bg-brandLite rounded-full animate-pulse-slow delay-1000"></div>
        <div className="absolute top-1/3 left-1/4 w-16 h-16 bg-brand/30 rounded-full animate-float"></div>
        <div className="absolute bottom-1/3 right-1/4 w-20 h-20 bg-brandLite/40 rounded-full animate-float delay-500"></div>
      </div>
      
      <div className="text-center mb-8 relative z-10">
        <div className="w-20 h-20 bg-gradient-to-br from-brand to-brand/80 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl healthcare-pulse">
          <svg className="w-10 h-10 text-white animate-float" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 className="text-3xl font-bold gradient-text mb-3">Describe Your Symptoms</h3>
        <p className="text-gray-600 text-lg">Tell us what you're experiencing for personalized recommendations</p>
      </div>

      <form onSubmit={submit} className="space-y-6">
        <div className="relative">
          <textarea
            className="w-full p-6 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all duration-200 bg-gray-50/50 resize-none"
            rows="6"
            placeholder="Please describe your symptoms in detail. Include information about:&#10;• When the symptoms started&#10;• Severity and frequency&#10;• Any triggers or patterns&#10;• Other relevant health information"
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            required
          />
          <div className="absolute bottom-4 right-4 text-sm text-gray-400">
            {symptoms.length}/500
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Your information is secure and confidential</span>
            </div>
          </div>
        </div>

        <button 
          type="submit"
          disabled={!symptoms.trim() || isLoading}
          className="w-full bg-gradient-to-r from-brand to-brand/80 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Analyzing symptoms...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Get AI Recommendations</span>
            </div>
          )}
        </button>
      </form>
    </div>
  );
}
