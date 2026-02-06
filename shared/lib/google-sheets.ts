export interface GoogleSheetQuizQuestion {
    question: string;
    options: string[];
    correctAnswer: string;
}

export interface GoogleSheetContent {
    questions: GoogleSheetQuizQuestion[];
}

export async function getUnitQuizFromSheets(
    course: string,
    unit: string,
    lesson?: string,
    order?: number
): Promise<GoogleSheetContent> {
    try {
        const publishedId = process.env.GOOGLE_SHEET_PUBLISHED_ID;

        if (!publishedId) {
            console.warn("⚠️ [Google Sheets] GOOGLE_SHEET_PUBLISHED_ID not set.");
            return { questions: [] };
        }

        const csvUrl = `https://docs.google.com/spreadsheets/d/e/${publishedId}/pub?output=csv`;
        console.log(`📡 [Google Sheets] Fetching Public CSV from: ${publishedId}`);

        const response = await fetch(csvUrl);
        if (!response.ok) throw new Error(`Failed to fetch CSV: ${response.statusText}`);

        const csvText = await response.text();

        const parseCSV = (text: string) => {
            const lines = text.split(/\r?\n/);
            return lines.map(line => {
                const result = [];
                let current = '';
                let inQuotes = false;
                for (let i = 0; i < line.length; i++) {
                    const char = line[i];
                    if (char === '"') inQuotes = !inQuotes;
                    else if (char === ',' && !inQuotes) {
                        result.push(current.trim().replace(/^"(.*)"$/, '$1'));
                        current = '';
                    } else current += char;
                }
                result.push(current.trim().replace(/^"(.*)"$/, '$1'));
                return result;
            });
        };

        const rows = parseCSV(csvText).filter(r => r.length > 1);
        if (rows.length < 2) return { questions: [] };

        const headers = rows[0].map(h => h.toLowerCase().trim());
        console.log(`📊 [Google Sheets] Headers found: [${headers.join(", ")}]`);

        const getIdx = (name: string) => headers.indexOf(name.toLowerCase());

        const courseIdx = getIdx("course_name") !== -1 ? getIdx("course_name") : getIdx("course");
        const unitIdx = getIdx("unit_number") !== -1 ? getIdx("unit_number") : getIdx("unit");
        const lessonIdx = getIdx("lesson_number") !== -1 ? getIdx("lesson_number") : getIdx("lesson");
        const questionIdx = getIdx("question_text") !== -1 ? getIdx("question_text") : getIdx("question");
        const optAIdx = getIdx("option_a");
        const optBIdx = getIdx("option_b");
        const optCIdx = getIdx("option_c");
        const optDIdx = getIdx("option_d");
        const answerIdx = getIdx("correct_option") !== -1 ? getIdx("correct_option") : getIdx("correct_answer");

        const targetUnitDigit = (unit.match(/\d+/)?.[0] || unit).trim();
        const targetOrder = order?.toString();
        const targetLessonTitle = (lesson || "").trim().toLowerCase();

        const questions: GoogleSheetQuizQuestion[] = [];
        const dataRows = rows.slice(1);

        for (const row of dataRows) {
            if (!row[courseIdx] && !row[questionIdx]) continue;

            const rowCourse = (row[courseIdx] || "").trim();
            const rowUnitRaw = (row[unitIdx] || "").trim();
            const rowLessonRaw = (row[lessonIdx] || "").trim();

            // SMART COURSE MATCH
            const getKeywords = (str: string) =>
                str.toLowerCase().split(/[^a-z0-9]/).filter(w => w.length > 1 && !["the", "and", "with", "in", "of"].includes(w));

            const targetKeywords = getKeywords(course);
            const rowKeywords = getKeywords(rowCourse);
            const cMatches = targetKeywords.every(kw => rowKeywords.includes(kw)) || rowKeywords.every(kw => targetKeywords.includes(kw));

            // SMART UNIT MATCH
            const rowUnitDigit = rowUnitRaw.match(/\d+/)?.[0] || rowUnitRaw;
            const uMatches = rowUnitDigit === targetUnitDigit || rowUnitRaw.includes(targetUnitDigit);

            // SMART LESSON MATCH
            const rowLessonDigit = rowLessonRaw.match(/\d+/)?.[0] || rowLessonRaw.trim().toLowerCase();
            const lMatches = (targetOrder && rowLessonDigit === targetOrder) ||
                (targetLessonTitle && (rowLessonDigit === targetLessonTitle || targetLessonTitle.includes(rowLessonDigit)));

            if (!cMatches || !uMatches || !lMatches) {
                if (rowCourse || rowUnitRaw || rowLessonRaw) {
                    console.log(`   ⏭️ Skip row: C(${rowCourse}=${cMatches}), U(${rowUnitRaw}=${uMatches}), L(${rowLessonRaw}=${lMatches})`);
                }
                continue;
            }

            const q = row[questionIdx];
            if (q) {
                const optA = row[optAIdx] || "";
                const optB = row[optBIdx] || "";
                const optC = row[optCIdx] || "";
                const optD = row[optDIdx] || "";
                const correct = (row[answerIdx] || "").trim();

                let finalCorrect = correct;
                const low = correct.toLowerCase();
                if (low === "a" || low === "option_a") finalCorrect = optA;
                else if (low === "b" || low === "option_b") finalCorrect = optB;
                else if (low === "c" || low === "option_c") finalCorrect = optC;
                else if (low === "d" || low === "option_d") finalCorrect = optD;

                if (optA && optB && finalCorrect) {
                    questions.push({
                        question: q,
                        options: [optA, optB, optC, optD].filter(Boolean),
                        correctAnswer: finalCorrect
                    });
                }
            }
        }

        console.log(`✅ [Google Sheets] Loaded ${questions.length} questions for Lesson ${targetOrder || lesson}`);
        return { questions };

    } catch (error: any) {
        console.error("❌ [Google Sheets] Error:", error.message || error);
        return { questions: [] };
    }
}
