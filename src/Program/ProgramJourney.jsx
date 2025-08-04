// import React, { useState, useEffect } from "react";
// import {
//   Clock,
//   Users,
//   FileText,
//   Plane,
//   Shield,
//   Heart,
//   MapPin,
//   CheckCircle,
//   ArrowRight,
//   Star,
//   Zap,
//   Target,
//   Play,
//   Pause,
//   ChevronRight,
//   ChevronLeft,
//   Sparkles,
//   Car,
// } from "lucide-react";

// const steps = [
//   {
//     title: "Training Program Registration",
//     subtitle: "Start Your Journey",
//     year: "2024",
//     description:
//       "Begin your professional driving career with comprehensive training programs. Choose between 2-year training for freshers or 6-month accelerated program for experienced candidates. Secure your spot with renowned logistics companies.",
//     icon: Users,
//     duration: "2 years (Freshers) / 6 months (Experienced)",
//     category: "training",
//     color: "from-orange-500 to-green-500",
//     bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
//     details: [
//       "Registration with LSC (Logistics Skill Council)",
//       "Program selection based on experience",
//       "Stipend of ₹25,000/- during training",
//       "Partnership with renowned logistics companies",
//     ],
//     stats: { success: "98%", candidates: "5000+" },
//   },
//   {
//     title: "Specialized Driving & Language Training",
//     subtitle: "Skill Development",
//     year: "2024",
//     description:
//       "Master specialized driving skills including hazardous materials handling, trailer operation, and left-hand driving techniques. Enhance your communication abilities with comprehensive language training in English, German, and Spanish.",
//     icon: FileText,
//     duration: "Throughout Training Period",
//     category: "skills",
//     color: "from-orange-500 to-green-500",
//     bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
//     details: [
//       "Hazardous materials handling training",
//       "Trailer and left-hand driving skills",
//       "IELTS level English proficiency",
//       "German A1/B2 & Spanish language training",
//     ],
//     stats: { success: "96%", candidates: "12000+" },
//   },
//   {
//     title: "Company Interview & Selection",
//     subtitle: "Opportunity Awaits",
//     year: "2024",
//     description:
//       "Participate in direct interviews with leading logistics companies looking for skilled drivers. Our partner companies will assess your skills and select candidates based on their specific requirements and international deployment needs.",
//     icon: Target,
//     duration: "2-4 weeks",
//     category: "placement",
//     color: "from-orange-500 to-green-500",
//     bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
//     details: [
//       "Direct company interviews",
//       "Skills assessment by employers",
//       "International deployment opportunities",
//       "Matching with logistics companies",
//     ],
//     stats: { success: "92%", candidates: "8500+" },
//   },
//   {
//     title: "Security Deposit & Fee Payment",
//     subtitle: "Financial Commitment",
//     year: "2024",
//     description:
//       "Complete the financial formalities including security deposit and program fees. This investment covers your driving license for the deployment country, visa processing, travel expenses, and specialized training using state-of-the-art facilities.",
//     icon: FileText,
//     duration: "1-2 weeks",
//     category: "payment",
//     color: "from-orange-500 to-green-500",
//     bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
//     details: [
//       "Security deposit payment",
//       "Program fee settlement",
//       "Driving license processing for deployment country",
//       "Visa and travel expense coverage",
//     ],
//     stats: { success: "100%", candidates: "7200+" },
//   },
//   {
//     title: "Medical Fitness & Company Training",
//     subtitle: "Health & Readiness",
//     year: "2024",
//     description:
//       "Undergo comprehensive medical fitness tests to ensure you meet international standards. Receive specialized training from your deployment company to understand their specific procedures, safety protocols, and operational requirements.",
//     icon: Heart,
//     duration: "2-3 weeks",
//     category: "medical",
//     color: "from-orange-500 to-green-500",
//     bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
//     details: [
//       "Comprehensive medical fitness test",
//       "International health standards compliance",
//       "Company-specific training programs",
//       "Safety protocol certification",
//     ],
//     stats: { success: "99%", candidates: "6800+" },
//   },
//   {
//     title: "VISA Application Process",
//     subtitle: "Documentation Phase",
//     year: "2024",
//     description:
//       "Navigate the complex visa application process with expert guidance. Complete all necessary documentation for your deployment country, ensuring compliance with international regulations and smooth processing of your work permit.",
//     icon: Shield,
//     duration: "4-8 weeks",
//     category: "visa",
//     color: "from-orange-500 to-green-500",
//     bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
//     details: [
//       "Complete visa application process",
//       "Work permit documentation",
//       "International compliance verification",
//       "Expert visa guidance and support",
//     ],
//     stats: { success: "94%", candidates: "6500+" },
//   },
//   {
//     title: "Final VISA Processing",
//     subtitle: "Almost There",
//     year: "2024",
//     description:
//       "Complete the final stages of visa processing with thorough documentation review and approval. All paperwork is finalized, and you're prepared for international deployment with full legal clearance for work abroad.",
//     icon: CheckCircle,
//     duration: "2-4 weeks",
//     category: "approval",
//     color: "from-orange-500 to-green-500",
//     bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
//     details: [
//       "Final visa documentation review",
//       "Approval confirmation",
//       "Legal clearance for work abroad",
//       "Pre-departure preparation",
//     ],
//     stats: { success: "100%", candidates: "6200+" },
//   },
//   {
//     title: "Travel & Deployment Support",
//     subtitle: "Global Career Begins",
//     year: "2024",
//     description:
//       "Experience seamless travel to your deployment location with comprehensive hand-holding support. From airport assistance to settling in your new country, we ensure smooth transition and provide ongoing support for your international career.",
//     icon: Plane,
//     duration: "Ongoing",
//     category: "deployment",
//     color: "from-orange-500 to-green-500",
//     bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
//     details: [
//       "Travel arrangements to deployment location",
//       "Airport and transit assistance",
//       "Settlement support in new country",
//       "Ongoing career guidance and support",
//     ],
//     stats: { success: "97%", candidates: "5800+" },
//   },
// ];

// export default function FullScreenJourney() {
//   const [activeStep, setActiveStep] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(true);
//   const [isAnimating, setIsAnimating] = useState(false);

//   useEffect(() => {
//     if (!isPlaying) return;

//     const interval = setInterval(() => {
//       setIsAnimating(true);
//       setTimeout(() => {
//         setActiveStep((prev) => (prev + 1) % steps.length);
//         setIsAnimating(false);
//       }, 300);
//     }, 8000);

//     return () => clearInterval(interval);
//   }, [isPlaying]);

//   const goToStep = (index) => {
//     if (index === activeStep) return;
//     setIsAnimating(true);
//     setTimeout(() => {
//       setActiveStep(index);
//       setIsAnimating(false);
//     }, 300);
//   };

//   const nextStep = () => {
//     setIsAnimating(true);
//     setTimeout(() => {
//       setActiveStep((prev) => (prev + 1) % steps.length);
//       setIsAnimating(false);
//     }, 300);
//   };

//   const prevStep = () => {
//     setIsAnimating(true);
//     setTimeout(() => {
//       setActiveStep((prev) => (prev - 1 + steps.length) % steps.length);
//       setIsAnimating(false);
//     }, 300);
//   };

//   const currentStep = steps[activeStep];
//   const Icon = currentStep.icon;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
//       <style jsx>{`
//         @keyframes fadeInUp {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
        
//         @keyframes slideInRight {
//           from {
//             opacity: 0;
//             transform: translateX(100px);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }
        
//         @keyframes slideOutLeft {
//           from {
//             opacity: 1;
//             transform: translateX(0);
//           }
//           to {
//             opacity: 0;
//             transform: translateX(-100px);
//           }
//         }
        
//         @keyframes scaleIn {
//           from {
//             opacity: 0;
//             transform: scale(0.8);
//           }
//           to {
//             opacity: 1;
//             transform: scale(1);
//           }
//         }
        
//         @keyframes pulse {
//           0%, 100% {
//             transform: scale(1);
//             opacity: 0.2;
//           }
//           50% {
//             transform: scale(1.05);
//             opacity: 0.15;
//           }
//         }
        
//         .animate-fadeInUp {
//           animation: fadeInUp 0.8s ease-out;
//         }
        
//         .animate-slideInRight {
//           animation: slideInRight 0.6s ease-out;
//         }
        
//         .animate-slideOutLeft {
//           animation: slideOutLeft 0.3s ease-in;
//         }
        
//         .animate-scaleIn {
//           animation: scaleIn 0.5s ease-out;
//         }
        
//         .animate-pulse-bg {
//           animation: pulse 4s ease-in-out infinite;
//         }
        
//         .progress-bar {
//           transition: stroke-dashoffset 0.8s ease-out;
//         }
        
//         .step-card {
//           transition: all 0.6s ease-out;
//         }
        
//         .step-card.animating {
//           opacity: 0;
//           transform: translateY(50px);
//         }
//       `}</style>

//       {/* Animated Background */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-orange-200 to-green-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-bg"></div>
//         <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-orange-200 to-green-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-bg" style={{animationDelay: '2s'}}></div>
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-orange-200 to-green-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-bg" style={{animationDelay: '1s'}}></div>
//       </div>

//       {/* Full Screen Road Journey Section */}
//       <div className="relative z-10 min-h-screen bg-gradient-to-br from-orange-900 via-green-900 to-green-900">
//         {/* Header */}
//         <div className="pt-6 md:pt-12 pb-4 md:pb-8 px-4 md:px-8 text-center">
//           <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-green-500 px-3 py-2 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium mb-4 md:mb-6 animate-fadeInUp text-white">
//             <Sparkles className="w-3 h-3 md:w-4 md:h-4" />
//             Success Journey
//           </div>

//           <h1 className="text-3xl md:text-6xl font-bold mb-4 md:mb-6 leading-tight animate-fadeInUp" style={{animationDelay: '0.2s'}}>
//             <span className="block text-white">LOGISTICS CAREER</span>
//             <span className="block bg-gradient-to-r from-orange-400 via-green-400 to-green-400 bg-clip-text text-transparent">
//               JOURNEY
//             </span>
//           </h1>

//           <p className="text-sm md:text-xl text-green-200 leading-relaxed max-w-3xl mx-auto animate-fadeInUp px-4" style={{animationDelay: '0.4s'}}>
//             Your complete roadmap to an international driving and logistics career with comprehensive training and global opportunities
//           </p>

