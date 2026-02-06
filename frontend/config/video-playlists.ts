/**
 * VIDEO CONTENT MANAGEMENT SYSTEM (CMS)
 * 
 * This file contains all video playlists for C Programming course.
 * Videos are organized by lesson ID and will play only in C Programming.
 */

export type VideoItem = {
  id: string;
  title: string;
  duration?: string;
};

export type VideoPlaylist = {
  lessonId: number | string;
  lessonName: string;
  courseName: string;
  videos: VideoItem[];
};

/**
 * C PROGRAMMING VIDEO PLAYLISTS
 * Lesson IDs: 836-860 (5 units × 5 lessons)
 */
export const VIDEO_PLAYLISTS: VideoPlaylist[] = [
  // ============================================
  // UNIT 1 - PROBLEM SOLVING TECHNIQUES
  // Lessons 836-840
  // ============================================
  // Support for BOTH old and new lesson IDs
  {
    lessonId: 836,
    lessonName: "Unit 1 - Lesson 1",
    courseName: "C Programming",
    videos: [
      { id: "hrXRRL2IfyY", title: "Problem Solving: Algorithm, Pseudo-code & Flowchart" },
      { id: "eSYeHlwDCNA", title: "Problem Solving: Sequential, Decisions & Loops" },
      { id: "21l11_9Osd0", title: "C Programming Complete Tutorial" }
    ]
  },
  {
    lessonId: 1136,
    lessonName: "Unit 1 - Lesson 1",
    courseName: "C Programming",
    videos: [
      { id: "hrXRRL2IfyY", title: "Problem Solving: Algorithm, Pseudo-code & Flowchart" },
      { id: "eSYeHlwDCNA", title: "Problem Solving: Sequential, Decisions & Loops" },
      { id: "21l11_9Osd0", title: "C Programming Complete Tutorial" }
    ]
  },
  {
    lessonId: 837,
    lessonName: "Unit 1 - Lesson 2",
    courseName: "C Programming",
    videos: [
      { id: "URZYJlO3tbE", title: "C Programming Tutorial - Part 1" },
      { id: "TQx74C27Vu4", title: "C Programming Tutorial - Part 2" }
    ]
  },
  {
    lessonId: 838,
    lessonName: "Unit 1 - Lesson 3",
    courseName: "C Programming",
    videos: [
      { id: "yJmQeNfZ1mw", title: "C Programming Concepts - Part 1" },
      { id: "JAbBI4UwwX4", title: "C Programming Concepts - Part 2" },
      { id: "fO4FwJOShdc", title: "C Programming Concepts - Part 3" }
    ]
  },
  {
    lessonId: 839,
    lessonName: "Unit 1 - Lesson 4",
    courseName: "C Programming",
    videos: [
      { id: "GbDxpTCYPY8", title: "Programming Techniques - Part 1" },
      { id: "IaI1yg-aFHE", title: "Programming Techniques - Part 2" },
      { id: "8H9G621pQq0", title: "Programming Techniques - Part 3" }
    ]
  },
  {
    lessonId: 840,
    lessonName: "Unit 1 - Lesson 5",
    courseName: "C Programming",
    videos: [
      { id: "nuUEHZ4jCPQ", title: "Practice Examples - Part 1" },
      { id: "c64gyLEobJk", title: "Practice Examples - Part 2" }
    ]
  },

  // ============================================
  // UNIT 2 - DATA TYPES & OPERATORS
  // Lessons 841-845
  // ============================================
  {
    lessonId: 841,
    lessonName: "Unit 2 - Lesson 1",
    courseName: "C Programming",
    videos: [
      { id: "0vzA1rm9CS8", title: "Data Types - Part 1" },
      { id: "kfZEZj1IOBE", title: "Data Types - Part 2" }
    ]
  },
  {
    lessonId: 842,
    lessonName: "Unit 2 - Lesson 2",
    courseName: "C Programming",
    videos: [
      { id: "obJcPlAtGVM", title: "Operators - Part 1" },
      { id: "ZfYT3tvsZ34", title: "Operators - Part 2" }
    ]
  },
  {
    lessonId: 843,
    lessonName: "Unit 2 - Lesson 3",
    courseName: "C Programming",
    videos: [
      { id: "HyDE7T6YPsU", title: "Expressions - Part 1" },
      { id: "J1aQ9JN4vZY", title: "Expressions - Part 2" }
    ]
  },
  {
    lessonId: 844,
    lessonName: "Unit 2 - Lesson 4",
    courseName: "C Programming",
    videos: [
      { id: "cnfRyvo41Bs", title: "Type Conversion" }
    ]
  },
  {
    lessonId: 845,
    lessonName: "Unit 2 - Lesson 5",
    courseName: "C Programming",
    videos: [
      { id: "o5Ek57N-6sU", title: "Practice Examples" }
    ]
  },

  // ============================================
  // UNIT 3 - CONTROL STRUCTURES
  // Lessons 846-850
  // ============================================
  {
    lessonId: 846,
    lessonName: "Unit 3 - Lesson 1",
    courseName: "C Programming",
    videos: [
      { id: "f2i0CnUOniA", title: "If-Else Statements" },
      { id: "vc9A6HdrTz4", title: "Switch Statements" },
      { id: "gF7wjwM9Jjs", title: "Nested Conditions" }
    ]
  },
  {
    lessonId: 847,
    lessonName: "Unit 3 - Lesson 2",
    courseName: "C Programming",
    videos: [
      { id: "HEiPxjVR8CU", title: "For Loop" },
      { id: "xnY247NB6_g", title: "While Loop" }
    ]
  },
  {
    lessonId: 848,
    lessonName: "Unit 3 - Lesson 3",
    courseName: "C Programming",
    videos: [
      { id: "kepBmgvWNDw", title: "Do-While Loop" },
      { id: "xlt_bEqfnxg", title: "Nested Loops" },
      { id: "_ksEK98z9ZA", title: "Loop Control" }
    ]
  },
  {
    lessonId: 849,
    lessonName: "Unit 3 - Lesson 4",
    courseName: "C Programming",
    videos: [
      { id: "ibj_AKOxpHo", title: "Break Statement" },
      { id: "9b4Bc0XjygA", title: "Continue Statement" }
    ]
  },
  {
    lessonId: 850,
    lessonName: "Unit 3 - Lesson 5",
    courseName: "C Programming",
    videos: [
      { id: "lmmrbwtvR8E", title: "Control Structures Practice" }
    ]
  },

  // ============================================
  // UNIT 4 - STRUCTURES & UNIONS
  // Lessons 851-855
  // 3 lessons for Structures + 2 lessons for Unions
  // ============================================
  {
    lessonId: 851,
    lessonName: "Unit 4 - Lesson 1: Structures",
    courseName: "C Programming",
    videos: [
      { id: "ZdDEvLgxQDQ", title: "Structure Basics" },
      { id: "r4rQoyJzA9s", title: "Structure Declaration" },
      { id: "lAQSB9lT6KQ", title: "Structure Initialization" }
    ]
  },
  {
    lessonId: 852,
    lessonName: "Unit 4 - Lesson 2: Structures",
    courseName: "C Programming",
    videos: [
      { id: "EGeIsvx4Wns", title: "Nested Structures" },
      { id: "hljNiu0tWmE", title: "Array of Structures" }
    ]
  },
  {
    lessonId: 853,
    lessonName: "Unit 4 - Lesson 3: Structures",
    courseName: "C Programming",
    videos: [
      { id: "f0Uw1x8albM", title: "Structure Examples" },
      { id: "7RNesIP9Ot0", title: "Structure Applications" }
    ]
  },
  {
    lessonId: 854,
    lessonName: "Unit 4 - Lesson 4: Unions",
    courseName: "C Programming",
    videos: [
      { id: "PyZcmU1luK0", title: "Union Basics" },
      { id: "_xreoo90sqs", title: "Union vs Structure" }
    ]
  },
  {
    lessonId: 855,
    lessonName: "Unit 4 - Lesson 5: Unions",
    courseName: "C Programming",
    videos: [
      { id: "Gpd5OKlb1gw", title: "Union Examples" },
      { id: "gIlrdq5OnWc", title: "Union Applications" }
    ]
  },

  // ============================================
  // UNIT 5 - ADVANCED TOPICS
  // Lessons 856-860
  // ============================================
  {
    lessonId: 856,
    lessonName: "Unit 5 - Lesson 1",
    courseName: "C Programming",
    videos: [
      { id: "ZIe_j8xAkU4", title: "File Operations - Part 1" },
      { id: "JgFpxB3PvH8", title: "File Operations - Part 2" }
    ]
  },
  {
    lessonId: 857,
    lessonName: "Unit 5 - Lesson 2",
    courseName: "C Programming",
    videos: [
      { id: "44SOJ9ycbm8", title: "Pointer Basics" },
      { id: "sY5VhLT5SKM", title: "Pointer Operations" }
    ]
  },
  {
    lessonId: 858,
    lessonName: "Unit 5 - Lesson 3",
    courseName: "C Programming",
    videos: [
      { id: "--TpqiKsKcE", title: "Dynamic Memory Allocation" }
    ]
  },
  {
    lessonId: 859,
    lessonName: "Unit 5 - Lesson 4",
    courseName: "C Programming",
    videos: [
      { id: "8FR9gLoAYGI", title: "Preprocessor Directives" }
    ]
  },
  {
    lessonId: 860,
    lessonName: "Unit 5 - Lesson 5",
    courseName: "C Programming",
    videos: [
      { id: "CRk7NzQdp40", title: "Complete Review & Practice" }
    ]
  },

  // ============================================
  // DUPLICATE ENTRIES FOR ALTERNATE LESSON IDs (1136-1160)
  // Supporting different database configurations
  // ============================================
  { lessonId: 1137, lessonName: "Unit 1 - Lesson 2", courseName: "C Programming", videos: [{ id: "URZYJlO3tbE", title: "C Programming Tutorial - Part 1" }, { id: "TQx74C27Vu4", title: "C Programming Tutorial - Part 2" }] },
  { lessonId: 1138, lessonName: "Unit 1 - Lesson 3", courseName: "C Programming", videos: [{ id: "yJmQeNfZ1mw", title: "C Programming Concepts - Part 1" }, { id: "JAbBI4UwwX4", title: "C Programming Concepts - Part 2" }, { id: "fO4FwJOShdc", title: "C Programming Concepts - Part 3" }] },
  { lessonId: 1139, lessonName: "Unit 1 - Lesson 4", courseName: "C Programming", videos: [{ id: "GbDxpTCYPY8", title: "Programming Techniques - Part 1" }, { id: "IaI1yg-aFHE", title: "Programming Techniques - Part 2" }, { id: "8H9G621pQq0", title: "Programming Techniques - Part 3" }] },
  { lessonId: 1140, lessonName: "Unit 1 - Lesson 5", courseName: "C Programming", videos: [{ id: "nuUEHZ4jCPQ", title: "Practice Examples - Part 1" }, { id: "c64gyLEobJk", title: "Practice Examples - Part 2" }] },
  { lessonId: 1141, lessonName: "Unit 2 - Lesson 1", courseName: "C Programming", videos: [{ id: "0vzA1rm9CS8", title: "Data Types - Part 1" }, { id: "kfZEZj1IOBE", title: "Data Types - Part 2" }] },
  { lessonId: 1142, lessonName: "Unit 2 - Lesson 2", courseName: "C Programming", videos: [{ id: "obJcPlAtGVM", title: "Operators - Part 1" }, { id: "ZfYT3tvsZ34", title: "Operators - Part 2" }] },
  { lessonId: 1143, lessonName: "Unit 2 - Lesson 3", courseName: "C Programming", videos: [{ id: "HyDE7T6YPsU", title: "Expressions - Part 1" }, { id: "J1aQ9JN4vZY", title: "Expressions - Part 2" }] },
  { lessonId: 1144, lessonName: "Unit 2 - Lesson 4", courseName: "C Programming", videos: [{ id: "cnfRyvo41Bs", title: "Type Conversion" }] },
  { lessonId: 1145, lessonName: "Unit 2 - Lesson 5", courseName: "C Programming", videos: [{ id: "o5Ek57N-6sU", title: "Practice Examples" }] },
  { lessonId: 1146, lessonName: "Unit 3 - Lesson 1", courseName: "C Programming", videos: [{ id: "f2i0CnUOniA", title: "If-Else Statements" }, { id: "vc9A6HdrTz4", title: "Switch Statements" }, { id: "gF7wjwM9Jjs", title: "Nested Conditions" }] },
  { lessonId: 1147, lessonName: "Unit 3 - Lesson 2", courseName: "C Programming", videos: [{ id: "HEiPxjVR8CU", title: "For Loop" }, { id: "xnY247NB6_g", title: "While Loop" }] },
  { lessonId: 1148, lessonName: "Unit 3 - Lesson 3", courseName: "C Programming", videos: [{ id: "kepBmgvWNDw", title: "Do-While Loop" }, { id: "xlt_bEqfnxg", title: "Nested Loops" }, { id: "_ksEK98z9ZA", title: "Loop Control" }] },
  { lessonId: 1149, lessonName: "Unit 3 - Lesson 4", courseName: "C Programming", videos: [{ id: "ibj_AKOxpHo", title: "Break Statement" }, { id: "9b4Bc0XjygA", title: "Continue Statement" }] },
  { lessonId: 1150, lessonName: "Unit 3 - Lesson 5", courseName: "C Programming", videos: [{ id: "lmmrbwtvR8E", title: "Control Structures Practice" }] },
  { lessonId: 1151, lessonName: "Unit 4 - Lesson 1: Structures", courseName: "C Programming", videos: [{ id: "ZdDEvLgxQDQ", title: "Structure Basics" }, { id: "r4rQoyJzA9s", title: "Structure Declaration" }, { id: "lAQSB9lT6KQ", title: "Structure Initialization" }] },
  { lessonId: 1152, lessonName: "Unit 4 - Lesson 2: Structures", courseName: "C Programming", videos: [{ id: "EGeIsvx4Wns", title: "Nested Structures" }, { id: "hljNiu0tWmE", title: "Array of Structures" }] },
  { lessonId: 1153, lessonName: "Unit 4 - Lesson 3: Structures", courseName: "C Programming", videos: [{ id: "f0Uw1x8albM", title: "Structure Examples" }, { id: "7RNesIP9Ot0", title: "Structure Applications" }] },
  { lessonId: 1154, lessonName: "Unit 4 - Lesson 4: Unions", courseName: "C Programming", videos: [{ id: "PyZcmU1luK0", title: "Union Basics" }, { id: "_xreoo90sqs", title: "Union vs Structure" }] },
  { lessonId: 1155, lessonName: "Unit 4 - Lesson 5: Unions", courseName: "C Programming", videos: [{ id: "Gpd5OKlb1gw", title: "Union Examples" }, { id: "gIlrdq5OnWc", title: "Union Applications" }] },
  { lessonId: 1156, lessonName: "Unit 5 - Lesson 1", courseName: "C Programming", videos: [{ id: "ZIe_j8xAkU4", title: "File Operations - Part 1" }, { id: "JgFpxB3PvH8", title: "File Operations - Part 2" }] },
  { lessonId: 1157, lessonName: "Unit 5 - Lesson 2", courseName: "C Programming", videos: [{ id: "44SOJ9ycbm8", title: "Pointer Basics" }, { id: "sY5VhLT5SKM", title: "Pointer Operations" }] },
  { lessonId: 1158, lessonName: "Unit 5 - Lesson 3", courseName: "C Programming", videos: [{ id: "--TpqiKsKcE", title: "Dynamic Memory Allocation" }] },
  { lessonId: 1159, lessonName: "Unit 5 - Lesson 4", courseName: "C Programming", videos: [{ id: "8FR9gLoAYGI", title: "Preprocessor Directives" }] },
  { lessonId: 1160, lessonName: "Unit 5 - Lesson 5", courseName: "C Programming", videos: [{ id: "CRk7NzQdp40", title: "Complete Review & Practice" }] },

  // ============================================
  // NEWEST LESSON IDs (1286-1310)
  // Supporting latest database configuration
  // ============================================
  { lessonId: 1286, lessonName: "Unit 1 - Lesson 1", courseName: "C Programming", videos: [{ id: "hrXRRL2IfyY", title: "Problem Solving: Algorithm, Pseudo-code & Flowchart" }, { id: "eSYeHlwDCNA", title: "Problem Solving: Sequential, Decisions & Loops" }, { id: "21l11_9Osd0", title: "C Programming Complete Tutorial" }] },
  { lessonId: 1287, lessonName: "Unit 1 - Lesson 2", courseName: "C Programming", videos: [{ id: "URZYJlO3tbE", title: "C Programming Tutorial - Part 1" }, { id: "TQx74C27Vu4", title: "C Programming Tutorial - Part 2" }] },
  { lessonId: 1288, lessonName: "Unit 1 - Lesson 3", courseName: "C Programming", videos: [{ id: "yJmQeNfZ1mw", title: "C Programming Concepts - Part 1" }, { id: "JAbBI4UwwX4", title: "C Programming Concepts - Part 2" }, { id: "fO4FwJOShdc", title: "C Programming Concepts - Part 3" }] },
  { lessonId: 1289, lessonName: "Unit 1 - Lesson 4", courseName: "C Programming", videos: [{ id: "GbDxpTCYPY8", title: "Programming Techniques - Part 1" }, { id: "IaI1yg-aFHE", title: "Programming Techniques - Part 2" }, { id: "8H9G621pQq0", title: "Programming Techniques - Part 3" }] },
  { lessonId: 1290, lessonName: "Unit 1 - Lesson 5", courseName: "C Programming", videos: [{ id: "nuUEHZ4jCPQ", title: "Practice Examples - Part 1" }, { id: "c64gyLEobJk", title: "Practice Examples - Part 2" }] },
  { lessonId: 1291, lessonName: "Unit 2 - Lesson 1", courseName: "C Programming", videos: [{ id: "0vzA1rm9CS8", title: "Data Types - Part 1" }, { id: "kfZEZj1IOBE", title: "Data Types - Part 2" }] },
  { lessonId: 1292, lessonName: "Unit 2 - Lesson 2", courseName: "C Programming", videos: [{ id: "obJcPlAtGVM", title: "Operators - Part 1" }, { id: "ZfYT3tvsZ34", title: "Operators - Part 2" }] },
  { lessonId: 1293, lessonName: "Unit 2 - Lesson 3", courseName: "C Programming", videos: [{ id: "HyDE7T6YPsU", title: "Expressions - Part 1" }, { id: "J1aQ9JN4vZY", title: "Expressions - Part 2" }] },
  { lessonId: 1294, lessonName: "Unit 2 - Lesson 4", courseName: "C Programming", videos: [{ id: "cnfRyvo41Bs", title: "Type Conversion" }] },
  { lessonId: 1295, lessonName: "Unit 2 - Lesson 5", courseName: "C Programming", videos: [{ id: "o5Ek57N-6sU", title: "Practice Examples" }] },
  { lessonId: 1296, lessonName: "Unit 3 - Lesson 1", courseName: "C Programming", videos: [{ id: "f2i0CnUOniA", title: "If-Else Statements" }, { id: "vc9A6HdrTz4", title: "Switch Statements" }, { id: "gF7wjwM9Jjs", title: "Nested Conditions" }] },
  { lessonId: 1297, lessonName: "Unit 3 - Lesson 2", courseName: "C Programming", videos: [{ id: "HEiPxjVR8CU", title: "For Loop" }, { id: "xnY247NB6_g", title: "While Loop" }] },
  { lessonId: 1298, lessonName: "Unit 3 - Lesson 3", courseName: "C Programming", videos: [{ id: "kepBmgvWNDw", title: "Do-While Loop" }, { id: "xlt_bEqfnxg", title: "Nested Loops" }, { id: "_ksEK98z9ZA", title: "Loop Control" }] },
  { lessonId: 1299, lessonName: "Unit 3 - Lesson 4", courseName: "C Programming", videos: [{ id: "ibj_AKOxpHo", title: "Break Statement" }, { id: "9b4Bc0XjygA", title: "Continue Statement" }] },
  { lessonId: 1300, lessonName: "Unit 3 - Lesson 5", courseName: "C Programming", videos: [{ id: "lmmrbwtvR8E", title: "Control Structures Practice" }] },
  { lessonId: 1301, lessonName: "Unit 4 - Lesson 1: Structures", courseName: "C Programming", videos: [{ id: "ZdDEvLgxQDQ", title: "Structure Basics" }, { id: "r4rQoyJzA9s", title: "Structure Declaration" }, { id: "lAQSB9lT6KQ", title: "Structure Initialization" }] },
  { lessonId: 1302, lessonName: "Unit 4 - Lesson 2: Structures", courseName: "C Programming", videos: [{ id: "EGeIsvx4Wns", title: "Nested Structures" }, { id: "hljNiu0tWmE", title: "Array of Structures" }] },
  { lessonId: 1303, lessonName: "Unit 4 - Lesson 3: Structures", courseName: "C Programming", videos: [{ id: "f0Uw1x8albM", title: "Structure Examples" }, { id: "7RNesIP9Ot0", title: "Structure Applications" }] },
  { lessonId: 1304, lessonName: "Unit 4 - Lesson 4: Unions", courseName: "C Programming", videos: [{ id: "PyZcmU1luK0", title: "Union Basics" }, { id: "_xreoo90sqs", title: "Union vs Structure" }] },
  { lessonId: 1305, lessonName: "Unit 4 - Lesson 5: Unions", courseName: "C Programming", videos: [{ id: "Gpd5OKlb1gw", title: "Union Examples" }, { id: "gIlrdq5OnWc", title: "Union Applications" }] },
  { lessonId: 1306, lessonName: "Unit 5 - Lesson 1", courseName: "C Programming", videos: [{ id: "ZIe_j8xAkU4", title: "File Operations - Part 1" }, { id: "JgFpxB3PvH8", title: "File Operations - Part 2" }] },
  { lessonId: 1307, lessonName: "Unit 5 - Lesson 2", courseName: "C Programming", videos: [{ id: "44SOJ9ycbm8", title: "Pointer Basics" }, { id: "sY5VhLT5SKM", title: "Pointer Operations" }] },
  { lessonId: 1308, lessonName: "Unit 5 - Lesson 3", courseName: "C Programming", videos: [{ id: "--TpqiKsKcE", title: "Dynamic Memory Allocation" }] },
  { lessonId: 1309, lessonName: "Unit 5 - Lesson 4", courseName: "C Programming", videos: [{ id: "8FR9gLoAYGI", title: "Preprocessor Directives" }] },
  { lessonId: 1310, lessonName: "Unit 5 - Lesson 5", courseName: "C Programming", videos: [{ id: "CRk7NzQdp40", title: "Complete Review & Practice" }] }
];

/**
 * HELPER FUNCTIONS
 */

export function getPlaylistByLessonId(lessonId: number | string): VideoItem[] {
  console.log("🔍 Looking for playlist with lesson ID:", lessonId);
  const playlist = VIDEO_PLAYLISTS.find(p => p.lessonId === lessonId);
  
  if (playlist) {
    console.log("✅ Found playlist:", playlist.lessonName, "with", playlist.videos.length, "videos");
    return playlist.videos;
  }
  
  console.warn("⚠️ No playlist found for lesson ID:", lessonId, "- using default");
  return getDefaultPlaylist();
}

export function getPlaylistInfo(lessonId: number | string): VideoPlaylist | null {
  return VIDEO_PLAYLISTS.find(p => p.lessonId === lessonId) || null;
}

export function getDefaultPlaylist(): VideoItem[] {
  return [
    { id: "hrXRRL2IfyY", title: "Default Video - Problem Solving Technique" }
  ];
}

export function getPlaylistsByCourse(courseName: string): VideoPlaylist[] {
  return VIDEO_PLAYLISTS.filter(p => p.courseName === courseName);
}

export function getAllCourses(): string[] {
  const courses = VIDEO_PLAYLISTS.map(p => p.courseName);
  return Array.from(new Set(courses));
}
