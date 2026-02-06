import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800 bg-clip-text text-transparent mb-4">
            ✨ Sri Shanmugha AI Tutor Demo
          </h1>
          <p className="text-lg text-slate-600">
            Experience the magical onboarding flow for Sri Shanmugha Educational Institutions!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Phase 1: Auth Page */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl border-2 border-purple-200 p-6 shadow-xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌟</span>
              </div>
              <h3 className="text-xl font-bold text-slate-700 mb-2">
                Phase 1: Login/Signup
              </h3>
              <p className="text-sm text-slate-600">
                Magical authentication with glassmorphism effects and floating animations
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="text-xs text-slate-500 space-y-1">
                <p>✨ Magical gradient backgrounds</p>
                <p>🎭 Glassmorphism design</p>
                <p>🌈 Floating sparkles & icons</p>
                <p>🔄 Toggle between login/signup</p>
                <p>👁️ Password visibility toggle</p>
              </div>
              
              <Link href="/auth" className="block">
                <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                  View Auth Page
                </Button>
              </Link>
            </div>
          </div>

          {/* Phase 2: User Details */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl border-2 border-blue-200 p-6 shadow-xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-xl font-bold text-slate-700 mb-2">
                Phase 2: User Details
              </h3>
              <p className="text-sm text-slate-600">
                Collect user information with beautiful form design and validation
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="text-xs text-slate-500 space-y-1">
                <p>👤 Name collection</p>
                <p>🏫 College/University</p>
                <p>📖 Department selection</p>
                <p>🎓 Academic year</p>
                <p>✅ Form validation</p>
              </div>
              
              <Link href="/user-details" className="block">
                <Button className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600">
                  View Details Form
                </Button>
              </Link>
            </div>
          </div>

          {/* Phase 3: Welcome Screen */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl border-2 border-green-200 p-6 shadow-xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎉</span>
              </div>
              <h3 className="text-xl font-bold text-slate-700 mb-2">
                Phase 3: Welcome Screen
              </h3>
              <p className="text-sm text-slate-600">
                Animated welcome experience with feature showcase
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="text-xs text-slate-500 space-y-1">
                <p>⏳ Loading animation</p>
                <p>📋 Step-by-step intro</p>
                <p>🎯 Feature highlights</p>
                <p>👋 Personalized welcome</p>
                <p>🚀 Call-to-action</p>
              </div>
              
              <Link href="/welcome" className="block">
                <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600">
                  View Welcome Screen
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-12 bg-white/40 backdrop-blur-sm rounded-2xl border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-700 mb-4">
            🎯 How to Experience the Full Flow:
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-slate-600 mb-2">Option 1: New User Flow</h4>
              <ol className="text-sm text-slate-600 space-y-1 list-decimal list-inside">
                <li>Log out from your current account</li>
                <li>Go to the homepage and click "✨ Start Your Magical Journey"</li>
                <li>Create a new account (signup mode)</li>
                <li>Fill in the user details form</li>
                <li>Experience the welcome screen</li>
              </ol>
            </div>
            <div>
              <h4 className="font-medium text-slate-600 mb-2">Option 2: Direct Access</h4>
              <ol className="text-sm text-slate-600 space-y-1 list-decimal list-inside">
                <li>Click the buttons above to view each page individually</li>
                <li>See the magical designs and animations</li>
                <li>Note: Some functionality requires authentication</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Back to App */}
        <div className="text-center mt-8">
          <Link href="/learn">
            <Button variant="ghost" className="text-slate-600 hover:text-slate-800">
              ← Back to Main App
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}