//           {/* Progress Info */}
//           <div className="flex items-center justify-center gap-4 md:gap-8 mt-4 md:mt-8">
//             <div className="text-center">
//               <div className="text-2xl md:text-4xl font-bold text-white">
//                 {Math.round(((activeStep + 1) / steps.length) * 100)}%
//               </div>
//               <div className="text-xs md:text-base text-green-200">Journey Progress</div>
//             </div>
//             <div className="text-center">
//               <div className="text-2xl md:text-4xl font-bold text-white">
//                 Step {activeStep + 1}
//               </div>
//               <div className="text-xs md:text-base text-green-200">Current Phase</div>
//             </div>
//           </div>
//         </div>

//         {/* Full Width Road Journey */}
//         <div className="relative px-2 md:px-8 pb-8 md:pb-16">
//           <div className="relative h-[400px] md:h-[600px] w-full">
//             {/* Road Path SVG - Responsive viewBox */}
//             <svg 
//               width="100%" 
//               height="100%" 
//               viewBox="0 0 1400 600" 
//               className="absolute inset-0"
//               preserveAspectRatio="none"
//             >
//               <defs>
//                 <linearGradient id="roadGradient" x1="0%" y1="0%" x2="100%" y2="0%">
//                   <stop offset="0%" stopColor="#2d2d2d" />
//                   <stop offset="30%" stopColor="#404040" />
//                   <stop offset="70%" stopColor="#404040" />
//                   <stop offset="100%" stopColor="#2d2d2d" />
//                 </linearGradient>
//                 <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
//                   <stop offset="0%" stopColor="#f97316" />
//                   <stop offset="30%" stopColor="#eab308" />
//                   <stop offset="70%" stopColor="#84cc16" />
//                   <stop offset="100%" stopColor="#22c55e" />
//                 </linearGradient>
//               </defs>
              
//               {/* Enhanced winding road with better spacing for steps 7 and 8 */}
//               <path
//                 d="M 50 450 Q 200 350 350 400 Q 500 450 650 300 Q 800 150 950 250 Q 1100 350 1200 180 Q 1300 120 1350 150"
//                 stroke="url(#roadGradient)"
//                 strokeWidth="40"
//                 fill="none"
//                 className="drop-shadow-2xl"
//               />
              
//               {/* Road borders */}
//               <path
//                 d="M 50 450 Q 200 350 350 400 Q 500 450 650 300 Q 800 150 950 250 Q 1100 350 1200 180 Q 1300 120 1350 150"
//                 stroke="#1a1a1a"
//                 strokeWidth="50"
//                 fill="none"
//                 opacity="0.4"
//               />
              
//               {/* Progress road overlay */}
//               <path
//                 d="M 50 450 Q 200 350 350 400 Q 500 450 650 300 Q 800 150 950 250 Q 1100 350 1200 180 Q 1300 120 1350 150"
//                 stroke="url(#progressGradient)"
//                 strokeWidth="35"
//                 fill="none"
//                 strokeDasharray="2000"
//                 strokeDashoffset={2000 - (2000 * ((activeStep + 1) / steps.length))}
//                 className="progress-bar drop-shadow-lg"
//                 style={{filter: 'drop-shadow(0 0 15px rgba(251, 146, 60, 0.8))'}}
//               />
              
//               {/* Road center dashed lines */}
//               <path
//                 d="M 50 450 Q 200 350 350 400 Q 500 450 650 300 Q 800 150 950 250 Q 1100 350 1200 180 Q 1300 120 1350 150"
//                 stroke="white"
//                 strokeWidth="4"
//                 fill="none"
//                 strokeDasharray="25 15"
//                 opacity="0.9"
//               />
//             </svg>
            
//             {/* Step Points positioned around the full-width road with better spacing */}
//             {steps.map((step, index) => {
//               const positions = [
//                 { x: 50, y: 450, labelY: 520, align: 'left' },
//                 { x: 350, y: 400, labelY: 470, align: 'center' },
//                 { x: 650, y: 300, labelY: 240, align: 'center' },
//                 { x: 800, y: 150, labelY: 90, align: 'center' },
//                 { x: 950, y: 250, labelY: 320, align: 'center' },
//                 { x: 1100, y: 350, labelY: 420, align: 'center' },
//                 { x: 1200, y: 180, labelY: 120, align: 'center' }, // Better spacing for step 7
//                 { x: 1350, y: 150, labelY: 90, align: 'right' }      // Better spacing for step 8
//               ];
              
//               const pos = positions[index];
//               const stepTitles = [
//                 "Training\nRegistration",
//                 "Skills &\nLanguage", 
//                 "Company Interview\n& Selection",
//                 "Payment &\nDeposit",
//                 "Medical Fitness\n& Training",
//                 "VISA\nApplication",
//                 "Final VISA\nProcessing",
//                 "Travel &\nDeployment"
//               ];
              
//               return (
//                 <div key={index}>
//                   {/* Step Circle */}
//                   <div
//                     className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
//                     style={{
//                       left: `${(pos.x / 1400) * 100}%`,
//                       top: `${(pos.y / 600) * 100}%`
//                     }}
//                     onClick={() => goToStep(index)}
//                   >
//                     <div
//                       className={`w-10 h-10 md:w-16 md:h-16 rounded-full border-2 md:border-4 transition-all duration-500 relative z-10 ${
//                         index === activeStep
//                           ? "bg-white border-orange-500 shadow-2xl scale-110 md:scale-125 animate-pulse"
//                           : index < activeStep
//                           ? "bg-green-500 border-white shadow-xl"
//                           : "bg-white/90 border-gray-400 hover:border-orange-400 hover:scale-110 shadow-lg"
//                       }`}
//                     >
//                       {index < activeStep && (
//                         <CheckCircle className="w-6 h-6 md:w-10 md:h-10 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
//                       )}
//                       {index === activeStep && (
//                         <div className="w-4 h-4 md:w-8 md:h-8 bg-orange-500 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
//                       )}
//                       {index > activeStep && (
//                         <div className="w-3 h-3 md:w-6 md:h-6 bg-gray-400 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
//                       )}
//                     </div>
                    
//                     {/* Glowing effect for active step */}
//                     {index === activeStep && (
//                       <div className="absolute inset-0 w-10 h-10 md:w-16 md:h-16 bg-orange-400/40 rounded-full blur-xl animate-pulse"></div>
//                     )}
//                   </div>
                  
//                   {/* Step Label positioned around the road */}
//                   <div
//                     className="absolute cursor-pointer z-10"
//                     style={{
//                       left: pos.align === 'left' ? `${(pos.x / 1400) * 100}%` : 
//                             pos.align === 'right' ? `${((pos.x - 120) / 1400) * 100}%` :
//                             `${((pos.x - 60) / 1400) * 100}%`,
//                       top: `${(pos.labelY / 600) * 100}%`,
//                       transform: pos.align === 'center' ? 'translateX(-50%)' : 'none'
//                     }}
//                     onClick={() => goToStep(index)}
//                   >
//                     <div className={`text-center transition-all duration-300 ${
//                       index === activeStep ? 'scale-110' : 'scale-100'
//                     }`}>
//                       <div className={`text-xs md:text-sm leading-tight font-bold whitespace-pre-line px-2 md:px-4 py-2 md:py-3 rounded-xl border backdrop-blur-sm transition-all duration-300 max-w-24 md:max-w-32 ${
//                         index === activeStep 
//                           ? 'text-orange-100 bg-orange-600/95 border-orange-300/80 shadow-2xl' 
//                           : index < activeStep
//                           ? 'text-green-100 bg-green-600/90 border-green-300/70 shadow-xl'
//                           : 'text-gray-200 bg-gray-600/80 border-gray-300/50 shadow-lg'
//                       }`}>
//                         {stepTitles[index]}
//                       </div>
//                       <div className="text-xs md:text-sm text-gray-300 mt-2 md:mt-3 font-bold bg-black/30 rounded-lg px-2 md:px-3 py-1 md:py-2">
//                         Step {index + 1}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
            
//             {/* Enhanced Animated Car */}
//             <div 
//               className="absolute transition-all duration-2000 ease-in-out z-30"
//               style={{
//                 left: (() => {
//                   const positions = [50, 350, 650, 800, 950, 1100, 1200, 1350];
//                   return `${(positions[activeStep] / 1400) * 100}%`;
//                 })(),
//                 top: (() => {
//                   const yPositions = [450, 400, 300, 150, 250, 350, 180, 150];
//                   return `${(yPositions[activeStep] / 600) * 100}%`;
//                 })(),
//                 transform: `translateX(-50%) translateY(-50%) ${isAnimating ? 'scale(1.3)' : 'scale(1)'} ${isAnimating ? 'rotate(5deg)' : 'rotate(0deg)'}`,
//               }}
//             >
//               <div className={`relative ${isAnimating ? 'animate-bounce' : ''}`}>
//                 <div className="relative">
//                   <img 
//                     src="https://cdn-icons-png.flaticon.com/512/744/744465.png"
//                     alt="Car"
//                     className="w-16 h-12 md:w-24 md:h-20 object-contain drop-shadow-2xl transform scale-x-[-1] transition-all duration-300 filter brightness-110"
//                   />
//                   <div className="absolute inset-0 w-16 h-12 md:w-24 md:h-20 bg-orange-400/40 rounded-full blur-xl animate-pulse"></div>
//                 </div>
                
//                 {/* Enhanced Motion lines */}
//                 {isAnimating && (
//                   <div className="absolute top-1/2 -left-8 md:-left-16 transform -translate-y-1/2">
//                     <div className="flex space-x-1 md:space-x-2">
//                       <div className="w-6 h-1 md:w-10 md:h-2 bg-white/90 rounded-full animate-pulse shadow-xl"></div>
//                       <div className="w-4 h-1 md:w-8 md:h-2 bg-white/70 rounded-full animate-pulse shadow-lg" style={{animationDelay: '0.1s'}}></div>
//                       <div className="w-3 h-1 md:w-6 md:h-2 bg-white/50 rounded-full animate-pulse shadow-md" style={{animationDelay: '0.2s'}}></div>
//                     </div>
//                   </div>
//                 )}
                
//                 <div 
//                   className="absolute -bottom-1 md:-bottom-3 left-1/2 transform -translate-x-1/2 w-12 h-3 md:w-20 md:h-6 bg-black/40 rounded-full blur-lg"
//                 ></div>
                
//                 {isAnimating && (
//                   <div className="absolute -top-8 md:-top-12 left-1/2 transform -translate-x-1/2">
//                     <div className="bg-orange-500 text-white text-xs md:text-sm px-2 md:px-4 py-1 md:py-2 rounded-full font-bold animate-bounce shadow-xl">
//                       Moving Forward!
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Controls */}
//           <div className="flex items-center justify-center gap-2 md:gap-4 mt-4 md:mt-8">
//             <button
//               onClick={prevStep}
//               className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 border border-white/20"
//             >
//               <ChevronLeft className="w-4 h-4 md:w-6 md:h-6" />
//             </button>

