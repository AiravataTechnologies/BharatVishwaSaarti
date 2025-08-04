import React, { useRef, useEffect, useState } from "react";
import {
  BookOpen,
  Car,
  AlertTriangle,
  Navigation,
  Mountain,
  MessageCircle,
  Award,
  Globe,
  Users,
  Heart,
  Target,
  CheckCircle,
  ArrowRight,
  Truck,
  Languages,
  Star,
  Clock,
  Download,
  Play,
  GraduationCap,
  Shield,
  MapPin,
  TrendingUp,
} from "lucide-react";

// Custom hook for intersection observer
const useInView = (options = {}) => {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        if (options.once) {
          observer.unobserve(entry.target);
        }
      } else if (!options.once) {
        setIsInView(false);
      }
    }, {
      threshold: options.threshold || 0.1,
      rootMargin: options.rootMargin || '0px'
    });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return [ref, isInView];
};

// Enhanced Section Wrapper with better animations
const SectionWrapper = ({ children, className = "", id = "" }) => {
  const [ref, isInView] = useInView({ once: true, threshold: 0.1 });

  return (
    <section
      id={id}
      ref={ref}
      className={`py-12 sm:py-16 md:py-20 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
        } ${className}`}
    >
      {children}
    </section>
  );
};

// Enhanced Learn Hero Component
const LearnHero = () => {
  const [ref, isInView] = useInView({ once: true, threshold: 0.2 });

  return (
    <section
      ref={ref}
      className="relative min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-orange-50 via-yellow-50 to-green-50 overflow-hidden px-4"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 sm:top-20 left-4 sm:left-10 w-16 sm:w-32 h-16 sm:h-32 bg-orange-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-4 sm:right-10 w-20 sm:w-40 h-20 sm:h-40 bg-green-200 rounded-full opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/4 sm:left-1/3 w-12 sm:w-24 h-12 sm:h-24 bg-yellow-200 rounded-full opacity-30 animate-bounce"></div>
      </div>

      <div className="relative z-10 text-center max-w-6xl w-full">
        <div className={`transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
          <div className="inline-flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-orange-500 to-green-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-6 sm:mb-8 shadow-lg text-sm sm:text-base">
            <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="font-semibold">Skill Development Program</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight mb-4 sm:mb-6 px-2">
            Learn Skills to{" "}
            <span className="bg-gradient-to-r from-orange-500 via-yellow-500 to-green-500 bg-clip-text text-transparent">
              Drive Your Global Career
            </span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto mb-8 sm:mb-10 leading-relaxed px-4">
            Our comprehensive Learn program equips you with in-demand technical
            and soft skills needed for a successful international driving career
            — from training to transition.
          </p>

          <div className="flex flex-col gap-4 justify-center mb-8 sm:mb-12 px-4">
            <button className="bg-gradient-to-r from-orange-500 to-green-500 text-white px-6 sm:px-10 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 w-full sm:w-auto">
              <Play className="w-5 h-5" />
              Start Learning Journey
            </button>
            <button className="border-2 border-orange-500 text-orange-600 px-6 sm:px-10 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:bg-orange-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-3 w-full sm:w-auto">
              <Download className="w-5 h-5" />
              Download Curriculum
            </button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto px-4">
            {[
              { icon: Users, number: "1000+", label: "Students Trained" },
              { icon: Globe, number: "15+", label: "Countries Covered" },
              { icon: Star, number: "98%", label: "Success Rate" },
            ].map((stat, index) => (
              <div
                key={index}
                className={`bg-white/80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg border border-orange-100 transition-all duration-700`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <stat.icon className="w-6 sm:w-8 h-6 sm:h-8 text-orange-500 mx-auto mb-2 sm:mb-3" />
                <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium text-sm sm:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Enhanced Technical Training Component
const TechnicalTraining = () => {
  const modules = [
    {
      icon: Car,
      title: "Basic to Advanced Driving Techniques",
      description:
        "Master fundamental to expert-level driving skills for various vehicle types and road conditions.",
      features: [
        "Defensive driving strategies",
        "Vehicle control mastery",
        "Advanced maneuvering",
        "Safety protocols",
      ],
      duration: "8 weeks",
      level: "Beginner to Advanced",
    },
    {
      icon: AlertTriangle,
      title: "Hazardous Material Transport (ADR)",
      description:
        "Comprehensive training for safe transport of dangerous goods according to international ADR standards.",
      features: [
        "ADR certification",
        "Safety procedures",
        "Emergency protocols",
        "Documentation requirements",
      ],
      duration: "6 weeks",
      level: "Intermediate",
    },
    {
      icon: Navigation,
      title: "Left-Hand Driving Mastery",
      description:
        "Specialized training for countries with left-hand traffic systems like the UK and Australia.",
      features: [
        "Traffic adaptation",
        "Road positioning",
        "Roundabout navigation",
        "Country-specific rules",
      ],
      duration: "4 weeks",
      level: "Intermediate",
    },
    {
      icon: Mountain,
      title: "Terrain Mastery",
      description:
        "Learn to navigate challenging terrains including mountains, highways, and urban environments.",
      features: [
        "Mountain driving",
        "Highway navigation",
        "Urban maneuvering",
        "Weather adaptation",
      ],
      duration: "5 weeks",
      level: "Advanced",
    },
  ];

  const [ref, isInView] = useInView({ once: true, threshold: 0.1 });

  return (
    <SectionWrapper className="bg-gray-50" id="technical-training">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-4 sm:mb-6 text-sm sm:text-base">
            <Truck className="w-4 sm:w-5 h-4 sm:h-5" />
            <span className="font-semibold">Technical Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Technical Training Modules
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Build your technical foundation with comprehensive driving modules
            designed for international standards and certifications.
          </p>
        </div>

        <div ref={ref} className="grid gap-6 sm:gap-8">
          {modules.map((module, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-4 sm:p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-700 border border-gray-100 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                <div className="bg-gradient-to-r from-orange-400 to-orange-500 p-3 sm:p-4 rounded-xl shadow-lg flex-shrink-0">
                  <module.icon className="w-6 sm:w-8 h-6 sm:h-8 text-white" />
                </div>
                <div className="flex-1 w-full">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs sm:text-sm font-medium w-fit">
                      {module.level}
                    </span>
                    <span className="flex items-center gap-1 text-gray-500 text-xs sm:text-sm">
                      <Clock className="w-3 sm:w-4 h-3 sm:h-4" />
                      {module.duration}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                    {module.title}
                  </h3>
                  <p className="text-gray-600 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                    {module.description}
                  </p>
                  <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                    {module.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-3 text-gray-700 text-sm sm:text-base"
                      >
                        <CheckCircle className="w-4 sm:w-5 h-4 sm:h-5 text-green-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white py-2 sm:py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-sm sm:text-base">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

// Enhanced Language and Communication Component
const LanguageCommunication = () => {
  const languages = [
    {
      icon: Globe,
      title: "English for Professionals (IELTS)",
      description:
        "Achieve professional English proficiency with IELTS certification for global opportunities.",
      level: "Professional Level",
      duration: "12 weeks",
      certification: "IELTS Certified",
      color: "blue",
    },
    {
      icon: Languages,
      title: "German A1 & B2 Certification",
      description:
        "Master German language skills from basic to intermediate level for European driving careers.",
      level: "A1 to B2 Levels",
      duration: "16 weeks",
      certification: "Goethe Certified",
      color: "red",
    },
    {
      icon: MessageCircle,
      title: "Spanish Basics + Transport Terms",
      description:
        "Learn essential Spanish communication skills with specialized transport terminology.",
      level: "Basic + Specialized",
      duration: "8 weeks",
      certification: "DELE Prep",
      color: "yellow",
    },
  ];

  const colorClasses = {
    blue: {
      bg: "bg-blue-50",
      text: "text-blue-700",
      gradient: "from-blue-500 to-blue-600",
      border: "border-blue-200",
    },
    red: {
      bg: "bg-red-50",
      text: "text-red-700",
      gradient: "from-red-500 to-red-600",
      border: "border-red-200",
    },
    yellow: {
      bg: "bg-yellow-50",
      text: "text-yellow-700",
      gradient: "from-yellow-500 to-orange-500",
      border: "border-yellow-200",
    },
  };

  const [ref, isInView] = useInView({ once: true, threshold: 0.1 });

  return (
    <SectionWrapper className="bg-white" id="language-training">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-4 sm:mb-6 text-sm sm:text-base">
            <Languages className="w-4 sm:w-5 h-4 sm:h-5" />
            <span className="font-semibold">Global Communication</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Language & Communication
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Break language barriers and communicate confidently in international
            markets with certified language programs.
          </p>
        </div>

        <div ref={ref} className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {languages.map((lang, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-6 sm:p-8 shadow-lg border-2 ${colorClasses[lang.color].border
                } hover:shadow-2xl transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
                }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div
                className={`${colorClasses[lang.color].bg
                  } w-16 sm:w-20 h-16 sm:h-20 rounded-full flex items-center justify-center mb-4 sm:mb-6 mx-auto`}
              >
                <lang.icon
                  className={`w-8 sm:w-10 h-8 sm:h-10 ${colorClasses[lang.color].text}`}
                />
              </div>

              <div className="text-center mb-4 sm:mb-6">
                <div
                  className={`inline-block px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-bold mb-2 sm:mb-3 ${colorClasses[lang.color].bg
                    } ${colorClasses[lang.color].text}`}
                >
                  {lang.level}
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 sm:w-4 h-3 sm:h-4" />
                    {lang.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Award className="w-3 sm:w-4 h-3 sm:h-4" />
                    {lang.certification}
                  </span>
                </div>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4 text-center">
                {lang.title}
              </h3>
              <p className="text-gray-600 mb-6 sm:mb-8 text-center leading-relaxed text-sm sm:text-base">
                {lang.description}
              </p>

              <button
                className={`w-full py-3 sm:py-4 px-4 sm:px-6 rounded-xl font-bold text-white bg-gradient-to-r ${colorClasses[lang.color].gradient
                  } hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-sm sm:text-base`}
              >
                Enroll Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

// Enhanced Behavioral Skills Component
const BehavioralSkills = () => {
  const skills = [
    {
      icon: Users,
      title: "Professional Conduct and Work Ethics",
      description:
        "Develop the professional standards expected in international work environments.",
      benefits: [
        "Workplace professionalism",
        "Cultural sensitivity",
        "Time management",
        "Team collaboration",
      ],
      highlight: "Foundation of Success",
      color: "orange",
    },
    {
      icon: Heart,
      title: "Cultural Adaptability Training",
      description:
        "Learn to adapt and thrive in diverse cultural environments across different countries.",
      benefits: [
        "Cross-cultural communication",
        "Adaptation strategies",
        "Cultural awareness",
        "Respectful interaction",
      ],
      highlight: "Global Mindset",
      color: "yellow",
    },
    {
      icon: Target,
      title: "Interview Preparation",
      description:
        "Master the art of interviews and presentations to secure your dream international position.",
      benefits: [
        "Interview techniques",
        "Resume optimization",
        "Confidence building",
        "Mock interviews",
      ],
      highlight: "Career Acceleration",
      color: "green",
    },
  ];

  const [ref, isInView] = useInView({ once: true, threshold: 0.1 });

  return (
    <SectionWrapper
      className="bg-gradient-to-br from-orange-50 via-yellow-50 to-green-50"
      id="soft-skills"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-4 sm:mb-6 text-sm sm:text-base">
            <Heart className="w-4 sm:w-5 h-4 sm:h-5" />
            <span className="font-semibold">Personal Development</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Behavioral & Soft Skills
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Develop the interpersonal skills that make you stand out in global
            markets and build lasting professional relationships.
          </p>
        </div>

        <div ref={ref} className="space-y-8 sm:space-y-12">
          {skills.map((skill, index) => (
            <div
              key={index}
              className={`flex flex-col gap-6 sm:gap-8 lg:gap-12 transition-all duration-1000 ${isInView ? 'opacity-100 translate-x-0' : `opacity-0 ${index % 2 === 0 ? '-translate-x-16' : 'translate-x-16'}`
                }`}
              style={{ transitionDelay: `${index * 300}ms` }}
            >
              <div className="lg:flex lg:items-center lg:gap-12">
                <div className={`lg:w-1/2 ${index % 2 === 1 ? 'lg:order-2' : ''} mb-6 lg:mb-0`}>
                  <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl border border-gray-100">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
                      <div className="bg-gradient-to-r from-orange-500 to-green-500 p-3 sm:p-4 rounded-xl shadow-lg flex-shrink-0">
                        <skill.icon className="w-6 sm:w-8 h-6 sm:h-8 text-white" />
                      </div>
                      <div>
                        <span className="bg-gradient-to-r from-orange-400 to-yellow-400 text-white px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-bold">
                          {skill.highlight}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-2">
                          {skill.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-gray-600 text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
                      {skill.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      {skill.benefits.map((benefit, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                        >
                          <CheckCircle className="w-4 sm:w-5 h-4 sm:h-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700 font-medium text-sm sm:text-base">
                            {benefit}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className={`lg:w-1/2 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="bg-gradient-to-br from-orange-600 via-yellow-600 to-green-600 rounded-3xl p-6 sm:p-8 lg:p-10 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-white/10 rounded-full -mr-12 sm:-mr-16 -mt-12 sm:-mt-16"></div>
                    <div className="absolute bottom-0 left-0 w-16 sm:w-24 h-16 sm:h-24 bg-white/10 rounded-full -ml-8 sm:-ml-12 -mb-8 sm:-mb-12"></div>

                    <div className="relative z-10">
                      <div className="text-5xl sm:text-7xl font-bold opacity-20 mb-4 sm:mb-6">
                        0{index + 1}
                      </div>
                      <h4 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
                        Why This Matters
                      </h4>
                      <p className="text-orange-100 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
                        {index === 0 &&
                          "Professional conduct is the foundation of success in international careers. Employers worldwide value reliability, integrity, and professional behavior above all else."}
                        {index === 1 &&
                          "Cultural adaptability sets you apart in global markets. Understanding and respecting different cultures makes you a valuable international professional and opens doors to opportunities."}
                        {index === 2 &&
                          "Strong interview skills are your gateway to opportunities. Confidence, preparation, and presentation are key to landing your dream international position and advancing your career."}
                      </p>
                      <div>
                        <button className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-white/30 transition-all duration-300 text-sm sm:text-base">
                          Start Module
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

// Enhanced Goal Section Component
const GoalSection = () => {
  const [ref, isInView] = useInView({ once: true, threshold: 0.1 });

  return (
    <SectionWrapper
      className="bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50"
      id="our-goal"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Container */}
        <div
          ref={ref}
          className={`bg-white/30 backdrop-blur-2xl rounded-3xl p-6 sm:p-10 lg:p-14 border border-white/40 shadow-2xl transition-all duration-1000 ${isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
        >
          {/* Label */}
          <div
            className={`inline-flex items-center gap-2 sm:gap-3 bg-white/60 text-purple-700 px-4 sm:px-6 py-2 rounded-full mb-6 sm:mb-8 text-xs sm:text-sm font-semibold shadow-sm transition-all duration-700 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
              }`}
          >
            <Target className="w-4 sm:w-5 h-4 sm:h-5" />
            <span>Our Mission</span>
          </div>

          {/* Heading */}
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-800 mb-4 sm:mb-6 transition-all duration-700 delay-400 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
          >
            Our Goal
          </h2>

          {/* Highlighted Text */}
          <p
            className={`text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 font-medium mb-8 sm:mb-10 leading-relaxed max-w-3xl mx-auto transition-all duration-700 delay-600 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
          >
            To ensure that you're not just a driver — but a{" "}
            <span
              className={`inline-block bg-white text-purple-600 px-3 sm:px-4 py-1 sm:py-2 rounded-xl font-semibold shadow-md whitespace-nowrap transition-all duration-700 delay-800 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
            >
              Global Mobility Professional
            </span>
          </p>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: GraduationCap,
                number: "100+",
                label: "Skills Covered",
                description: "Comprehensive curriculum",
              },
              {
                icon: MapPin,
                number: "50+",
                label: "Countries Supported",
                description: "Global opportunities",
              },
              {
                icon: TrendingUp,
                number: "95%",
                label: "Success Rate",
                description: "Proven track record",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className={`bg-white/60 backdrop-blur-xl rounded-xl p-4 sm:p-6 lg:p-8 shadow-md border border-white/40 hover:shadow-xl transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                style={{ transitionDelay: `${700 + index * 200}ms` }}
              >
                <stat.icon className="w-8 sm:w-10 h-8 sm:h-10 text-purple-500 mx-auto mb-2 sm:mb-3" />
                <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
                  {stat.number}
                </div>
                <div className="text-gray-700 font-semibold text-sm sm:text-base">{stat.label}</div>
                <div className="text-gray-500 text-xs sm:text-sm mt-1">
                  {stat.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

// Enhanced Call to Action Component
const CallToAction = () => {
  const [ref, isInView] = useInView({ once: true, threshold: 0.1 });

  return (
    <SectionWrapper className="bg-gray-900" id="get-started">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-6 sm:mb-8 text-sm sm:text-base">
            <Star className="w-4 sm:w-5 h-4 sm:h-5" />
            <span className="font-semibold">Join the Journey</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 sm:mb-8 px-4">
            Ready to Start Your Global Journey?
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-4">
            Join thousands of professionals who have transformed their careers
            through our comprehensive learning program. Your international
            driving career starts here.
          </p>

          <div className="flex flex-col gap-4 sm:gap-6 justify-center mb-8 sm:mb-12 px-4">
            <button className="bg-gradient-to-r from-orange-500 to-green-500 text-white px-6 sm:px-10 py-4 sm:py-5 rounded-xl font-bold text-base sm:text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 w-full sm:w-auto">
              Start Learning Today
              <ArrowRight className="w-5 sm:w-6 h-5 sm:h-6" />
            </button>
            <button className="border-2 border-white/30 text-white px-6 sm:px-10 py-4 sm:py-5 rounded-xl font-bold text-base sm:text-lg hover:bg-white hover:text-gray-900 transition-all duration-300 flex items-center justify-center gap-3 w-full sm:w-auto">
              <Download className="w-4 sm:w-5 h-4 sm:h-5" />
              Download Curriculum
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-8 opacity-60">
            <div className="flex items-center gap-2 text-gray-400 text-sm sm:text-base">
              <Shield className="w-4 sm:w-5 h-4 sm:h-5" />
              <span>Certified Programs</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-sm sm:text-base">
              <Award className="w-4 sm:w-5 h-4 sm:h-5" />
              <span>Industry Recognized</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-sm sm:text-base">
              <Users className="w-4 sm:w-5 h-4 sm:h-5" />
              <span>1000+ Success Stories</span>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

// Main Learn Page Component
const LearnPage = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <LearnHero />
      <TechnicalTraining />
      <LanguageCommunication />
      <BehavioralSkills />
      <GoalSection />
      <CallToAction />
    </div>
  );
};

export default LearnPage;