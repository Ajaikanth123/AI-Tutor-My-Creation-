export interface NotionUnitContent {
  video: {
    title: string;
    videoUrl: string;
  };
  notes: {
    title: string;
    pdfUrl: string;
  };
  quiz: {
    title: string;
    notionUrl: string;
  } | null;
  questions: Array<{
    question: string;
    options: string[];
    correctAnswer: string;
  }>;
}

export async function getUnitContent(
  course: string,
  unit: string,
  lesson?: string,
  order?: number
): Promise<NotionUnitContent> {
  try {
    const notionSecretKey = process.env.NOTION_SECRET_KEY;
    const databaseId = process.env.NOTION_DATABASE_ID;

    if (!notionSecretKey || !databaseId) {
      throw new Error("Missing Notion configuration.");
    }

    const { Client } = await import("@notionhq/client");
    const notion = new Client({ auth: notionSecretKey });

    const getProp = (props: any, name: string) => {
      const key = Object.keys(props).find(k => k.toLowerCase() === name.toLowerCase());
      return key ? props[key] : null;
    };

    const getPropValue = (prop: any): string => {
      if (!prop) return "";
      if (prop.type === "select") return prop.select?.name || "";
      if (prop.type === "rich_text") return prop.rich_text?.[0]?.plain_text || "";
      if (prop.type === "title") return prop.title?.[0]?.plain_text || "";
      if (prop.type === "number") return prop.number?.toString() || "";
      return "";
    };

    // 1. NORMALIZE TARGETS
    // Unit matching - get digit if exists (e.g., "1" from "Unit 1")
    const targetUnitDigit = unit.match(/\d+/)?.[0] || unit;

    // Lesson matching - prioritize the order number (e.g., "78")
    const targetLessonDigit = order?.toString();
    const targetLessonTitle = lesson?.trim().toLowerCase() || "";

    console.log(`🔍 [Notion] Search: Course="${course}", UnitDigit="${targetUnitDigit}", LessonDigit="${targetLessonDigit}", Title="${targetLessonTitle}"`);

    // 2. QUERY DATABASE
    const response = await notion.databases.query({
      database_id: databaseId,
      filter: {
        property: "Course",
        select: { equals: course },
      },
    });

    const result: NotionUnitContent = {
      video: { title: "", videoUrl: "" },
      notes: { title: "", pdfUrl: "" },
      quiz: null,
      questions: []
    };

    const lessonRows: any[] = [];
    const commonRows: any[] = [];

    // 3. CATEGORIZE ROWS
    for (const page of response.results) {
      if (!("properties" in page)) continue;

      const props = page.properties;
      const rowUnitRaw = getPropValue(getProp(props, "Unit") || getProp(props, "Step"));
      const rowLessonRaw = getPropValue(getProp(props, "Lesson") || getProp(props, "Select"));
      const title = getPropValue(getProp(props, "Name") || getProp(props, "Title")).trim();

      // Skip if course doesn't match Unit (by digit)
      const rowUnitDigit = rowUnitRaw.match(/\d+/)?.[0] || rowUnitRaw;
      if (rowUnitDigit !== targetUnitDigit) continue;

      const normRowLesson = rowLessonRaw.trim().toLowerCase();
      const rowLessonDigit = normRowLesson.match(/\d+/)?.[0];

      // CRITICAL MATCH: Does this row belong to lesson 78, 79, etc?
      const isSpecificMatch =
        (targetLessonDigit && rowLessonDigit === targetLessonDigit) ||
        (targetLessonTitle && (normRowLesson === targetLessonTitle || targetLessonTitle.includes(normRowLesson)));

      console.log(`   🔎 Checking Row: "${title}" | RowDigit: "${rowLessonDigit}" | Result: ${isSpecificMatch ? "LESSON" : "COMMON/OTHER"}`);

      if (isSpecificMatch) {
        lessonRows.push(page);
      } else if (!normRowLesson || normRowLesson === "common" || normRowLesson === "unit") {
        commonRows.push(page);
      }
    }

    // 4. EXTRACT CONTENT (PRIORITY ORDER)
    const extract = (rows: any[], isSpecific: boolean) => {
      for (const row of rows) {
        const props = row.properties;
        const pageTitle = getPropValue(getProp(props, "Name") || getProp(props, "Title")).trim();

        // Video (Only first one found across all rows)
        if (!result.video.videoUrl) {
          const vProp = getProp(props, "Video URL");
          if (vProp?.type === "url" && vProp.url) {
            result.video = { title: pageTitle, videoUrl: vProp.url };
            console.log(`      ✅ SET VIDEO: "${pageTitle}" (${isSpecific ? "Specific" : "Common"})`);
          }
        }

        // Notes (Only first one found)
        if (!result.notes.pdfUrl) {
          const nProp = getProp(props, "Notes PDF") || getProp(props, "Notes");
          if (nProp?.type === "files" && nProp.files.length > 0) {
            const f = nProp.files[0];
            const url = f.type === "file" ? f.file?.url : f.external?.url;
            if (url) {
              result.notes = { title: pageTitle, pdfUrl: url };
              console.log(`      ✅ SET NOTES: "${pageTitle}" (${isSpecific ? "Specific" : "Common"})`);
            }
          }
        }

        // Quiz (Accumulate all questions)
        const qText = getPropValue(getProp(props, "Question") || getProp(props, "Questions")).trim();
        if (qText) {
          if (!result.quiz) result.quiz = { title: pageTitle, notionUrl: row.url };

          const optA = getPropValue(getProp(props, "Option A") || getProp(props, "A")).trim();
          const optB = getPropValue(getProp(props, "Option B") || getProp(props, "B")).trim();
          const optC = getPropValue(getProp(props, "Option C") || getProp(props, "C")).trim();
          const correct = getPropValue(getProp(props, "Correct Answer") || getProp(props, "Answer")).trim();

          let finalCorrect = correct;
          const low = correct.toLowerCase();
          if (low === "a" || low === "option a") finalCorrect = optA;
          else if (low === "b" || low === "option b") finalCorrect = optB;
          else if (low === "c" || low === "option c") finalCorrect = optC;

          if (optA && optB && finalCorrect) {
            result.questions.push({ question: qText, options: [optA, optB, optC].filter(Boolean), correctAnswer: finalCorrect });
          }
        }
      }
    };

    // Process Specific first, then Common
    extract(lessonRows, true);
    extract(commonRows, false);

    return result;

  } catch (error) {
    console.error("Notion Error:", error);
    throw error;
  }
}