//             <button
//               onClick={() => setIsPlaying(!isPlaying)}
//               className="flex items-center gap-2 md:gap-3 bg-white/20 backdrop-blur-sm hover:bg-white/30 px-4 md:px-6 py-2 md:py-3 rounded-full text-white text-sm md:text-lg font-medium transition-all duration-300 border border-white/20 hover:scale-105"
//             >
//               {isPlaying ? (
//                 <Pause className="w-4 h-4 md:w-5 md:h-5" />
//               ) : (
//                 <Play className="w-4 h-4 md:w-5 md:h-5" />
//               )}
//               <span className="hidden sm:inline">{isPlaying ? "Pause Journey" : "Start Journey"}</span>
//               <span className="sm:hidden">{isPlaying ? "Pause" : "Start"}</span>
//             </button>

//             <button
//               onClick={nextStep}
//               className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 border border-white/20"
//             >
//               <ChevronRight className="w-4 h-4 md:w-6 md:h-6" />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Detailed Step Card Section - Below the Road */}
//       <div className="relative z-10 bg-gradient-to-br from-orange-50 via-white to-green-50 py-8 md:py-16">
//         <div className="max-w-7xl mx-auto px-4 md:px-8">
//           <div
//             className={`step-card rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl ${currentStep.bgColor} border border-white/50 ${
//               isAnimating ? 'animating' : 'animate-slideInRight'
//             }`}
//           >
//             <div className="p-6 md:p-10">
//               {/* Header */}
//               <div className="flex flex-col md:flex-row items-start gap-4 md:gap-8 mb-6 md:mb-8">
//                 <div
//                   className={`w-16 h-16 md:w-24 md:h-24 rounded-2xl md:rounded-3xl flex items-center justify-center bg-gradient-to-r ${currentStep.color} shadow-2xl hover:rotate-12 transition-transform duration-500`}
//                 >
//                   <Icon className="w-8 h-8 md:w-12 md:h-12 text-white" />
//                 </div>

//                 <div className="flex-1">
//                   <div className="flex flex-wrap items-center gap-2 md:gap-4 mb-3">
//                     <span className="text-sm md:text-lg font-medium text-gray-500">
//                       Step {activeStep + 1}
//                     </span>
//                     <span
//                       className={`px-3 py-1 md:px-4 md:py-2 rounded-full bg-gradient-to-r ${currentStep.color} text-white text-xs md:text-sm font-medium animate-scaleIn`}
//                     >
//                       {currentStep.category}
//                     </span>
//                     <span className="text-sm md:text-lg font-bold text-gray-600">
//                       {currentStep.year}
//                     </span>
//                   </div>
//                   <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-2 md:mb-3">
//                     {currentStep.title}
//                   </h2>
//                   <p className="text-lg md:text-xl text-gray-600 font-medium">
//                     {currentStep.subtitle}
//                   </p>
//                 </div>
//               </div>

//               {/* Description */}
//               <p className="text-gray-700 text-sm md:text-lg leading-relaxed mb-6 md:mb-8">
//                 {currentStep.description}
//               </p>

//               {/* Details Grid */}
//               <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
//                 <div className="lg:col-span-2">
//                   <h4 className="text-lg md:text-xl font-semibold text-gray-800 mb-4 md:mb-6 flex items-center gap-3">
//                     <Star className="w-5 h-5 md:w-6 md:h-6" />
//                     Success Metrics
//                   </h4>
//                   <div className="grid grid-cols-2 gap-4">
//                     <div
//                       className="bg-white/70 backdrop-blur-sm rounded-xl p-4 md:p-6 border border-white/60 text-center hover:bg-white/90 transition-all duration-300 hover:scale-105 animate-scaleIn"
//                       style={{animationDelay: '0.3s'}}
//                     >
//                       <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-orange-500 to-green-500 bg-clip-text text-transparent">
//                         {currentStep.stats.success}
//                       </div>
//                       <div className="text-xs md:text-sm text-gray-600 font-medium">
//                         Success Rate
//                       </div>
//                     </div>
//                     <div
//                       className="bg-white/70 backdrop-blur-sm rounded-xl p-4 md:p-6 border border-white/60 text-center hover:bg-white/90 transition-all duration-300 hover:scale-105 animate-scaleIn"
//                       style={{animationDelay: '0.4s'}}
//                     >
//                       <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-orange-500 to-green-500 bg-clip-text text-transparent">
//                         {currentStep.stats.candidates}
//                       </div>
//                       <div className="text-xs md:text-sm text-gray-600 font-medium">
//                         Candidates Served
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Footer */}
//               <div className="flex flex-col md:flex-row items-center justify-between pt-4 md:pt-6 border-t border-gray-200 gap-4">
//                 <div className="flex items-center gap-3 text-gray-600">
//                   <Clock className="w-5 h-5 md:w-6 md:h-6" />
//                   <span className="text-sm md:text-lg font-medium">{currentStep.duration}</span>
//                 </div>
//                 <div className="flex items-center gap-3 animate-scaleIn" style={{animationDelay: '0.5s'}}>
//                   <CheckCircle className="w-6 h-6 md:w-8 md:h-8 text-green-500" />
//                   <span className="text-lg md:text-xl font-bold text-gray-800">Ready to Complete</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Additional Information Section */}
//           <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
//             <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-white/60 shadow-lg hover:shadow-xl transition-all duration-300">
//               <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-orange-500 to-green-500 rounded-xl flex items-center justify-center mb-3 md:mb-4">
//                 <Users className="w-5 h-5 md:w-6 md:h-6 text-white" />
//               </div>
//               <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">50,000+</h3>
//               <p className="text-sm md:text-base text-gray-600">Candidates Successfully Trained</p>
//             </div>

//             <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-white/60 shadow-lg hover:shadow-xl transition-all duration-300">
//               <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-orange-500 to-green-500 rounded-xl flex items-center justify-center mb-3 md:mb-4">
//                 <MapPin className="w-5 h-5 md:w-6 md:h-6 text-white" />
//               </div>
//               <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">25+</h3>
//               <p className="text-sm md:text-base text-gray-600">Countries for Deployment</p>
//             </div>

//             <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-white/60 shadow-lg hover:shadow-xl transition-all duration-300">
//               <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-orange-500 to-green-500 rounded-xl flex items-center justify-center mb-3 md:mb-4">
//                 <Star className="w-5 h-5 md:w-6 md:h-6 text-white" />
//               </div>
//               <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">96%</h3>
//               <p className="text-sm md:text-base text-gray-600">Overall Success Rate</p>
//             </div>
//           </div>

//           {/* Call to Action */}
//           <div className="mt-8 md:mt-12 text-center">
//             <div className="bg-gradient-to-r from-orange-500 to-green-500 rounded-2xl p-6 md:p-8 text-white">
//               <h3 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">Ready to Start Your Journey?</h3>
//               <p className="text-base md:text-xl mb-4 md:mb-6 opacity-90">
//                 Join thousands of successful candidates who have transformed their careers through our comprehensive logistics training program.
//               </p>
//               <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
//                 <button className="bg-white text-orange-600 px-6 md:px-8 py-2 md:py-3 rounded-xl font-bold text-base md:text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg">
//                   Apply Now
//                 </button>
//                 <button className="bg-white/20 backdrop-blur-sm text-white px-6 md:px-8 py-2 md:py-3 rounded-xl font-bold text-base md:text-lg hover:bg-white/30 transition-all duration-300 hover:scale-105 border border-white/30">
//                   Learn More
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// import React, { useState, useEffect } from "react";
// import {
//   Clock,
//   Users,
//   FileText,
//   Plane,
//   Shield,
//   Heart,
//   MapPin,
//   CheckCircle,
//   ArrowRight,
//   Star,
//   Zap,
//   Target,
//   Play,
//   Pause,
//   ChevronRight,
//   ChevronLeft,
//   Sparkles,
//   Car,
// } from "lucide-react";

// const steps = [
//   {
//     title: "Training Program Registration",
//     subtitle: "Start Your Journey",
//     year: "2024",
//     description:
//       "Begin your professional driving career with comprehensive training programs. Choose between 2-year training for freshers or 6-month accelerated program for experienced candidates. Secure your spot with renowned logistics companies.",
//     icon: Users,
//     duration: "2 years (Freshers) / 6 months (Experienced)",
//     category: "training",
//     color: "from-orange-500 to-green-500",
//     bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
//     details: [
//       "Registration with LSC (Logistics Skill Council)",
//       "Program selection based on experience",
//       "Stipend of ₹25,000/- during training",
//       "Partnership with renowned logistics companies",
//     ],
//     stats: { success: "98%", candidates: "5000+" },
//   },
//   {
//     title: "Specialized Driving & Language Training",
//     subtitle: "Skill Development",
//     year: "2024",
//     description:
//       "Master specialized driving skills including hazardous materials handling, trailer operation, and left-hand driving techniques. Enhance your communication abilities with comprehensive language training in English, German, and Spanish.",
//     icon: FileText,
//     duration: "Throughout Training Period",
//     category: "skills",
//     color: "from-orange-500 to-green-500",
//     bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
//     details: [
//       "Hazardous materials handling training",
//       "Trailer and left-hand driving skills",
//       "IELTS level English proficiency",
//       "German A1/B2 & Spanish language training",
//     ],
//     stats: { success: "96%", candidates: "12000+" },
//   },
//   {
//     title: "Company Interview & Selection",
//     subtitle: "Opportunity Awaits",
//     year: "2024",
//     description:
//       "Participate in direct interviews with leading logistics companies looking for skilled drivers. Our partner companies will assess your skills and select candidates based on their specific requirements and international deployment needs.",
//     icon: Target,
//     duration: "2-4 weeks",
//     category: "placement",
//     color: "from-orange-500 to-green-500",
//     bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
//     details: [
//       "Direct company interviews",
//       "Skills assessment by employers",
//       "International deployment opportunities",
//       "Matching with logistics companies",
//     ],
//     stats: { success: "92%", candidates: "8500+" },
//   },
//   {
//     title: "Security Deposit & Fee Payment",
//     subtitle: "Financial Commitment",
//     year: "2024",
//     description:
//       "Complete the financial formalities including security deposit and program fees. This investment covers your driving license for the deployment country, visa processing, travel expenses, and specialized training using state-of-the-art facilities.",
//     icon: FileText,
//     duration: "1-2 weeks",
//     category: "payment",
//     color: "from-orange-500 to-green-500",
//     bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
//     details: [
//       "Security deposit payment",
//       "Program fee settlement",
//       "Driving license processing for deployment country",
//       "Visa and travel expense coverage",
//     ],
//     stats: { success: "100%", candidates: "7200+" },
//   },
//   {
//     title: "Medical Fitness & Company Training",
//     subtitle: "Health & Readiness",
//     year: "2024",
//     description:
//       "Undergo comprehensive medical fitness tests to ensure you meet international standards. Receive specialized training from your deployment company to understand their specific procedures, safety protocols, and operational requirements.",
//     icon: Heart,
//     duration: "2-3 weeks",
//     category: "medical",
//     color: "from-orange-500 to-green-500",
//     bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
//     details: [
//       "Comprehensive medical fitness test",
//       "International health standards compliance",
//       "Company-specific training programs",
//       "Safety protocol certification",
//     ],
//     stats: { success: "99%", candidates: "6800+" },
//   },
//   {
//     title: "VISA Application Process",
//     subtitle: "Documentation Phase",
//     year: "2024",
//     description:
//       "Navigate the complex visa application process with expert guidance. Complete all necessary documentation for your deployment country, ensuring compliance with international regulations and smooth processing of your work permit.",
//     icon: Shield,
//     duration: "4-8 weeks",
//     category: "visa",
//     color: "from-orange-500 to-green-500",
//     bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
//     details: [
//       "Complete visa application process",
//       "Work permit documentation",
//       "International compliance verification",
//       "Expert visa guidance and support",
//     ],
//     stats: { success: "94%", candidates: "6500+" },
//   },
//   {
//     title: "Final VISA Processing",
//     subtitle: "Almost There",
//     year: "2024",
//     description:
//       "Complete the final stages of visa processing with thorough documentation review and approval. All paperwork is finalized, and you're prepared for international deployment with full legal clearance for work abroad.",
//     icon: CheckCircle,
//     duration: "2-4 weeks",
//     category: "approval",
//     color: "from-orange-500 to-green-500",
//     bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
//     details: [
//       "Final visa documentation review",
//       "Approval confirmation",
//       "Legal clearance for work abroad",
//       "Pre-departure preparation",
//     ],
//     stats: { success: "100%", candidates: "6200+" },
//   },
//   {
//     title: "Travel & Deployment Support",
//     subtitle: "Global Career Begins",
//     year: "2024",
//     description:
//       "Experience seamless travel to your deployment location with comprehensive hand-holding support. From airport assistance to settling in your new country, we ensure smooth transition and provide ongoing support for your international career.",
//     icon: Plane,
//     duration: "Ongoing",
//     category: "deployment",
//     color: "from-orange-500 to-green-500",
//     bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
//     details: [
//       "Travel arrangements to deployment location",
//       "Airport and transit assistance",
//       "Settlement support in new country",
//       "Ongoing career guidance and support",
//     ],
//     stats: { success: "97%", candidates: "5800+" },
//   },
// ];

