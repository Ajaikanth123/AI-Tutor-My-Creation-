# Google Sheets Public Quiz Setup

Since you have "Published to the Web", setting up quizzes is now much easier. No Service Accounts or Keys are needed!

## 1. Get your Published ID
Look at your published URL:
`https://docs.google.com/spreadsheets/d/e/2PACX-...-34mKBwAsSmcwrtB/pubhtml`
The ID is everything between `/e/` and `/pubhtml`. 

## 2. Update .env.local
Put this in your `.env.local`:
```env
GOOGLE_SHEET_PUBLISHED_ID="2PACX-1vSplqgXO2xEhDgWAgpz1IPQk7IQsKZEELcCXJdYFqM05dg7c1YyMs9hG-5rQV0lI34mKBwAsSmcwrtB"
```

## 3. Important: Which tab is published?
By default, the app fetches the **first tab** of your spreadsheet.
**Make sure your "quiz page" is the very first tab (on the far left) at the bottom of your Google Sheet.**

## 4. Column Headers
Ensure the first row has these exact headers:
`Course`, `Unit`, `Lesson`, `Question`, `Option A`, `Option B`, `Option C`, `Correct Answer`.

---

## How it works
1. The app downloads the published CSV data.
2. It matches rows where the **Course**, **Unit**, and **Lesson** numbers match your app's current lesson.
3. It builds the quiz questions list instantly.
