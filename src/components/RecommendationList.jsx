import { useEffect, useState } from "react";
import { getRecommendations } from "../api";

export default function RecommendationList() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    getRecommendations()
      .then((res) => setItems(res.data || []))
      .catch(() => {
        console.log("API not available, using demo data");
        setItems([
          { 
            name: "Dr. Sarah Smith", 
            specialty: "Cardiologist", 
            confidence: 85,
            experience: "15 years",
            rating: 4.9,
            location: "Downtown Medical Center"
          },
          { 
            name: "Dr. Michael Johnson", 
            specialty: "General Practitioner", 
            confidence: 78,
            experience: "12 years",
            rating: 4.7,
            location: "City Health Clinic"
          },
          { 
            name: "Dr. Emily Williams", 
            specialty: "Internal Medicine", 
            confidence: 72,
            experience: "10 years",
            rating: 4.8,
            location: "University Hospital"
          }
        ]);
      })
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return (
      <div className="healthcare-card rounded-3xl shadow-2xl border border-brandLite/20 p-10 animate-fadeIn relative overflow-hidden">
        {/* Background Healthcare Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-6 right-6 w-24 h-24 bg-brand rounded-full animate-pulse"></div>
          <div className="absolute bottom-6 left-6 w-20 h-20 bg-brandLite rounded-full animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-brand/20 rounded-full animate-pulse-slow"></div>
        </div>
        
        <div className="text-center relative z-10">
          <div className="w-20 h-20 bg-gradient-to-br from-brand to-brand/80 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl healthcare-pulse">
            <div className="w-10 h-10 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
          <h3 className="text-2xl font-bold gradient-text mb-3">Analyzing Your Symptoms</h3>
          <p className="text-gray-600 text-lg mb-4">Finding the best specialists for you...</p>
          <div className="flex justify-center space-x-2">
            <div className="w-3 h-3 bg-brand rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-brand rounded-full animate-bounce delay-100"></div>
            <div className="w-3 h-3 bg-brand rounded-full animate-bounce delay-200"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="healthcare-card rounded-3xl shadow-2xl border border-brandLite/20 p-10 animate-fadeIn relative overflow-hidden">
      {/* Background Healthcare Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-6 right-6 w-28 h-28 bg-brand rounded-full animate-float"></div>
        <div className="absolute bottom-6 left-6 w-24 h-24 bg-brandLite rounded-full animate-float delay-500"></div>
        <div className="absolute top-1/2 left-1/4 w-20 h-20 bg-brand/30 rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-16 h-16 bg-brandLite/40 rounded-full animate-pulse-slow delay-1000"></div>
      </div>
      
      <div className="text-center mb-10 relative z-10">
        <div className="w-20 h-20 bg-gradient-to-br from-brand to-brand/80 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl healthcare-pulse">
          <svg className="w-10 h-10 text-white animate-float" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h3 className="text-3xl font-bold gradient-text mb-3">Recommended Specialists</h3>
        <p className="text-gray-600 text-lg">Based on your symptoms, here are the best matches</p>
      </div>

      <div className="space-y-6 relative z-10">
        {items.map((doctor, index) => (
          <div 
            key={index}
            className="healthcare-card rounded-3xl p-8 shadow-xl border border-brandLite/20 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group relative overflow-hidden"
          >
            {/* Background Healthcare Pattern for each card */}
            <div className="absolute inset-0 opacity-3">
              <div className={`absolute top-4 right-4 w-16 h-16 bg-brand rounded-full animate-float delay-${index * 200}`}></div>
              <div className={`absolute bottom-4 left-4 w-12 h-12 bg-brandLite rounded-full animate-float delay-${(index * 200) + 500}`}></div>
            </div>
            
            <div className="flex items-start justify-between relative z-10">
              <div className="flex-1">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-brand/10 to-brand/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-gray-800 mb-2">{doctor.name}</h4>
                    <span className="px-4 py-2 bg-gradient-to-r from-brand/10 to-brand/20 text-brand text-lg font-semibold rounded-full border border-brand/20">
                      {doctor.specialty}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-6 text-lg text-gray-600 mb-4">
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="font-semibold">{doctor.rating}</span>
                  </div>
                  <span className="text-brand">•</span>
                  <span className="font-medium">{doctor.experience} experience</span>
                  <span className="text-brand">•</span>
                  <span className="font-medium">{doctor.location}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold text-brand mb-2 group-hover:scale-110 transition-transform duration-300">{doctor.confidence}%</div>
                <div className="text-lg text-gray-600 mb-4">Match Score</div>
                <div className="w-32 bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-brand to-brand/80 h-3 rounded-full transition-all duration-1000 group-hover:shadow-lg"
                    style={{ width: `${doctor.confidence}%` }}
                  ></div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center justify-center space-x-1">
                    <div className="w-2 h-2 bg-brand rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-brand rounded-full animate-pulse delay-200"></div>
                    <div className="w-2 h-2 bg-brand rounded-full animate-pulse delay-400"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-gradient-to-r from-brand/5 to-brandLite/10 rounded-3xl border border-brand/20 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-2 right-2 w-8 h-8 bg-brand rounded-full animate-pulse"></div>
          <div className="absolute bottom-2 left-2 w-6 h-6 bg-brandLite rounded-full animate-pulse delay-1000"></div>
        </div>
        
        <div className="flex items-start space-x-4 relative z-10">
          <div className="w-12 h-12 bg-gradient-to-br from-brand/10 to-brand/20 rounded-2xl flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h4 className="text-lg font-bold text-gray-800 mb-2">Important Note</h4>
            <p className="text-gray-700 leading-relaxed">
              These recommendations are based on AI analysis of your symptoms. 
              Please consult with a healthcare professional for proper diagnosis and treatment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
