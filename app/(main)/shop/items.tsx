"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

type ItemsProps = {
  hearts: number;
  points: number;
  hasActiveSubscription: boolean;
};

const subjects = [
  {
    id: "physics",
    title: "Physics",
    description: "Mechanics, Thermodynamics, and Modern Physics",
    icon: "⚛️",
    color: "rgba(59, 130, 246, 0.8)", // Blue
    units: []
  },
  {
    id: "chemistry",
    title: "Chemistry",
    description: "Organic, Inorganic, and Physical Chemistry",
    icon: "🧪",
    color: "rgba(34, 197, 94, 0.8)", // Green
    units: []
  },
  {
    id: "english",
    title: "Communicative English",
    description: "Grammar, Writing, and Communication Skills",
    icon: "📝",
    color: "rgba(168, 85, 247, 0.8)", // Purple
    units: []
  },
  {
    id: "cprogramming",
    title: "C Programming",
    description: "Programming fundamentals and data structures",
    icon: "💻",
    color: "rgba(219, 39, 119, 0.8)", // Pink
    units: [
      {
        id: 1,
        title: "Unit 1 - Problem Solving Techniques",
        description: "Introduction to algorithms, flowcharts, and problem-solving methods",
        file: "/materials/Unit-1.pptx",
        icon: "📘",
        size: "1.4 MB"
      },
      {
        id: 2,
        title: "Unit 2 - C Programming Basics",
        description: "Variables, data types, operators, and control structures",
        file: "/materials/Unit-2.pptx",
        icon: "📗",
        size: "498 KB"
      },
      {
        id: 3,
        title: "Unit 3 - Functions and Arrays",
        description: "Function declarations, arrays, and string manipulation",
        file: "/materials/Unit-3.pptx",
        icon: "📙",
        size: "453 KB"
      },
      {
        id: 4,
        title: "Unit 4 - Pointers and Structures",
        description: "Pointer concepts, structures, and dynamic memory allocation",
        file: "/materials/Unit-4.pptx",
        icon: "📕",
        size: "249 KB"
      },
      {
        id: 5,
        title: "Unit 5 - File Handling",
        description: "File operations, reading and writing data to files",
        file: "/materials/Unit-5.pptx",
        icon: "📔",
        size: "92 KB"
      }
    ]
  },
  {
    id: "tamil",
    title: "Tamil",
    description: "Tamil language, literature, and culture",
    icon: "🇮🇳",
    color: "rgba(249, 115, 22, 0.8)", // Orange
    units: []
  },
  {
    id: "mathematics",
    title: "Engineering Mathematics",
    description: "Calculus, Linear Algebra, and Differential Equations",
    icon: "📐",
    color: "rgba(14, 165, 233, 0.8)", // Sky Blue
    units: []
  }
];

export const Items = ({
  hearts,
  points,
  hasActiveSubscription,
}: ItemsProps) => {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  const handleDownload = (file: string, title: string) => {
    const link = document.createElement('a');
    link.href = file;
    link.download = title + '.pptx';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubjectClick = (subjectId: string) => {
    const subject = subjects.find(s => s.id === subjectId);
    if (subject && subject.units.length > 0) {
      setSelectedSubject(subjectId);
    }
  };

  const handleBack = () => {
    setSelectedSubject(null);
  };

  // Show units if a subject is selected
  if (selectedSubject) {
    const subject = subjects.find(s => s.id === selectedSubject);
    if (!subject) return null;

    return (
      <div className="w-full max-w-5xl">
        {/* Back Button */}
        <Button
          onClick={handleBack}
          className="mb-6"
          style={{
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            color: '#ffffff',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)'
          }}
        >
          ← Back to Subjects
        </Button>

        {/* Subject Header */}
        <div 
          className="mb-6 p-6 rounded-xl text-center"
          style={{
            background: `linear-gradient(135deg, ${subject.color}, rgba(168, 85, 247, 0.8))`,
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.3)'
          }}
        >
          <div className="text-5xl mb-3">{subject.icon}</div>
          <h2 
            className="text-2xl font-bold mb-2"
            style={{ color: '#FFFFFF', textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}
          >
            {subject.title}
          </h2>
          <p 
            className="text-sm"
            style={{ color: '#F3E8FF', textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
          >
            {subject.description}
          </p>
        </div>

        {/* Units List */}
        <div className="space-y-4">
          {subject.units.map((unit) => (
            <div
              key={unit.id}
              className="flex w-full items-center gap-x-4 p-6 rounded-xl transition-all hover:scale-[1.02]"
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(20px) saturate(180%)',
                WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.2)'
              }}
            >
              {/* Icon */}
              <div 
                className="flex-shrink-0 w-16 h-16 rounded-xl flex items-center justify-center text-3xl"
                style={{
                  background: 'rgba(255, 255, 255, 0.25)',
                  border: '1px solid rgba(255, 255, 255, 0.3)'
                }}
              >
                {unit.icon}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h3 
                  className="text-lg font-bold mb-1"
                  style={{ 
                    color: '#FFFFFF',
                    textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
                  }}
                >
                  {unit.title}
                </h3>
                <p 
                  className="text-sm mb-1"
                  style={{ 
                    color: '#E6D7FF',
                    textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)'
                  }}
                >
                  {unit.description}
                </p>
                <p 
                  className="text-xs"
                  style={{ 
                    color: '#D1C4E9',
                    textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)'
                  }}
                >
                  📎 PowerPoint • {unit.size}
                </p>
              </div>

              {/* Download Button */}
              <Button
                onClick={() => handleDownload(unit.file, unit.title)}
                className="flex-shrink-0"
                style={{
                  background: 'linear-gradient(135deg, rgba(219, 39, 119, 0.9), rgba(168, 85, 247, 0.9))',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  boxShadow: '0 4px 12px rgba(219, 39, 119, 0.4)',
                  color: '#ffffff',
                  textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)'
                }}
              >
                📥 Download
              </Button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Show subjects grid
  return (
    <div className="w-full max-w-6xl">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((subject) => (
          <button
            key={subject.id}
            onClick={() => handleSubjectClick(subject.id)}
            disabled={subject.units.length === 0}
            className="p-8 rounded-xl transition-all hover:scale-105 text-center"
            style={{
              background: subject.units.length > 0 
                ? `linear-gradient(135deg, ${subject.color}, rgba(168, 85, 247, 0.7))`
                : 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.2)',
              cursor: subject.units.length > 0 ? 'pointer' : 'not-allowed',
              opacity: subject.units.length > 0 ? 1 : 0.6
            }}
          >
            <div className="text-6xl mb-4">{subject.icon}</div>
            <h3 
              className="text-xl font-bold mb-2"
              style={{ 
                color: '#FFFFFF',
                textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
              }}
            >
              {subject.title}
            </h3>
            <p 
              className="text-sm mb-3"
              style={{ 
                color: '#F3E8FF',
                textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)'
              }}
            >
              {subject.description}
            </p>
            {subject.units.length > 0 ? (
              <span 
                className="text-xs font-semibold"
                style={{ 
                  color: '#FDE68A',
                  textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)'
                }}
              >
                {subject.units.length} Units Available
              </span>
            ) : (
              <span 
                className="text-xs"
                style={{ 
                  color: '#D1C4E9',
                  textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)'
                }}
              >
                Coming Soon
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