// export default function FullScreenJourney() {
//   const [activeStep, setActiveStep] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(true);
//   const [isAnimating, setIsAnimating] = useState(false);

//   useEffect(() => {
//     if (!isPlaying) return;

//     const interval = setInterval(() => {
//       setIsAnimating(true);
//       setTimeout(() => {
//         setActiveStep((prev) => (prev + 1) % steps.length);
//         setIsAnimating(false);
//       }, 300);
//     }, 8000);

//     return () => clearInterval(interval);
//   }, [isPlaying]);

//   const goToStep = (index) => {
//     if (index === activeStep) return;
//     setIsAnimating(true);
//     setTimeout(() => {
//       setActiveStep(index);
//       setIsAnimating(false);
//     }, 300);
//   };

//   const nextStep = () => {
//     setIsAnimating(true);
//     setTimeout(() => {
//       setActiveStep((prev) => (prev + 1) % steps.length);
//       setIsAnimating(false);
//     }, 300);
//   };

//   const prevStep = () => {
//     setIsAnimating(true);
//     setTimeout(() => {
//       setActiveStep((prev) => (prev - 1 + steps.length) % steps.length);
//       setIsAnimating(false);
//     }, 300);
//   };

//   const currentStep = steps[activeStep];
//   const Icon = currentStep.icon;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
//       <style jsx>{`
//         @keyframes fadeInUp {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
        
//         @keyframes slideInRight {
//           from {
//             opacity: 0;
//             transform: translateX(100px);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }
        
//         @keyframes slideOutLeft {
//           from {
//             opacity: 1;
//             transform: translateX(0);
//           }
//           to {
//             opacity: 0;
//             transform: translateX(-100px);
//           }
//         }
        
//         @keyframes scaleIn {
//           from {
//             opacity: 0;
//             transform: scale(0.8);
//           }
//           to {
//             opacity: 1;
//             transform: scale(1);
//           }
//         }
        
//         @keyframes pulse {
//           0%, 100% {
//             transform: scale(1);
//             opacity: 0.2;
//           }
//           50% {
//             transform: scale(1.05);
//             opacity: 0.15;
//           }
//         }
        
//         .animate-fadeInUp {
//           animation: fadeInUp 0.8s ease-out;
//         }
        
//         .animate-slideInRight {
//           animation: slideInRight 0.6s ease-out;
//         }
        
//         .animate-slideOutLeft {
//           animation: slideOutLeft 0.3s ease-in;
//         }
        
//         .animate-scaleIn {
//           animation: scaleIn 0.5s ease-out;
//         }
        
//         .animate-pulse-bg {
//           animation: pulse 4s ease-in-out infinite;
//         }
        
//         .progress-bar {
//           transition: stroke-dashoffset 0.8s ease-out;
//         }
        
//         .progress-fill {
//           transition: width 0.8s ease-out;
//         }
        
//         .step-card {
//           transition: all 0.6s ease-out;
//         }
        
//         .step-card.animating {
//           opacity: 0;
//           transform: translateY(50px);
//         }
//       `}</style>

//       {/* Animated Background */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-orange-200 to-green-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-bg"></div>
//         <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-orange-200 to-green-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-bg" style={{animationDelay: '2s'}}></div>
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-orange-200 to-green-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-bg" style={{animationDelay: '1s'}}></div>
//       </div>

//       {/* Full Screen Road Journey Section */}
//       <div className="relative z-10 min-h-screen bg-gradient-to-br from-orange-900 via-green-900 to-green-900">
//         {/* Header */}
//         <div className="pt-6 md:pt-12 pb-4 md:pb-8 px-4 md:px-8 text-center">
//           <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-green-500 px-3 py-2 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium mb-4 md:mb-6 animate-fadeInUp text-white">
//             <Sparkles className="w-3 h-3 md:w-4 md:h-4" />
//             Success Journey
//           </div>

//           <h1 className="text-3xl md:text-6xl font-bold mb-4 md:mb-6 leading-tight animate-fadeInUp" style={{animationDelay: '0.2s'}}>
//             <span className="block text-white">LOGISTICS CAREER</span>
//             <span className="block bg-gradient-to-r from-orange-400 via-green-400 to-green-400 bg-clip-text text-transparent">
//               JOURNEY
//             </span>
//           </h1>

//           <p className="text-sm md:text-xl text-green-200 leading-relaxed max-w-3xl mx-auto animate-fadeInUp px-4" style={{animationDelay: '0.4s'}}>
//             Your complete roadmap to an international driving and logistics career with comprehensive training and global opportunities
//           </p>

//           {/* Progress Info */}
//           <div className="flex items-center justify-center gap-4 md:gap-8 mt-4 md:mt-8">
//             <div className="text-center">
//               <div className="text-2xl md:text-4xl font-bold text-white">
//                 {Math.round(((activeStep + 1) / steps.length) * 100)}%
//               </div>
//               <div className="text-xs md:text-base text-green-200">Journey Progress</div>
//             </div>
//             <div className="text-center">
//               <div className="text-2xl md:text-4xl font-bold text-white">
//                 Step {activeStep + 1}
//               </div>
//               <div className="text-xs md:text-base text-green-200">Current Phase</div>
//             </div>
//           </div>
//         </div>

//         {/* Mobile Progress Bar (visible on mobile only) */}
//         <div className="block md:hidden px-4 pb-8">
//           <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
//             {/* Progress Bar */}
//             <div className="relative h-4 bg-gray-600/50 rounded-full overflow-hidden mb-6">
//               <div 
//                 className="progress-fill h-full bg-gradient-to-r from-orange-500 to-green-500 rounded-full relative"
//                 style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
//               >
//                 <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
//                   <img 
//                     src="https://cdn-icons-png.flaticon.com/512/744/744465.png"
//                     alt="Car"
//                     className="w-8 h-6 object-contain drop-shadow-lg transform scale-x-[-1] filter brightness-110"
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Step Indicators */}
//             <div className="flex justify-between items-center mb-4">
//               {steps.map((step, index) => {
//                 const StepIcon = step.icon;
//                 return (
//                   <div 
//                     key={index}
//                     className="flex flex-col items-center cursor-pointer"
//                     onClick={() => goToStep(index)}
//                   >
//                     <div
//                       className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
//                         index === activeStep
//                           ? "bg-white border-orange-500 shadow-lg scale-110"
//                           : index < activeStep
//                           ? "bg-green-500 border-white"
//                           : "bg-white/50 border-gray-400"
//                       }`}
//                     >
//                       {index < activeStep ? (
//                         <CheckCircle className="w-5 h-5 text-white" />
//                       ) : index === activeStep ? (
//                         <StepIcon className="w-4 h-4 text-orange-500" />
//                       ) : (
//                         <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
//                       )}
//                     </div>
//                     <div className="text-xs text-white mt-2 text-center font-medium max-w-12">
//                       Step {index + 1}
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>

//             {/* Current Step Info */}
//             <div className="text-center text-white">
//               <h3 className="text-lg font-bold mb-2">{currentStep.title}</h3>
//               <p className="text-sm text-green-200">{currentStep.subtitle}</p>
//             </div>
//           </div>
//         </div>

//         {/* Desktop Road Journey (hidden on mobile) */}
//         <div className="hidden md:block relative px-2 md:px-8 pb-8 md:pb-16">
//           <div className="relative h-[400px] md:h-[600px] w-full">
//             {/* Road Path SVG - Responsive viewBox */}
//             <svg 
//               width="100%" 
//               height="100%" 
//               viewBox="0 0 1400 600" 
//               className="absolute inset-0"
//               preserveAspectRatio="none"
//             >
//               <defs>
//                 <linearGradient id="roadGradient" x1="0%" y1="0%" x2="100%" y2="0%">
//                   <stop offset="0%" stopColor="#2d2d2d" />
//                   <stop offset="30%" stopColor="#404040" />
//                   <stop offset="70%" stopColor="#404040" />
//                   <stop offset="100%" stopColor="#2d2d2d" />
//                 </linearGradient>
//                 <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
//                   <stop offset="0%" stopColor="#f97316" />
//                   <stop offset="30%" stopColor="#eab308" />
//                   <stop offset="70%" stopColor="#84cc16" />
//                   <stop offset="100%" stopColor="#22c55e" />
//                 </linearGradient>
//               </defs>
              
