"use client";

import { useState } from "react";

import { useSignIn, useSignUp } from "@clerk/nextjs";
import { Eye, EyeOff, Loader, Sparkles, Stars, Wand2 } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { SriShanmughaLogo } from "@/components/sri-shanmugha-logo";
import { cn } from "@/lib/utils";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { signIn, setActive } = useSignIn();
  const { signUp, setActive: setActiveSignUp } = useSignUp();
  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!isLogin) {
      if (!formData.firstName) {
        newErrors.firstName = "First name is required";
      }
      if (!formData.lastName) {
        newErrors.lastName = "Last name is required";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    setErrors({});

    try {
      if (isLogin) {
        // Sign in logic
        if (!signIn) return;

        const result = await signIn.create({
          identifier: formData.email,
          password: formData.password,
        });

        if (result.status === "complete") {
          await setActive({ session: result.createdSessionId });
          router.push("/user-details");
        }
      } else {
        // Sign up logic
        if (!signUp) return;

        const result = await signUp.create({
          emailAddress: formData.email,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName,
        });

        if (result.status === "complete") {
          await setActiveSignUp({ session: result.createdSessionId });
          router.push("/user-details");
        } else if (result.status === "missing_requirements") {
          // Handle email verification if needed
          await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
          // You might want to redirect to a verification page here
        }
      }
    } catch (error: any) {
      console.error("Auth error:", error);

      // Handle specific Clerk errors
      if (error.errors) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err: any) => {
          if (err.meta?.paramName) {
            newErrors[err.meta.paramName] = err.longMessage || err.message;
          } else {
            newErrors.general = err.longMessage || err.message;
          }
        });
        setErrors(newErrors);
      } else {
        setErrors({ general: "Something went wrong. Please try again." });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setErrors({});
    setFormData({
      email: "",
      password: "",
      firstName: "",
      lastName: "",
    });
  };

  return (
    <div className="relative flex min-h-[600px] w-full max-w-md flex-col items-center justify-center space-y-6 overflow-hidden rounded-2xl border-2 border-purple-200 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 p-8 shadow-2xl">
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
        <Sparkles className="absolute bottom-32 right-8 h-3 w-3 text-pink-400 animate-bounce delay-500" />
      </div>

      {/* Logo */}
      <div className="relative z-10">
        <SriShanmughaLogo size="lg" showText={true} />
        <p className="text-xs text-blue-500 font-medium text-center mt-2">AI-Powered Learning</p>
      </div>

      {/* Title */}
      <div className="relative z-10 text-center">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-slate-700 to-slate-600 bg-clip-text text-transparent">
          {isLogin ? "✨ Welcome back, Scholar!" : "🌟 Begin Your Journey"}
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          {isLogin
            ? "Continue your magical learning adventure"
            : "Step into the world of AI-powered education"}
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="relative z-10 w-full space-y-4">
        {/* Name fields for signup */}
        {!isLogin && (
          <div className="flex gap-3">
            <div className="flex-1">
              <input
                type="text"
                name="firstName"
                placeholder="First name"
                value={formData.firstName}
                onChange={handleInputChange}
                className={cn(
                  "w-full rounded-xl border-2 border-purple-200 bg-white/70 backdrop-blur-sm px-4 py-3 text-sm transition-all duration-300 focus:border-purple-500 focus:bg-white focus:shadow-lg focus:outline-none placeholder:text-slate-400",
                  errors.firstName && "border-red-400 bg-red-50/50"
                )}
              />
              {errors.firstName && (
                <p className="mt-1 text-xs text-red-500">{errors.firstName}</p>
              )}
            </div>
            <div className="flex-1">
              <input
                type="text"
                name="lastName"
                placeholder="Last name"
                value={formData.lastName}
                onChange={handleInputChange}
                className={cn(
                  "w-full rounded-xl border-2 border-purple-200 bg-white/70 backdrop-blur-sm px-4 py-3 text-sm transition-all duration-300 focus:border-purple-500 focus:bg-white focus:shadow-lg focus:outline-none placeholder:text-slate-400",
                  errors.lastName && "border-red-400 bg-red-50/50"
                )}
              />
              {errors.lastName && (
                <p className="mt-1 text-xs text-red-500">{errors.lastName}</p>
              )}
            </div>
          </div>
        )}

        {/* Email */}
        <div>
          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={formData.email}
            onChange={handleInputChange}
            className={cn(
              "w-full rounded-xl border-2 border-purple-200 bg-white/70 backdrop-blur-sm px-4 py-3 text-sm transition-all duration-300 focus:border-purple-500 focus:bg-white focus:shadow-lg focus:outline-none placeholder:text-slate-400",
              errors.email && "border-red-400 bg-red-50/50"
            )}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-500">{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleInputChange}
            className={cn(
              "w-full rounded-xl border-2 border-purple-200 bg-white/70 backdrop-blur-sm px-4 py-3 pr-12 text-sm transition-all duration-300 focus:border-purple-500 focus:bg-white focus:shadow-lg focus:outline-none placeholder:text-slate-400",
              errors.password && "border-red-400 bg-red-50/50"
            )}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-600 transition-colors"
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
          {errors.password && (
            <p className="mt-1 text-xs text-red-500">{errors.password}</p>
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
              <Loader className="h-4 w-4 animate-spin" />
              {isLogin ? "Signing in..." : "Creating account..."}
            </div>
          ) : (
            <span>{isLogin ? "Sign in" : "Create account"}</span>
          )}
        </Button>
      </form>

      {/* Toggle mode */}
      <div className="relative z-10 text-center">
        <p className="text-sm text-slate-600">
          {isLogin ? "New to our magical realm?" : "Already part of our community?"}
          <button
            onClick={toggleMode}
            className="ml-1 font-medium bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent hover:from-purple-700 hover:to-blue-700 transition-all duration-300"
          >
            {isLogin ? "✨ Join us" : "🌟 Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;