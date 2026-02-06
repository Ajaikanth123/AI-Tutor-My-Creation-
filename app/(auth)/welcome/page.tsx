"use client";

import { useEffect, useState } from "react";

import { BookOpen, Brain, Lightbulb, Sparkles, Stars, Target, Wand2, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

import { Button } from "@/components/ui/button";
import { SriShanmughaLogo } from "@/components/sri-shanmugha-logo";

const WelcomePage = () => {
  const router = useRouter();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [userDetails, setUserDetails] = useState<any>(null);
  const [showContent, setShowContent] = useState(false);

  const welcomeSteps = [
    {
      icon: <Sparkles className="h-12 w-12 text-yellow-400" />,
      title: "✨ Welcome to AI Tutor!",
      description: "Your magical learning companion is ready",
      color: "from-yellow-400 to-orange-400"
    },
    {
      icon: <Brain className="h-12 w-12 text-purple-400" />,
      title: "🧠 Personalized Learning",
      description: "AI-powered lessons tailored just for you",
      color: "from-purple-400 to-pink-400"
    },
    {
      icon: <Target className="h-12 w-12 text-blue-400" />,
      title: "🎯 Smart Progress Tracking",
      description: "Watch your knowledge grow with every lesson",
      color: "from-blue-400 to-indigo-400"
    },
    {
      icon: <Zap className="h-12 w-12 text-green-400" />,
      title: "⚡ Interactive Challenges",
      description: "Engaging quizzes and real-time feedback",
      color: "from-green-400 to-emerald-400"
    }
  ];

  useEffect(() => {
    // Get user details from localStorage
    const details = localStorage.getItem("userDetails");
    if (details) {
      setUserDetails(JSON.parse(details));
    }

    // Show loading animation first
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (showContent) {
      const interval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev < welcomeSteps.length - 1) {
            return prev + 1;
          }
          clearInterval(interval);
          return prev;
        });
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [showContent, welcomeSteps.length]);

  const handleGetStarted = () => {
    // Redirect to House Sorting app with user ID
    const userId = user?.uid || localStorage.getItem("firebaseUserId");
    if (userId) {
      window.location.href = `http://localhost:3000?userId=${userId}`;
    } else {
      // Fallback if no user ID
      router.push("/learn");
    }
  };

  if (!showContent) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        <div className="text-center">
          {/* Loading Animation */}
          <div className="relative mb-8">
            <div className="h-32 w-32 mx-auto relative">
              <div className="absolute inset-0 rounded-full border-4 border-purple-300/30"></div>
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-purple-400 animate-spin"></div>
              <div className="absolute inset-2 rounded-full border-4 border-transparent border-t-blue-400 animate-spin animate-reverse"></div>
              <div className="absolute inset-4 rounded-full border-4 border-transparent border-t-indigo-400 animate-spin"></div>

              {/* Center logo */}
              <div className="absolute inset-0 flex items-center justify-center">
                <SriShanmughaLogo size="md" variant="icon-only" className="animate-pulse" />
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white mb-4">
            🌟 Preparing your Sri Shanmugha AI experience...
          </h2>
          <div className="flex items-center justify-center gap-1">
            <div className="h-2 w-2 bg-purple-400 rounded-full animate-bounce"></div>
            <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce delay-100"></div>
            <div className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce delay-200"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 p-4">
      <div className="relative flex w-full max-w-2xl flex-col items-center justify-center space-y-8 overflow-hidden rounded-3xl border-2 border-purple-200 bg-gradient-to-br from-white/90 via-purple-50/60 to-blue-50/60 p-12 shadow-2xl backdrop-blur-sm">
        {/* Magical Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-8 -left-8 h-32 w-32 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 opacity-20 blur-2xl animate-pulse"></div>
          <div className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-gradient-to-r from-blue-400 to-indigo-400 opacity-20 blur-2xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/3 left-1/4 h-24 w-24 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 opacity-15 blur-xl animate-pulse delay-500"></div>
          <div className="absolute bottom-1/3 right-1/4 h-20 w-20 rounded-full bg-gradient-to-r from-green-400 to-emerald-400 opacity-15 blur-xl animate-pulse delay-700"></div>
        </div>

        {/* Floating Icons */}
        <div className="absolute inset-0 pointer-events-none">
          <Sparkles className="absolute top-12 left-12 h-5 w-5 text-purple-400 animate-bounce delay-300" />
          <Stars className="absolute top-20 right-16 h-4 w-4 text-blue-400 animate-bounce delay-700" />
          <Wand2 className="absolute bottom-24 left-16 h-5 w-5 text-indigo-400 animate-bounce delay-1000" />
          <BookOpen className="absolute bottom-32 right-12 h-4 w-4 text-pink-400 animate-bounce delay-500" />
          <Lightbulb className="absolute top-1/2 left-8 h-4 w-4 text-yellow-400 animate-bounce delay-200" />
          <Target className="absolute top-1/2 right-8 h-4 w-4 text-green-400 animate-bounce delay-800" />
        </div>

        {/* Header */}
        <div className="relative z-10 text-center">
          <div className="flex justify-center mb-6">
            <SriShanmughaLogo size="xl" showText={true} />
          </div>
          <p className="text-sm text-blue-500 font-medium mb-6">AI-Powered Learning Experience</p>

          {userDetails && (
            <div className="mb-8 p-4 rounded-2xl bg-gradient-to-r from-purple-100/50 to-blue-100/50 border border-purple-200">
              <h3 className="text-lg font-semibold text-slate-700 mb-2">
                Hello, {userDetails.name}! 👋
              </h3>
              <p className="text-sm text-slate-600">
                {userDetails.year} • {userDetails.department} • {userDetails.college}
              </p>
            </div>
          )}
        </div>

        {/* Welcome Steps */}
        <div className="relative z-10 w-full max-w-md">
          <div className="space-y-6">
            {welcomeSteps.map((step, index) => (
              <div
                key={index}
                className={`transform transition-all duration-1000 ${index <= currentStep
                  ? "translate-x-0 opacity-100 scale-100"
                  : "translate-x-8 opacity-0 scale-95"
                  }`}
              >
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-purple-200 shadow-lg">
                  <div className={`p-3 rounded-full bg-gradient-to-r ${step.color} shadow-lg`}>
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-700 mb-1">{step.title}</h4>
                    <p className="text-sm text-slate-600">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Get Started Button */}
        {currentStep >= welcomeSteps.length - 1 && (
          <div className="relative z-10 w-full max-w-md">
            <Button
              onClick={handleGetStarted}
              className="w-full bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 py-4 text-white hover:from-purple-700 hover:via-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] animate-pulse"
            >
              <span className="flex items-center gap-2 text-lg font-semibold">
                <Zap className="h-5 w-5" />
                Start Your Magical Journey! ✨
              </span>
            </Button>
          </div>
        )}

        {/* Progress Indicator */}
        <div className="relative z-10 flex gap-2">
          {welcomeSteps.map((_, index) => (
            <div
              key={index}
              className={`h-2 w-8 rounded-full transition-all duration-500 ${index <= currentStep
                ? "bg-gradient-to-r from-purple-500 to-blue-500"
                : "bg-purple-200"
                }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;