//               {/* Enhanced winding road with better spacing for steps 7 and 8 */}
//               <path
//                 d="M 50 450 Q 200 350 350 400 Q 500 450 650 300 Q 800 150 950 250 Q 1100 350 1200 180 Q 1300 120 1350 150"
//                 stroke="url(#roadGradient)"
//                 strokeWidth="40"
//                 fill="none"
//                 className="drop-shadow-2xl"
//               />
              
//               {/* Road borders */}
//               <path
//                 d="M 50 450 Q 200 350 350 400 Q 500 450 650 300 Q 800 150 950 250 Q 1100 350 1200 180 Q 1300 120 1350 150"
//                 stroke="#1a1a1a"
//                 strokeWidth="50"
//                 fill="none"
//                 opacity="0.4"
//               />
              
//               {/* Progress road overlay */}
//               <path
//                 d="M 50 450 Q 200 350 350 400 Q 500 450 650 300 Q 800 150 950 250 Q 1100 350 1200 180 Q 1300 120 1350 150"
//                 stroke="url(#progressGradient)"
//                 strokeWidth="35"
//                 fill="none"
//                 strokeDasharray="2000"
//                 strokeDashoffset={2000 - (2000 * ((activeStep + 1) / steps.length))}
//                 className="progress-bar drop-shadow-lg"
//                 style={{filter: 'drop-shadow(0 0 15px rgba(251, 146, 60, 0.8))'}}
//               />
              
//               {/* Road center dashed lines */}
//               <path
//                 d="M 50 450 Q 200 350 350 400 Q 500 450 650 300 Q 800 150 950 250 Q 1100 350 1200 180 Q 1300 120 1350 150"
//                 stroke="white"
//                 strokeWidth="4"
//                 fill="none"
//                 strokeDasharray="25 15"
//                 opacity="0.9"
//               />
//             </svg>
            
//             {/* Step Points positioned around the full-width road with better spacing */}
//             {steps.map((step, index) => {
//               const positions = [
//                 { x: 50, y: 450, labelY: 520, align: 'left' },
//                 { x: 350, y: 400, labelY: 470, align: 'center' },
//                 { x: 650, y: 300, labelY: 240, align: 'center' },
//                 { x: 800, y: 150, labelY: 90, align: 'center' },
//                 { x: 950, y: 250, labelY: 320, align: 'center' },
//                 { x: 1100, y: 350, labelY: 420, align: 'center' },
//                 { x: 1200, y: 180, labelY: 120, align: 'center' }, // Better spacing for step 7
//                 { x: 1350, y: 150, labelY: 90, align: 'right' }      // Better spacing for step 8
//               ];
              
//               const pos = positions[index];
//               const stepTitles = [
//                 "Training\nRegistration",
//                 "Skills &\nLanguage", 
//                 "Company Interview\n& Selection",
//                 "Payment &\nDeposit",
//                 "Medical Fitness\n& Training",
//                 "VISA\nApplication",
//                 "Final VISA\nProcessing",
//                 "Travel &\nDeployment"
//               ];
              
//               return (
//                 <div key={index}>
//                   {/* Step Circle */}
//                   <div
//                     className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
//                     style={{
//                       left: `${(pos.x / 1400) * 100}%`,
//                       top: `${(pos.y / 600) * 100}%`
//                     }}
//                     onClick={() => goToStep(index)}
//                   >
//                     <div
//                       className={`w-10 h-10 md:w-16 md:h-16 rounded-full border-2 md:border-4 transition-all duration-500 relative z-10 ${
//                         index === activeStep
//                           ? "bg-white border-orange-500 shadow-2xl scale-110 md:scale-125 animate-pulse"
//                           : index < activeStep
//                           ? "bg-green-500 border-white shadow-xl"
//                           : "bg-white/90 border-gray-400 hover:border-orange-400 hover:scale-110 shadow-lg"
//                       }`}
//                     >
//                       {index < activeStep && (
//                         <CheckCircle className="w-6 h-6 md:w-10 md:h-10 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
//                       )}
//                       {index === activeStep && (
//                         <div className="w-4 h-4 md:w-8 md:h-8 bg-orange-500 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
//                       )}
//                       {index > activeStep && (
//                         <div className="w-3 h-3 md:w-6 md:h-6 bg-gray-400 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
//                       )}
//                     </div>
                    
//                     {/* Glowing effect for active step */}
//                     {index === activeStep && (
//                       <div className="absolute inset-0 w-10 h-10 md:w-16 md:h-16 bg-orange-400/40 rounded-full blur-xl animate-pulse"></div>
//                     )}
//                   </div>
                  
//                   {/* Step Label positioned around the road */}
//                   <div
//                     className="absolute cursor-pointer z-10"
//                     style={{
//                       left: pos.align === 'left' ? `${(pos.x / 1400) * 100}%` : 
//                             pos.align === 'right' ? `${((pos.x - 120) / 1400) * 100}%` :
//                             `${((pos.x - 60) / 1400) * 100}%`,
//                       top: `${(pos.labelY / 600) * 100}%`,
//                       transform: pos.align === 'center' ? 'translateX(-50%)' : 'none'
//                     }}
//                     onClick={() => goToStep(index)}
//                   >
//                     <div className={`text-center transition-all duration-300 ${
//                       index === activeStep ? 'scale-110' : 'scale-100'
//                     }`}>
//                       <div className={`text-xs md:text-sm leading-tight font-bold whitespace-pre-line px-2 md:px-4 py-2 md:py-3 rounded-xl border backdrop-blur-sm transition-all duration-300 max-w-24 md:max-w-32 ${
//                         index === activeStep 
//                           ? 'text-orange-100 bg-orange-600/95 border-orange-300/80 shadow-2xl' 
//                           : index < activeStep
//                           ? 'text-green-100 bg-green-600/90 border-green-300/70 shadow-xl'
//                           : 'text-gray-200 bg-gray-600/80 border-gray-300/50 shadow-lg'
//                       }`}>
//                         {stepTitles[index]}
//                       </div>
//                       <div className="text-xs md:text-sm text-gray-300 mt-2 md:mt-3 font-bold bg-black/30 rounded-lg px-2 md:px-3 py-1 md:py-2">
//                         Step {index + 1}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
            
//             {/* Enhanced Animated Car */}
//             <div 
//               className="absolute transition-all duration-2000 ease-in-out z-30"
//               style={{
//                 left: (() => {
//                   const positions = [50, 350, 650, 800, 950, 1100, 1200, 1350];
//                   return `${(positions[activeStep] / 1400) * 100}%`;
//                 })(),
//                 top: (() => {
//                   const yPositions = [450, 400, 300, 150, 250, 350, 180, 150];
//                   return `${(yPositions[activeStep] / 600) * 100}%`;
//                 })(),
//                 transform: `translateX(-50%) translateY(-50%) ${isAnimating ? 'scale(1.3)' : 'scale(1)'} ${isAnimating ? 'rotate(5deg)' : 'rotate(0deg)'}`,
//               }}
//             >
//               <div className={`relative ${isAnimating ? 'animate-bounce' : ''}`}>
//                 <div className="relative">
//                   <img 
//                     src="https://cdn-icons-png.flaticon.com/512/744/744465.png"
//                     alt="Car"
//                     className="w-16 h-12 md:w-24 md:h-20 object-contain drop-shadow-2xl transform scale-x-[-1] transition-all duration-300 filter brightness-110"
//                   />
//                   <div className="absolute inset-0 w-16 h-12 md:w-24 md:h-20 bg-orange-400/40 rounded-full blur-xl animate-pulse"></div>
//                 </div>
                
//                 {/* Enhanced Motion lines */}
//                 {isAnimating && (
//                   <div className="absolute top-1/2 -left-8 md:-left-16 transform -translate-y-1/2">
//                     <div className="flex space-x-1 md:space-x-2">
//                       <div className="w-6 h-1 md:w-10 md:h-2 bg-white/90 rounded-full animate-pulse shadow-xl"></div>
//                       <div className="w-4 h-1 md:w-8 md:h-2 bg-white/70 rounded-full animate-pulse shadow-lg" style={{animationDelay: '0.1s'}}></div>
//                       <div className="w-3 h-1 md:w-6 md:h-2 bg-white/50 rounded-full animate-pulse shadow-md" style={{animationDelay: '0.2s'}}></div>
//                     </div>
//                   </div>
//                 )}
                
//                 <div 
//                   className="absolute -bottom-1 md:-bottom-3 left-1/2 transform -translate-x-1/2 w-12 h-3 md:w-20 md:h-6 bg-black/40 rounded-full blur-lg"
//                 ></div>
                
//                 {isAnimating && (
//                   <div className="absolute -top-8 md:-top-12 left-1/2 transform -translate-x-1/2">
//                     <div className="bg-orange-500 text-white text-xs md:text-sm px-2 md:px-4 py-1 md:py-2 rounded-full font-bold animate-bounce shadow-xl">
//                       Moving Forward!
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Controls */}
//         <div className="flex items-center justify-center gap-2 md:gap-4 mt-4 md:mt-8 pb-8">
//           <button
//             onClick={prevStep}
//             className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 border border-white/20"
//           >
//             <ChevronLeft className="w-4 h-4 md:w-6 md:h-6" />
//           </button>

//           <button
//             onClick={() => setIsPlaying(!isPlaying)}
//             className="flex items-center gap-2 md:gap-3 bg-white/20 backdrop-blur-sm hover:bg-white/30 px-4 md:px-6 py-2 md:py-3 rounded-full text-white text-sm md:text-lg font-medium transition-all duration-300 border border-white/20 hover:scale-105"
//           >
//             {isPlaying ? (
//               <Pause className="w-4 h-4 md:w-5 md:h-5" />
//             ) : (
//               <Play className="w-4 h-4 md:w-5 md:h-5" />
//             )}
//             <span className="hidden sm:inline">{isPlaying ? "Pause Journey" : "Start Journey"}</span>
//             <span className="sm:hidden">{isPlaying ? "Pause" : "Start"}</span>
//           </button>

//           <button
//             onClick={nextStep}
//             className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 border border-white/20"
//           >
//             <ChevronRight className="w-4 h-4 md:w-6 md:h-6" />
//           </button>
//         </div>
//       </div>

