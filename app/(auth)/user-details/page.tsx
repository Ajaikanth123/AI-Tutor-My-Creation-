"use client";

import { useState } from "react";

import { useAuth } from "@/contexts/AuthContext";
import { BookOpen, GraduationCap, School, Sparkles, Stars, User, Wand2 } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { SriShanmughaLogo } from "@/components/sri-shanmugha-logo";
import { cn } from "@/lib/utils";

const UserDetailsPage = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.displayName || "",
    college: "",
    department: "",
    year: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const departments = [
    "Computer Science & Engineering",
    "Information Technology",
    "Electronics & Communication",
    "Mechanical Engineering",
    "Civil Engineering",
    "Electrical Engineering",
    "Chemical Engineering",
    "Biotechnology",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "Business Administration",
    "Commerce",
    "Arts & Literature",
    "Other"
  ];

  const years = ["1st Year", "2nd Year", "3rd Year", "4th Year", "Graduate", "Post Graduate"];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.college.trim()) {
      newErrors.college = "College name is required";
    }
    if (!formData.department) {
      newErrors.department = "Please select your department";
    }
    if (!formData.year) {
      newErrors.year = "Please select your year";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // Store user details in localStorage or send to your backend
      localStorage.setItem("userDetails", JSON.stringify(formData));
      
      // Save Firebase user ID for House Sorting app integration
      if (user?.uid) {
        localStorage.setItem("firebaseUserId", user.uid);
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Redirect to welcome screen
      router.push("/welcome");
    } catch (error) {
      console.error("Error saving user details:", error);
      setErrors({ general: "Something went wrong. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 p-4">
      <div className="relative flex w-full max-w-lg flex-col items-center justify-center space-y-6 overflow-hidden rounded-2xl border-2 border-purple-200 bg-gradient-to-br from-white/80 via-purple-50/50 to-blue-50/50 p-8 shadow-2xl backdrop-blur-sm">
        {/* Magical Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 opacity-20 blur-xl animate-pulse"></div>
          <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-full bg-gradient-to-r from-blue-400 to-indigo-400 opacity-20 blur-xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 opacity-10 blur-lg animate-pulse delay-500"></div>
        </div>

        {/* Floating Icons */}
        <div className="absolute inset-0 pointer-events-none">
          <Sparkles className="absolute top-8 left-8 h-4 w-4 text-purple-400 animate-bounce delay-300" />
          <Stars className="absolute top-16 right-12 h-3 w-3 text-blue-400 animate-bounce delay-700" />
          <Wand2 className="absolute bottom-20 left-12 h-4 w-4 text-indigo-400 animate-bounce delay-1000" />
          <BookOpen className="absolute bottom-32 right-8 h-3 w-3 text-pink-400 animate-bounce delay-500" />
        </div>

        {/* Header */}
        <div className="relative z-10 text-center">
          <div className="flex justify-center mb-4">
            <SriShanmughaLogo size="lg" showText={true} />
          </div>
          <p className="text-xs text-blue-500 font-medium mb-4">AI-Powered Learning Platform</p>

          <h2 className="text-2xl font-bold bg-gradient-to-r from-slate-700 to-slate-600 bg-clip-text text-transparent">
            📚 Tell us about yourself
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Help us personalize your magical learning experience
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="relative z-10 w-full space-y-5">
          {/* Name */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <User className="h-4 w-4 text-purple-500" />
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleInputChange}
              className={cn(
                "w-full rounded-xl border-2 border-purple-200 bg-white/70 backdrop-blur-sm px-4 py-3 text-sm transition-all duration-300 focus:border-purple-500 focus:bg-white focus:shadow-lg focus:outline-none placeholder:text-slate-400",
                errors.name && "border-red-400 bg-red-50/50"
              )}
            />
            {errors.name && (
              <p className="text-xs text-red-500">{errors.name}</p>
            )}
          </div>

          {/* College */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <School className="h-4 w-4 text-blue-500" />
              College/University
            </label>
            <input
              type="text"
              name="college"
              placeholder="Enter your college or university name"
              value={formData.college}
              onChange={handleInputChange}
              className={cn(
                "w-full rounded-xl border-2 border-purple-200 bg-white/70 backdrop-blur-sm px-4 py-3 text-sm transition-all duration-300 focus:border-purple-500 focus:bg-white focus:shadow-lg focus:outline-none placeholder:text-slate-400",
                errors.college && "border-red-400 bg-red-50/50"
              )}
            />
            {errors.college && (
              <p className="text-xs text-red-500">{errors.college}</p>
            )}
          </div>

          {/* Department */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <BookOpen className="h-4 w-4 text-indigo-500" />
              Department/Field of Study
            </label>
            <select
              name="department"
              value={formData.department}
              onChange={handleInputChange}
              className={cn(
                "w-full rounded-xl border-2 border-purple-200 bg-white/70 backdrop-blur-sm px-4 py-3 text-sm transition-all duration-300 focus:border-purple-500 focus:bg-white focus:shadow-lg focus:outline-none",
                errors.department && "border-red-400 bg-red-50/50"
              )}
            >
              <option value="">Select your department</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {errors.department && (
              <p className="text-xs text-red-500">{errors.department}</p>
            )}
          </div>

          {/* Year */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <GraduationCap className="h-4 w-4 text-green-500" />
              Academic Year
            </label>
            <select
              name="year"
              value={formData.year}
              onChange={handleInputChange}
              className={cn(
                "w-full rounded-xl border-2 border-purple-200 bg-white/70 backdrop-blur-sm px-4 py-3 text-sm transition-all duration-300 focus:border-purple-500 focus:bg-white focus:shadow-lg focus:outline-none",
                errors.year && "border-red-400 bg-red-50/50"
              )}
            >
              <option value="">Select your year</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            {errors.year && (
              <p className="text-xs text-red-500">{errors.year}</p>
            )}
          </div>

          {/* General error */}
          {errors.general && (
            <div className="rounded-xl bg-red-50/80 backdrop-blur-sm border border-red-200 p-3">
              <p className="text-sm text-red-600">{errors.general}</p>
            </div>
          )}

          {/* Submit button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 py-3 text-white hover:from-purple-700 hover:via-blue-700 hover:to-indigo-700 disabled:opacity-50 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                Creating your profile...
              </div>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Continue to AI Tutor
              </span>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default UserDetailsPage;