//       {/* Detailed Step Card Section - Below the Road */}
//       <div className="relative z-10 bg-gradient-to-br from-orange-50 via-white to-green-50 py-8 md:py-16">
//         <div className="max-w-7xl mx-auto px-4 md:px-8">
//           <div
//             className={`step-card rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl ${currentStep.bgColor} border border-white/50 ${
//               isAnimating ? 'animating' : 'animate-slideInRight'
//             }`}
//           >
//             <div className="p-6 md:p-10">
//               {/* Header */}
//               <div className="flex flex-col md:flex-row items-start gap-4 md:gap-8 mb-6 md:mb-8">
//                 <div
//                   className={`w-16 h-16 md:w-24 md:h-24 rounded-2xl md:rounded-3xl flex items-center justify-center bg-gradient-to-r ${currentStep.color} shadow-2xl hover:rotate-12 transition-transform duration-500`}
//                 >
//                   <Icon className="w-8 h-8 md:w-12 md:h-12 text-white" />
//                 </div>

//                 <div className="flex-1">
//                   <div className="flex flex-wrap items-center gap-2 md:gap-4 mb-3">
//                     <span className="text-sm md:text-lg font-medium text-gray-500">
//                       Step {activeStep + 1}
//                     </span>
//                     <span
//                       className={`px-3 py-1 md:px-4 md:py-2 rounded-full bg-gradient-to-r ${currentStep.color} text-white text-xs md:text-sm font-medium animate-scaleIn`}
//                     >
//                       {currentStep.category}
//                     </span>
//                     <span className="text-sm md:text-lg font-bold text-gray-600">
//                       {currentStep.year}
//                     </span>
//                   </div>
//                   <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-2 md:mb-3">
//                     {currentStep.title}
//                   </h2>
//                   <p className="text-lg md:text-xl text-gray-600 font-medium">
//                     {currentStep.subtitle}
//                   </p>
//                 </div>
//               </div>

//               {/* Description */}
//               <p className="text-gray-700 text-sm md:text-lg leading-relaxed mb-6 md:mb-8">
//                 {currentStep.description}
//               </p>

//               {/* Details Grid */}
//               <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
//                 <div className="lg:col-span-2">
//                   <h4 className="text-lg md:text-xl font-semibold text-gray-800 mb-4 md:mb-6 flex items-center gap-3">
//                     <Star className="w-5 h-5 md:w-6 md:h-6" />
//                     Success Metrics
//                   </h4>
//                   <div className="grid grid-cols-2 gap-4">
//                     <div
//                       className="bg-white/70 backdrop-blur-sm rounded-xl p-4 md:p-6 border border-white/60 text-center hover:bg-white/90 transition-all duration-300 hover:scale-105 animate-scaleIn"
//                       style={{animationDelay: '0.3s'}}
//                     >
//                       <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-orange-500 to-green-500 bg-clip-text text-transparent">
//                         {currentStep.stats.success}
//                       </div>
//                       <div className="text-xs md:text-sm text-gray-600 font-medium">
//                         Success Rate
//                       </div>
//                     </div>
//                     <div
//                       className="bg-white/70 backdrop-blur-sm rounded-xl p-4 md:p-6 border border-white/60 text-center hover:bg-white/90 transition-all duration-300 hover:scale-105 animate-scaleIn"
//                       style={{animationDelay: '0.4s'}}
//                     >
//                       <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-orange-500 to-green-500 bg-clip-text text-transparent">
//                         {currentStep.stats.candidates}
//                       </div>
//                       <div className="text-xs md:text-sm text-gray-600 font-medium">
//                         Candidates Served
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Footer */}
//               <div className="flex flex-col md:flex-row items-center justify-between pt-4 md:pt-6 border-t border-gray-200 gap-4">
//                 <div className="flex items-center gap-3 text-gray-600">
//                   <Clock className="w-5 h-5 md:w-6 md:h-6" />
//                   <span className="text-sm md:text-lg font-medium">{currentStep.duration}</span>
//                 </div>
//                 <div className="flex items-center gap-3 animate-scaleIn" style={{animationDelay: '0.5s'}}>
//                   <CheckCircle className="w-6 h-6 md:w-8 md:h-8 text-green-500" />
//                   <span className="text-lg md:text-xl font-bold text-gray-800">Ready to Complete</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Additional Information Section */}
//           <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
//             <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-white/60 shadow-lg hover:shadow-xl transition-all duration-300">
//               <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-orange-500 to-green-500 rounded-xl flex items-center justify-center mb-3 md:mb-4">
//                 <Users className="w-5 h-5 md:w-6 md:h-6 text-white" />
//               </div>
//               <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">50,000+</h3>
//               <p className="text-sm md:text-base text-gray-600">Candidates Successfully Trained</p>
//             </div>

//             <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-white/60 shadow-lg hover:shadow-xl transition-all duration-300">
//               <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-orange-500 to-green-500 rounded-xl flex items-center justify-center mb-3 md:mb-4">
//                 <MapPin className="w-5 h-5 md:w-6 md:h-6 text-white" />
//               </div>
//               <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">25+</h3>
//               <p className="text-sm md:text-base text-gray-600">Countries for Deployment</p>
//             </div>

//             <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-white/60 shadow-lg hover:shadow-xl transition-all duration-300">
//               <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-orange-500 to-green-500 rounded-xl flex items-center justify-center mb-3 md:mb-4">
//                 <Star className="w-5 h-5 md:w-6 md:h-6 text-white" />
//               </div>
//               <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">96%</h3>
//               <p className="text-sm md:text-base text-gray-600">Overall Success Rate</p>
//             </div>
//           </div>

//           {/* Call to Action */}
//           <div className="mt-8 md:mt-12 text-center">
//             <div className="bg-gradient-to-r from-orange-500 to-green-500 rounded-2xl p-6 md:p-8 text-white">
//               <h3 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">Ready to Start Your Journey?</h3>
//               <p className="text-base md:text-xl mb-4 md:mb-6 opacity-90">
//                 Join thousands of successful candidates who have transformed their careers through our comprehensive logistics training program.
//               </p>
//               <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
//                 <button className="bg-white text-orange-600 px-6 md:px-8 py-2 md:py-3 rounded-xl font-bold text-base md:text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg">
//                   Apply Now
//                 </button>
//                 <button className="bg-white/20 backdrop-blur-sm text-white px-6 md:px-8 py-2 md:py-3 rounded-xl font-bold text-base md:text-lg hover:bg-white/30 transition-all duration-300 hover:scale-105 border border-white/30">
//                   Learn More
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import {
  Clock,
  Users,
  FileText,
  Plane,
  Shield,
  Heart,
  MapPin,
  CheckCircle,
  ArrowRight,
  Star,
  Zap,
  Target,
  Play,
  Pause,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Car,
} from "lucide-react";

const steps = [
  {
    title: "Training Program Registration",
    subtitle: "Start Your Journey",
    year: "2024",
    description:
      "Begin your professional driving career with comprehensive training programs. Choose between 2-year training for freshers or 6-month accelerated program for experienced candidates. Secure your spot with renowned logistics companies.",
    icon: Users,
    duration: "2 years (Freshers) / 6 months (Experienced)",
    category: "training",
    color: "from-orange-500 to-green-500",
    bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
    details: [
      "Registration with LSC (Logistics Skill Council)",
      "Program selection based on experience",
      "Stipend of ₹25,000/- during training",
      "Partnership with renowned logistics companies",
    ],
    stats: { success: "98%", candidates: "5000+" },
  },
  {
    title: "Specialized Driving & Language Training",
    subtitle: "Skill Development",
    year: "2024",
    description:
      "Master specialized driving skills including hazardous materials handling, trailer operation, and left-hand driving techniques. Enhance your communication abilities with comprehensive language training in English, German, and Spanish.",
    icon: FileText,
    duration: "Throughout Training Period",
    category: "skills",
    color: "from-orange-500 to-green-500",
    bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
    details: [
      "Hazardous materials handling training",
      "Trailer and left-hand driving skills",
      "IELTS level English proficiency",
      "German A1/B2 & Spanish language training",
    ],
    stats: { success: "96%", candidates: "12000+" },
  },
  {
    title: "Company Interview & Selection",
    subtitle: "Opportunity Awaits",
    year: "2024",
    description:
      "Participate in direct interviews with leading logistics companies looking for skilled drivers. Our partner companies will assess your skills and select candidates based on their specific requirements and international deployment needs.",
    icon: Target,
    duration: "2-4 weeks",
    category: "placement",
    color: "from-orange-500 to-green-500",
    bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
    details: [
      "Direct company interviews",
      "Skills assessment by employers",
      "International deployment opportunities",
      "Matching with logistics companies",
    ],
    stats: { success: "92%", candidates: "8500+" },
  },
  {
    title: "Security Deposit & Fee Payment",
    subtitle: "Financial Commitment",
    year: "2024",
    description:
      "Complete the financial formalities including security deposit and program fees. This investment covers your driving license for the deployment country, visa processing, travel expenses, and specialized training using state-of-the-art facilities.",
    icon: FileText,
    duration: "1-2 weeks",
    category: "payment",
    color: "from-orange-500 to-green-500",
    bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
    details: [
      "Security deposit payment",
      "Program fee settlement",
      "Driving license processing for deployment country",
      "Visa and travel expense coverage",
    ],
    stats: { success: "100%", candidates: "7200+" },
  },
  {
    title: "Medical Fitness & Company Training",
    subtitle: "Health & Readiness",
    year: "2024",
    description:
      "Undergo comprehensive medical fitness tests to ensure you meet international standards. Receive specialized training from your deployment company to understand their specific procedures, safety protocols, and operational requirements.",
    icon: Heart,
    duration: "2-3 weeks",
    category: "medical",
    color: "from-orange-500 to-green-500",
    bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
    details: [
      "Comprehensive medical fitness test",
      "International health standards compliance",
      "Company-specific training programs",
      "Safety protocol certification",
    ],
    stats: { success: "99%", candidates: "6800+" },
  },
  {
    title: "VISA Application Process",
    subtitle: "Documentation Phase",
    year: "2024",
    description:
      "Navigate the complex visa application process with expert guidance. Complete all necessary documentation for your deployment country, ensuring compliance with international regulations and smooth processing of your work permit.",
    icon: Shield,
    duration: "4-8 weeks",
    category: "visa",
    color: "from-orange-500 to-green-500",
    bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
    details: [
      "Complete visa application process",
      "Work permit documentation",
      "International compliance verification",
      "Expert visa guidance and support",
    ],
    stats: { success: "94%", candidates: "6500+" },
  },
  {
    title: "Final VISA Processing",
    subtitle: "Almost There",
    year: "2024",
    description:
      "Complete the final stages of visa processing with thorough documentation review and approval. All paperwork is finalized, and you're prepared for international deployment with full legal clearance for work abroad.",
    icon: CheckCircle,
    duration: "2-4 weeks",
    category: "approval",
    color: "from-orange-500 to-green-500",
    bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
    details: [
      "Final visa documentation review",
      "Approval confirmation",
      "Legal clearance for work abroad",
      "Pre-departure preparation",
    ],
    stats: { success: "100%", candidates: "6200+" },
  },
  {
    title: "Travel & Deployment Support",
    subtitle: "Global Career Begins",
    year: "2024",
    description:
      "Experience seamless travel to your deployment location with comprehensive hand-holding support. From airport assistance to settling in your new country, we ensure smooth transition and provide ongoing support for your international career.",
    icon: Plane,
    duration: "Ongoing",
    category: "deployment",
    color: "from-orange-500 to-green-500",
    bgColor: "bg-gradient-to-br from-orange-50 to-green-50",
    details: [
      "Travel arrangements to deployment location",
      "Airport and transit assistance",
      "Settlement support in new country",
      "Ongoing career guidance and support",
    ],
    stats: { success: "97%", candidates: "5800+" },
  },
];

export default function FullScreenJourney() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setActiveStep((prev) => (prev + 1) % steps.length);
        setIsAnimating(false);
      }, 300);
    }, 8000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const goToStep = (index) => {
    if (index === activeStep) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActiveStep(index);
      setIsAnimating(false);
    }, 300);
  };

  const nextStep = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
      setIsAnimating(false);
    }, 300);
  };

  const prevStep = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setActiveStep((prev) => (prev - 1 + steps.length) % steps.length);
      setIsAnimating(false);
    }, 300);
  };

  const currentStep = steps[activeStep];
  const Icon = currentStep.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideOutLeft {
          from {
            opacity: 1;
            transform: translateX(0);
          }
          to {
            opacity: 0;
            transform: translateX(-100px);
          }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.2;
          }
          50% {
            transform: scale(1.05);
            opacity: 0.15;
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }
        
        .animate-slideInRight {
          animation: slideInRight 0.6s ease-out;
        }
        
        .animate-slideOutLeft {
          animation: slideOutLeft 0.3s ease-in;
        }
        
        .animate-scaleIn {
          animation: scaleIn 0.5s ease-out;
        }
        
        .animate-pulse-bg {
          animation: pulse 4s ease-in-out infinite;
        }
        
        .progress-bar {
          transition: stroke-dashoffset 0.8s ease-out;
        }
        
        .progress-fill {
          transition: width 0.8s ease-out;
        }
        
        .step-card {
          transition: all 0.6s ease-out;
        }
        
        .step-card.animating {
          opacity: 0;
          transform: translateY(50px);
        }
      `}</style>

      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-orange-200 to-green-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-bg"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-orange-200 to-green-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-bg" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-orange-200 to-green-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-bg" style={{animationDelay: '1s'}}></div>
      </div>

      {/* Full Screen Road Journey Section */}
      <div className="relative z-10 min-h-screen bg-gradient-to-br from-orange-900 via-green-900 to-green-900">
        {/* Header */}
        <div className="pt-6 md:pt-12 pb-4 md:pb-8 px-4 md:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-green-500 px-3 py-2 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium mb-4 md:mb-6 animate-fadeInUp text-white">
            <Sparkles className="w-3 h-3 md:w-4 md:h-4" />
            Success Journey
          </div>

          <h1 className="text-3xl md:text-6xl font-bold mb-4 md:mb-6 leading-tight animate-fadeInUp" style={{animationDelay: '0.2s'}}>
            <span className="block text-white">LOGISTICS CAREER</span>
            <span className="block bg-gradient-to-r from-orange-400 via-green-400 to-green-400 bg-clip-text text-transparent">
              JOURNEY
            </span>
          </h1>

          <p className="text-sm md:text-xl text-green-200 leading-relaxed max-w-3xl mx-auto animate-fadeInUp px-4" style={{animationDelay: '0.4s'}}>
            Your complete roadmap to an international driving and logistics career with comprehensive training and global opportunities
          </p>

          {/* Progress Info */}
          <div className="flex items-center justify-center gap-4 md:gap-8 mt-4 md:mt-8">
            <div className="text-center">
              <div className="text-2xl md:text-4xl font-bold text-white">
                {Math.round(((activeStep + 1) / steps.length) * 100)}%
              </div>
              <div className="text-xs md:text-base text-green-200">Journey Progress</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-4xl font-bold text-white">
                Step {activeStep + 1}
              </div>
              <div className="text-xs md:text-base text-green-200">Current Phase</div>
            </div>
          </div>
        </div>

        {/* Mobile Progress Bar (visible on mobile only) */}
        <div className="block md:hidden px-4 pb-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
            {/* Progress Bar */}
            <div className="relative h-4 bg-gray-600/50 rounded-full overflow-hidden mb-6">
              <div 
                className="progress-fill h-full bg-gradient-to-r from-orange-500 to-green-500 rounded-full relative"
                style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
              >
                <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
                  <img 
                    src="https://cdn-icons-png.flaticon.com/512/744/744465.png"
                    alt="Car"
                    className="w-8 h-6 object-contain drop-shadow-lg transform scale-x-[-1] filter brightness-110"
                  />
                </div>
              </div>
            </div>

            {/* Step Indicators */}
            <div className="flex justify-between items-center mb-4">
              {steps.map((step, index) => {
                const StepIcon = step.icon;
                return (
                  <div 
                    key={index}
                    className="flex flex-col items-center cursor-pointer"
                    onClick={() => goToStep(index)}
                  >
                    <div
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                        index === activeStep
                          ? "bg-white border-orange-500 shadow-lg scale-110"
                          : index < activeStep
                          ? "bg-green-500 border-white"
                          : "bg-white/50 border-gray-400"
                      }`}
                    >
                      {index < activeStep ? (
                        <CheckCircle className="w-5 h-5 text-white" />
                      ) : index === activeStep ? (
                        <StepIcon className="w-4 h-4 text-orange-500" />
                      ) : (
                        <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                      )}
                    </div>
                    <div className="text-xs text-white mt-2 text-center font-medium max-w-12">
                      Step {index + 1}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Current Step Info */}
            <div className="text-center text-white">
              <h3 className="text-lg font-bold mb-2">{currentStep.title}</h3>
              <p className="text-sm text-green-200">{currentStep.subtitle}</p>
            </div>
          </div>
        </div>

        {/* Desktop Road Journey (hidden on mobile) */}
        <div className="hidden md:block relative px-2 md:px-8 pb-8 md:pb-16">
          <div className="relative h-[400px] md:h-[600px] w-full">
            {/* Road Path SVG - Responsive viewBox */}
            <svg 
              width="100%" 
              height="100%" 
              viewBox="0 0 1400 600" 
              className="absolute inset-0"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="roadGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#2d2d2d" />
                  <stop offset="30%" stopColor="#404040" />
                  <stop offset="70%" stopColor="#404040" />
                  <stop offset="100%" stopColor="#2d2d2d" />
                </linearGradient>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="30%" stopColor="#eab308" />
                  <stop offset="70%" stopColor="#84cc16" />
                  <stop offset="100%" stopColor="#22c55e" />
                </linearGradient>
              </defs>
              
              {/* Enhanced winding road with better spacing for steps 7 and 8 */}
              <path
                d="M 50 450 Q 200 350 350 400 Q 500 450 650 300 Q 800 150 950 250 Q 1100 350 1200 180 Q 1300 120 1350 150"
                stroke="url(#roadGradient)"
                strokeWidth="40"
                fill="none"
                className="drop-shadow-2xl"
              />
              
              {/* Road borders */}
              <path
                d="M 50 450 Q 200 350 350 400 Q 500 450 650 300 Q 800 150 950 250 Q 1100 350 1200 180 Q 1300 120 1350 150"
                stroke="#1a1a1a"
                strokeWidth="50"
                fill="none"
                opacity="0.4"
              />
              
              {/* Progress road overlay */}
              <path
                d="M 50 450 Q 200 350 350 400 Q 500 450 650 300 Q 800 150 950 250 Q 1100 350 1200 180 Q 1300 120 1350 150"
                stroke="url(#progressGradient)"
                strokeWidth="35"
                fill="none"
                strokeDasharray="2000"
                strokeDashoffset={2000 - (2000 * ((activeStep + 1) / steps.length))}
                className="progress-bar drop-shadow-lg"
                style={{filter: 'drop-shadow(0 0 15px rgba(251, 146, 60, 0.8))'}}
              />
              
              {/* Road center dashed lines */}
              <path
                d="M 50 450 Q 200 350 350 400 Q 500 450 650 300 Q 800 150 950 250 Q 1100 350 1200 180 Q 1300 120 1350 150"
                stroke="white"
                strokeWidth="4"
                fill="none"
                strokeDasharray="25 15"
                opacity="0.9"
              />
            </svg>
            
            {/* Step Points positioned around the full-width road with better spacing */}
            {steps.map((step, index) => {
              const positions = [
                { x: 50, y: 450, labelY: 520, align: 'left' },
                { x: 350, y: 400, labelY: 470, align: 'center' },
                { x: 650, y: 300, labelY: 240, align: 'center' },
                { x: 800, y: 150, labelY: 90, align: 'center' },
                { x: 950, y: 250, labelY: 320, align: 'center' },
                { x: 1100, y: 350, labelY: 420, align: 'center' },
                { x: 1200, y: 180, labelY: 120, align: 'center' }, // Better spacing for step 7
                { x: 1350, y: 150, labelY: 90, align: 'right' }      // Better spacing for step 8
              ];
              
              const pos = positions[index];
              const stepTitles = [
                "Training\nRegistration",
                "Skills &\nLanguage", 
                "Company Interview\n& Selection",
                "Payment &\nDeposit",
                "Medical Fitness\n& Training",
                "VISA\nApplication",
                "Final VISA\nProcessing",
                "Travel &\nDeployment"
              ];
              
              return (
                <div key={index}>
                  {/* Step Circle */}
                  <div
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
                    style={{
                      left: `${(pos.x / 1400) * 100}%`,
                      top: `${(pos.y / 600) * 100}%`
                    }}
                    onClick={() => goToStep(index)}
                  >
                    <div
                      className={`w-10 h-10 md:w-16 md:h-16 rounded-full border-2 md:border-4 transition-all duration-500 relative z-10 ${
                        index === activeStep
                          ? "bg-white border-orange-500 shadow-2xl scale-110 md:scale-125 animate-pulse"
                          : index < activeStep
                          ? "bg-green-500 border-white shadow-xl"
                          : "bg-white/90 border-gray-400 hover:border-orange-400 hover:scale-110 shadow-lg"
                      }`}
                    >
                      {index < activeStep && (
                        <CheckCircle className="w-6 h-6 md:w-10 md:h-10 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                      )}
                      {index === activeStep && (
                        <div className="w-4 h-4 md:w-8 md:h-8 bg-orange-500 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                      )}
                      {index > activeStep && (
                        <div className="w-3 h-3 md:w-6 md:h-6 bg-gray-400 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                      )}
                    </div>
                    
                    {/* Glowing effect for active step */}
                    {index === activeStep && (
                      <div className="absolute inset-0 w-10 h-10 md:w-16 md:h-16 bg-orange-400/40 rounded-full blur-xl animate-pulse"></div>
                    )}
                  </div>
                  
                  {/* Step Label positioned around the road */}
                  <div
                    className="absolute cursor-pointer z-10"
                    style={{
                      left: pos.align === 'left' ? `${(pos.x / 1400) * 100}%` : 
                            pos.align === 'right' ? `${((pos.x - 120) / 1400) * 100}%` :
                            `${((pos.x - 60) / 1400) * 100}%`,
                      top: `${(pos.labelY / 600) * 100}%`,
                      transform: pos.align === 'center' ? 'translateX(-50%)' : 'none'
                    }}
                    onClick={() => goToStep(index)}
                  >
                    <div className={`text-center transition-all duration-300 ${
                      index === activeStep ? 'scale-110' : 'scale-100'
                    }`}>
                      <div className={`text-xs md:text-sm leading-tight font-bold whitespace-pre-line px-2 md:px-4 py-2 md:py-3 rounded-xl border backdrop-blur-sm transition-all duration-300 max-w-24 md:max-w-32 ${
                        index === activeStep 
                          ? 'text-orange-100 bg-orange-600/95 border-orange-300/80 shadow-2xl' 
                          : index < activeStep
                          ? 'text-green-100 bg-green-600/90 border-green-300/70 shadow-xl'
                          : 'text-gray-200 bg-gray-600/80 border-gray-300/50 shadow-lg'
                      }`}>
                        {stepTitles[index]}
                      </div>
                      <div className="text-xs md:text-sm text-gray-300 mt-2 md:mt-3 font-bold bg-black/30 rounded-lg px-2 md:px-3 py-1 md:py-2">
                        Step {index + 1}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            
            {/* Enhanced Animated Car */}
            <div 
              className="absolute transition-all duration-2000 ease-in-out z-30"
              style={{
                left: (() => {
                  const positions = [50, 350, 650, 800, 950, 1100, 1200, 1350];
                  return `${(positions[activeStep] / 1400) * 100}%`;
                })(),
                top: (() => {
                  const yPositions = [450, 400, 300, 150, 250, 350, 180, 150];
                  return `${(yPositions[activeStep] / 600) * 100}%`;
                })(),
                transform: `translateX(-50%) translateY(-50%) ${isAnimating ? 'scale(1.3)' : 'scale(1)'} ${isAnimating ? 'rotate(5deg)' : 'rotate(0deg)'}`,
              }}
            >
              <div className={`relative ${isAnimating ? 'animate-bounce' : ''}`}>
                <div className="relative">
                  <img 
                    src="https://cdn-icons-png.flaticon.com/512/744/744465.png"
                    alt="Car"
                    className="w-16 h-12 md:w-24 md:h-20 object-contain drop-shadow-2xl transform scale-x-[-1] transition-all duration-300 filter brightness-110"
                  />
                  <div className="absolute inset-0 w-16 h-12 md:w-24 md:h-20 bg-orange-400/40 rounded-full blur-xl animate-pulse"></div>
                </div>
                
                {/* Enhanced Motion lines */}
                {isAnimating && (
                  <div className="absolute top-1/2 -left-8 md:-left-16 transform -translate-y-1/2">
                    <div className="flex space-x-1 md:space-x-2">
                      <div className="w-6 h-1 md:w-10 md:h-2 bg-white/90 rounded-full animate-pulse shadow-xl"></div>
                      <div className="w-4 h-1 md:w-8 md:h-2 bg-white/70 rounded-full animate-pulse shadow-lg" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-3 h-1 md:w-6 md:h-2 bg-white/50 rounded-full animate-pulse shadow-md" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                )}
                
                <div 
                  className="absolute -bottom-1 md:-bottom-3 left-1/2 transform -translate-x-1/2 w-12 h-3 md:w-20 md:h-6 bg-black/40 rounded-full blur-lg"
                ></div>
                
                {isAnimating && (
                  <div className="absolute -top-8 md:-top-12 left-1/2 transform -translate-x-1/2">
                    <div className="bg-orange-500 text-white text-xs md:text-sm px-2 md:px-4 py-1 md:py-2 rounded-full font-bold animate-bounce shadow-xl">
                      Moving Forward!
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-2 md:gap-4 mt-4 md:mt-8 pb-8">
          <button
            onClick={prevStep}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 border border-white/20"
          >
            <ChevronLeft className="w-4 h-4 md:w-6 md:h-6" />
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-2 md:gap-3 bg-white/20 backdrop-blur-sm hover:bg-white/30 px-4 md:px-6 py-2 md:py-3 rounded-full text-white text-sm md:text-lg font-medium transition-all duration-300 border border-white/20 hover:scale-105"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 md:w-5 md:h-5" />
            ) : (
              <Play className="w-4 h-4 md:w-5 md:h-5" />
            )}
            <span className="hidden sm:inline">{isPlaying ? "Pause Journey" : "Start Journey"}</span>
            <span className="sm:hidden">{isPlaying ? "Pause" : "Start"}</span>
          </button>

          <button
            onClick={nextStep}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 border border-white/20"
          >
            <ChevronRight className="w-4 h-4 md:w-6 md:h-6" />
          </button>
        </div>
      </div>

      {/* Detailed Step Card Section - Below the Road */}
      <div className="relative z-10 bg-gradient-to-br from-orange-50 via-white to-green-50 py-4 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div
            className={`step-card rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl ${currentStep.bgColor} border border-white/50 ${
              isAnimating ? 'animating' : 'animate-slideInRight'
            }`}
          >
            <div className="p-6 md:p-10">
              {/* Header */}
              <div className="flex flex-col md:flex-row items-start gap-4 md:gap-8 mb-6 md:mb-8">
                <div
                  className={`w-16 h-16 md:w-24 md:h-24 rounded-2xl md:rounded-3xl flex items-center justify-center bg-gradient-to-r ${currentStep.color} shadow-2xl hover:rotate-12 transition-transform duration-500`}
                >
                  <Icon className="w-8 h-8 md:w-12 md:h-12 text-white" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 md:gap-4 mb-3">
                    <span className="text-sm md:text-lg font-medium text-gray-500">
                      Step {activeStep + 1}
                    </span>
                    <span
                      className={`px-3 py-1 md:px-4 md:py-2 rounded-full bg-gradient-to-r ${currentStep.color} text-white text-xs md:text-sm font-medium animate-scaleIn`}
                    >
                      {currentStep.category}
                    </span>
                    <span className="text-sm md:text-lg font-bold text-gray-600">
                      {currentStep.year}
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-2 md:mb-3">
                    {currentStep.title}
                  </h2>
                  <p className="text-lg md:text-xl text-gray-600 font-medium">
                    {currentStep.subtitle}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-700 text-sm md:text-lg leading-relaxed mb-6 md:mb-8">
                {currentStep.description}
              </p>

              {/* Details Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
                <div className="lg:col-span-2">
                  <h4 className="text-lg md:text-xl font-semibold text-gray-800 mb-4 md:mb-6 flex items-center gap-3">
                    <Star className="w-5 h-5 md:w-6 md:h-6" />
                    Success Metrics
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div
                      className="bg-white/70 backdrop-blur-sm rounded-xl p-4 md:p-6 border border-white/60 text-center hover:bg-white/90 transition-all duration-300 hover:scale-105 animate-scaleIn"
                      style={{animationDelay: '0.3s'}}
                    >
                      <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-orange-500 to-green-500 bg-clip-text text-transparent">
                        {currentStep.stats.success}
                      </div>
                      <div className="text-xs md:text-sm text-gray-600 font-medium">
                        Success Rate
                      </div>
                    </div>
                    <div
                      className="bg-white/70 backdrop-blur-sm rounded-xl p-4 md:p-6 border border-white/60 text-center hover:bg-white/90 transition-all duration-300 hover:scale-105 animate-scaleIn"
                      style={{animationDelay: '0.4s'}}
                    >
                      <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-orange-500 to-green-500 bg-clip-text text-transparent">
                        {currentStep.stats.candidates}
                      </div>
                      <div className="text-xs md:text-sm text-gray-600 font-medium">
                        Candidates Served
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex flex-col md:flex-row items-center justify-between pt-4 md:pt-6 border-t border-gray-200 gap-4">
                <div className="flex items-center gap-3 text-gray-600">
                  <Clock className="w-5 h-5 md:w-6 md:h-6" />
                  <span className="text-sm md:text-lg font-medium">{currentStep.duration}</span>
                </div>
                <div className="flex items-center gap-3 animate-scaleIn" style={{animationDelay: '0.5s'}}>
                  <CheckCircle className="w-6 h-6 md:w-8 md:h-8 text-green-500" />
                  <span className="text-lg md:text-xl font-bold text-gray-800">Ready to Complete</span>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Information Section */}
          <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-white/60 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-orange-500 to-green-500 rounded-xl flex items-center justify-center mb-3 md:mb-4">
                <Users className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">50,000+</h3>
              <p className="text-sm md:text-base text-gray-600">Candidates Successfully Trained</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-white/60 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-orange-500 to-green-500 rounded-xl flex items-center justify-center mb-3 md:mb-4">
                <MapPin className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">25+</h3>
              <p className="text-sm md:text-base text-gray-600">Countries for Deployment</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-white/60 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-orange-500 to-green-500 rounded-xl flex items-center justify-center mb-3 md:mb-4">
                <Star className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">96%</h3>
              <p className="text-sm md:text-base text-gray-600">Overall Success Rate</p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-8 md:mt-12 text-center">
            <div className="bg-gradient-to-r from-orange-500 to-green-500 rounded-2xl p-6 md:p-8 text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">Ready to Start Your Journey?</h3>
              <p className="text-base md:text-xl mb-4 md:mb-6 opacity-90">
                Join thousands of successful candidates who have transformed their careers through our comprehensive logistics training program.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
                <button className="bg-white text-orange-600 px-6 md:px-8 py-2 md:py-3 rounded-xl font-bold text-base md:text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg">
                  Apply Now
                </button>
                <button className="bg-white/20 backdrop-blur-sm text-white px-6 md:px-8 py-2 md:py-3 rounded-xl font-bold text-base md:text-lg hover:bg-white/30 transition-all duration-300 hover:scale-105 border border-white/30">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}