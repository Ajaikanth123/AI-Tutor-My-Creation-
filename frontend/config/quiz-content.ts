/**
 * QUIZ CONTENT MANAGEMENT SYSTEM
 * All quiz questions organized by lesson ID for C Programming
 * Reorganized according to new topic distribution
 */

export type QuizQuestion = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  topic: string;
};

export type LessonQuiz = {
  lessonId: number | string;
  lessonName: string;
  courseName: string;
  questions: QuizQuestion[];
};

/**
 * C PROGRAMMING - UNIT 1 QUIZ QUESTIONS
 * Reorganized by new lesson structure
 */
export const QUIZ_CONTENT: LessonQuiz[] = [
  // ============================================
  // LESSON 1136: Problem Solving Fundamentals (15 questions)
  // Topics: Problem Solving, Algorithm, Pseudo-code, Sequential, Decisions & Loops
  // ============================================
  {
    lessonId: 1136,
    lessonName: "Unit 1 - Lesson 1",
    courseName: "C Programming",
    questions: [
      // 1. PROBLEM SOLVING CONCEPTS (3 questions)
      { id: 1, topic: "Problem Solving Concepts", question: "Which of the following steps comes first in the problem-solving process in programming?", options: ["Writing the program", "Testing and debugging", "Understanding and defining the problem", "Documenting the program"], correctAnswer: 2 },
      { id: 2, topic: "Problem Solving Concepts", question: "What is the purpose of writing an algorithm before coding in C?", options: ["To test the program for errors", "To provide a step-by-step solution plan", "To execute the program efficiently", "To compile the program successfully"], correctAnswer: 1 },
      { id: 3, topic: "Problem Solving Concepts", question: "Which of the following represents the correct order of steps in the problem-solving approach in C programming?", options: ["Algorithm → Flowchart → Coding → Testing", "Coding → Algorithm → Flowchart → Testing", "Flowchart → Coding → Algorithm → Testing", "Testing → Algorithm → Coding → Flowchart"], correctAnswer: 0 },

      // 2. ALGORITHM (3 questions)
      { id: 4, topic: "Algorithm", question: "What is an algorithm in problem solving using C programming?", options: ["A syntax rule of the C language", "A graphical representation of a program", "A step-by-step procedure to solve a problem", "The final C program code"], correctAnswer: 2 },
      { id: 5, topic: "Algorithm", question: "Which of the following is a characteristic of a good algorithm?", options: ["It must be written only in C language", "It should be unambiguous and have finite steps", "It must have infinite loops", "It should be as long as possible"], correctAnswer: 1 },
      { id: 6, topic: "Algorithm", question: "What is the main purpose of designing an algorithm before writing a C program?", options: ["To reduce the number of header files used", "To make the code execution faster automatically", "To plan and organize the solution logically before coding", "To test the C compiler version"], correctAnswer: 2 },

      // 3. PSEUDO-CODE AND FLOW CHART (3 questions)
      { id: 7, topic: "Pseudo-code and Flowchart", question: "What is pseudocode in problem solving using C programming?", options: ["A graphical representation of an algorithm", "A machine language representation of code", "A high-level description of an algorithm using simple English", "The compiled version of a C program"], correctAnswer: 2 },
      { id: 8, topic: "Pseudo-code and Flowchart", question: "In a flowchart, which symbol is used to represent the start or end of a program?", options: ["Rectangle", "Parallelogram", "Oval (Terminator)", "Diamond"], correctAnswer: 2 },
      { id: 9, topic: "Pseudo-code and Flowchart", question: "What is the main purpose of using a flowchart in problem solving before writing a C program?", options: ["To make the program run faster", "To visualize the logical flow of the program", "To reduce the number of variables used", "To replace the need for pseudocode"], correctAnswer: 1 },

      // 4. PROBLEM SOLVING STRATEGIES IN SEQUENTIAL (3 questions)
      { id: 10, topic: "Sequential Structure", question: "Which of the following best describes the sequential structure in C programming?", options: ["The program executes statements based on a condition", "The program executes statements in a repetitive manner", "The program executes statements one after another in the given order", "The program executes statements in random order"], correctAnswer: 2 },
      { id: 11, topic: "Sequential Structure", question: "Which is the first step in the problem-solving process before writing a C program?", options: ["Writing the code directly", "Testing the program", "Analyzing the problem and designing an algorithm", "Compiling the code"], correctAnswer: 2 },
      { id: 12, topic: "Sequential Structure", question: "In sequential programming, the flow of control moves:", options: ["From one function to another only", "From the end of the program back to the beginning", "From top to bottom, one statement at a time", "In both directions depending on conditions"], correctAnswer: 2 },

      // 5. PROBLEM SOLVING STRATEGIES IN DECISIONS AND LOOPS (3 questions)
      { id: 13, topic: "Decisions and Loops", question: "Which of the following statements is used to make a decision in C programming?", options: ["for", "if", "while", "do-while"], correctAnswer: 1 },
      { id: 14, topic: "Decisions and Loops", question: "What is the correct syntax of a while loop in C?", options: ["while(condition); { statements; }", "while(condition) { statements; }", "while { condition; statements; }", "loop while(condition) { statements; }"], correctAnswer: 1 },
      { id: 15, topic: "Decisions and Loops", question: "Which of the following loops will execute at least once, even if the condition is false?", options: ["for loop", "while loop", "do-while loop", "nested for loop"], correctAnswer: 2 }
    ]
  },

  // ============================================
  // LESSON 1137: Programming Paradigms & C Structure (10 questions)
  // Topics: Programming Paradigms, Structure of C Program
  // ============================================
  {
    lessonId: 1137,
    lessonName: "Unit 1 - Lesson 2",
    courseName: "C Programming",
    questions: [
      // 6. PROGRAMMING PARADIGMS (5 questions - 3 original + 2 new)
      { id: 16, topic: "Programming Paradigms", question: "Which of the following best describes the procedural programming paradigm used in C?", options: ["Organizing code into classes and objects", "Writing code as a sequence of functions and procedures", "Using inheritance and polymorphism", "Defining all code inside structures"], correctAnswer: 1 },
      { id: 17, topic: "Programming Paradigms", question: "Which of the following is a key feature of Object-Oriented Programming (OOP) not found in standard C?", options: ["Use of variables and loops", "Encapsulation and inheritance", "Use of arrays and pointers", "Modular programming using functions"], correctAnswer: 1 },
      { id: 18, topic: "Programming Paradigms", question: "Why is C considered a procedural programming language and not an object-oriented one?", options: ["Because it supports classes and objects", "Because it doesn't support functions", "Because it focuses on step-by-step procedures using functions", "Because it has built-in inheritance"], correctAnswer: 2 },
      { id: 49, topic: "Programming Paradigms", question: "What is the fundamental difference in how Procedural Programming (like C) and Object-Oriented Programming (like C++) primarily handle the relationship between data and functions?", options: ["Procedural treats data as global and functions as local; OOP treats both as global", "Procedural separates data structures from the functions that operate on them; OOP bundles data and functions into objects", "Procedural uses a bottom-up approach; OOP uses a top-down approach", "Procedural focuses on objects; OOP focuses on algorithms"], correctAnswer: 1 },
      { id: 50, topic: "Programming Paradigms", question: "Which of the following is a primary characteristic of the Procedural Programming paradigm, which C strictly adheres to?", options: ["Using classes and objects to represent real-world entities", "Achieving code reuse mainly through inheritance", "Emphasizing a sequence of steps (procedures/functions) to solve a problem", "Utilizing runtime polymorphism to allow a single function name to have multiple implementations"], correctAnswer: 2 },

      // 7. STRUCTURE OF C PROGRAM (5 questions - 3 original + 2 new)
      { id: 19, topic: "Structure of C Program", question: "Which of the following is the correct order of sections in a typical C program?", options: ["Documentation → Header Files → Global Declarations → main() Function → Subprograms", "Header Files → Documentation → Subprograms → main() Function", "main() Function → Header Files → Subprograms → Documentation", "Global Declarations → Documentation → main() Function → Header Files"], correctAnswer: 0 },
      { id: 20, topic: "Structure of C Program", question: "What is the entry point of every C program?", options: ["#include statement", "int main() function", "printf() function", "getch() function"], correctAnswer: 1 },
      { id: 21, topic: "Structure of C Program", question: "Which part of a C program contains library function declarations like printf() and scanf()?", options: ["Documentation section", "Definition section", "Header file inclusion section", "main() function"], correctAnswer: 2 },
      { id: 51, topic: "Structure of C Program", question: "Which option correctly represents the standard sequential order of the major sections in a basic C source file, from top to bottom?", options: ["Global Declarations → Preprocessor Directives → Main Function", "Main Function → Preprocessor Directives → Global Declarations", "Preprocessor Directives → Global Declarations → Main Function", "Local Variables → Preprocessor Directives → Main Function"], correctAnswer: 2 },
      { id: 52, topic: "Structure of C Program", question: "What is the essential role of the main() function in a C program?", options: ["It stores all the global variables used throughout the program", "It holds the preprocessor directives like #include", "It is the starting point of program execution", "It defines custom data types (structures/unions)"], correctAnswer: 2 }
    ]
  },

  // ============================================
  // LESSON 1138: Data Types, Keywords & Variables (10 questions)
  // Topics: Data Types, Keywords, Variables
  // ============================================
  {
    lessonId: 1138,
    lessonName: "Unit 1 - Lesson 3",
    courseName: "C Programming",
    questions: [
      // 8. DATA TYPES (3 questions)
      { id: 22, topic: "Data Types", question: "Which of the following is a primary (basic) data type in C?", options: ["int", "array", "structure", "union"], correctAnswer: 0 },
      { id: 23, topic: "Data Types", question: "What is the size of a float data type in C (on most 32-bit systems)?", options: ["2 bytes", "4 bytes", "8 bytes", "16 bytes"], correctAnswer: 1 },
      { id: 24, topic: "Data Types", question: "Which of the following is a user-defined data type in C?", options: ["float", "int", "struct", "char"], correctAnswer: 2 },

      // 9. KEYWORDS (3 questions)
      { id: 25, topic: "Keywords", question: "Which of the following is a keyword in C?", options: ["printf", "scanf", "switch", "main"], correctAnswer: 2 },
      { id: 26, topic: "Keywords", question: "Which keyword is used to declare a variable that cannot be modified after initialization?", options: ["static", "final", "const", "immutable"], correctAnswer: 2 },
      { id: 27, topic: "Keywords", question: "Which of the following keywords is used to exit from a loop immediately?", options: ["stop", "break", "exit", "continue"], correctAnswer: 1 },

      // 11. VARIABLES (4 questions - 3 original + 1 new)
      { id: 28, topic: "Variables", question: "Which of the following is the correct way to declare a variable in C?", options: ["int num;", "num int;", "integer num;", "num = int;"], correctAnswer: 0 },
      { id: 29, topic: "Variables", question: "What is the default value of an uninitialized local variable in C?", options: ["0", "1", "Garbage value", "NULL"], correctAnswer: 2 },
      { id: 30, topic: "Variables", question: "Which of the following statements about variables in C is true?", options: ["A variable name can start with a number", "Variable names are case-sensitive", "Variable names can contain spaces", "Variables cannot be changed once assigned"], correctAnswer: 1 },
      { id: 53, topic: "Variables", question: "In C programming, which of the following variable names is INVALID according to the standard naming rules?", options: ["_current_balance", "total_price_in_usd", "1st_month_sales", "maxLimit100"], correctAnswer: 2 }
    ]
  },

  // ============================================
  // LESSON 1139: Identifiers, Constants, Operators & Precedence (12 questions)
  // Topics: Identifiers, Constants, Operators, Precedence & Associativity
  // ============================================
  {
    lessonId: 1139,
    lessonName: "Unit 1 - Lesson 4",
    courseName: "C Programming",
    questions: [
      // 10. IDENTIFIERS (3 questions)
      { id: 31, topic: "Identifiers", question: "Which of the following is a valid identifier in C?", options: ["2value", "_count", "float", "user-name"], correctAnswer: 1 },
      { id: 32, topic: "Identifiers", question: "Which of the following identifiers is invalid in C?", options: ["totalMarks", "average_1", "int", "sum2"], correctAnswer: 2 },
      { id: 33, topic: "Identifiers", question: "Which rule must identifiers in C follow?", options: ["They can start with a number", "They can contain spaces", "They can start with a letter or underscore", "They must always be in uppercase"], correctAnswer: 2 },

      // 12. CONSTANTS (3 questions)
      { id: 34, topic: "Constants", question: "Which of the following is used to define a constant value in C?", options: ["#define", "const", "Both A and B", "static"], correctAnswer: 2 },
      { id: 35, topic: "Constants", question: "What is the correct way to declare a constant integer in C?", options: ["int const num = 10;", "const int num = 10;", "Both A and B", "constant int num = 10;"], correctAnswer: 2 },
      { id: 36, topic: "Constants", question: "Which of the following statements about constants in C is false?", options: ["Constant values cannot be changed during program execution", "Constants can be defined using the #define preprocessor", "A constant must always be of integer type", "Constants can be declared using the const keyword"], correctAnswer: 2 },

      // 13. OPERATORS AND TYPES (3 questions)
      { id: 37, topic: "Operators", question: "Which of the following is a relational operator in C?", options: ["=", "==", "&&", "++"], correctAnswer: 1 },
      { id: 38, topic: "Operators", question: "What will be the result of the expression 5 % 2 in C?", options: ["2.5", "2", "1", "0"], correctAnswer: 2 },
      { id: 39, topic: "Operators", question: "Which of the following is an example of a logical operator in C?", options: ["&&", "+", "=", "%"], correctAnswer: 0 },

      // 14. PRECEDENCE AND ASSOCIATIVITY (3 questions)
      { id: 40, topic: "Precedence and Associativity", question: "Which of the following operators has the highest precedence in C?", options: ["* (Multiplication)", "++ (Increment)", "&& (Logical AND)", "= (Assignment)"], correctAnswer: 1 },
      { id: 41, topic: "Precedence and Associativity", question: "What is the associativity of the assignment operator (=) in C?", options: ["Left to Right", "Right to Left", "None", "Depends on context"], correctAnswer: 1 },
      { id: 42, topic: "Precedence and Associativity", question: "Evaluate the expression: a = b = c = 5; Which of the following statements is true about its execution order?", options: ["a is assigned first, then b, then c", "c is assigned first, then b, then a", "All variables are assigned simultaneously", "The order of assignment is undefined"], correctAnswer: 1 }
    ]
  },

  // ============================================
  // LESSON 1140: Header Files & Input/Output (10 questions)
  // Topics: Header Files, Input/Output Statements
  // ============================================
  {
    lessonId: 1140,
    lessonName: "Unit 1 - Lesson 5",
    courseName: "C Programming",
    questions: [
      // 15. HEADER FILES (5 questions - 3 original + 2 new)
      { id: 43, topic: "Header Files", question: "Which header file is required to use the printf() and scanf() functions in C?", options: ["#include <stdlib.h>", "#include <stdio.h>", "#include <string.h>", "#include <math.h>"], correctAnswer: 1 },
      { id: 44, topic: "Header Files", question: "What is the main purpose of including a header file in a C program?", options: ["To execute external programs", "To define variables", "To include function declarations and macros", "To increase program speed"], correctAnswer: 2 },
      { id: 45, topic: "Header Files", question: "Which of the following is the correct syntax to include a user-defined header file?", options: ["#include <header.h>", "#include \"header.h\"", "#include {header.h}", "#include [header.h]"], correctAnswer: 1 },
      { id: 54, topic: "Header Files", question: "What is the primary purpose of using the preprocessor directive #include <stdio.h> in a C program?", options: ["To define new functions for standard input and output", "To specify the program's entry point for the compiler", "To allow the use of standard library functions like printf() and scanf()", "To declare all global variables used in the program"], correctAnswer: 2 },
      { id: 55, topic: "Header Files", question: "Which of the following symbols is used to enclose a standard library header file (like stdlib.h or stdio.h) to tell the preprocessor to look in the system's standard directories?", options: ["Parentheses ()", "Double quotes \"\"", "Angle brackets < >", "Square brackets []"], correctAnswer: 2 },

      // 16. INPUT/OUTPUT STATEMENTS (5 questions - 3 original + 2 new)
      { id: 46, topic: "Input/Output Statements", question: "Which function is used to take input from the user in C?", options: ["printf()", "scanf()", "gets()", "puts()"], correctAnswer: 1 },
      { id: 47, topic: "Input/Output Statements", question: "What will be the correct syntax to print an integer variable x in C?", options: ["printf(\"%d\", x);", "print(\"%d\", x);", "printf(\"%f\", x);", "display(\"%d\", x);"], correctAnswer: 0 },
      { id: 48, topic: "Input/Output Statements", question: "Which of the following statements correctly reads a floating-point number from the user?", options: ["scanf(\"%d\", &num);", "scanf(\"%c\", &num);", "scanf(\"%f\", &num);", "scanf(\"%s\", &num);"], correctAnswer: 2 },
      { id: 56, topic: "Input/Output Statements", question: "The C function printf(\"The value is %d\", num); is used for formatted output. What does the %d symbol within the format string represent?", options: ["A division operator", "A placeholder for a decimal integer value", "A string literal to be printed as-is", "A marker indicating the end of the format string"], correctAnswer: 1 },
      { id: 57, topic: "Input/Output Statements", question: "Which of the following is a key difference between the string output functions printf() and puts() in C?", options: ["printf() can only print variables, while puts() can only print constants", "puts() automatically adds a newline character (\\n) to the end of the output, while printf() does not", "printf() requires a semicolon, while puts() does not", "puts() can handle different data types (like integers and floats), while printf() is limited to strings"], correctAnswer: 1 }
    ]
  },

  // ============================================
  // UNIT 2 - CONTROL STRUCTURES & ARRAYS
  // ============================================

  // ============================================
  // LESSON 1141: Conditional Statements (10 questions)
  // Topics: if, if-else, nested if, if-else ladder
  // ============================================
  {
    lessonId: 1141,
    lessonName: "Unit 2 - Lesson 1",
    courseName: "C Programming",
    questions: [
      { id: 58, topic: "Conditional Statements", question: "Which of the following is a valid if statement in C?", options: ["if (x = y)", "if x == y", "if (x == y)", "if x = y"], correctAnswer: 2 },
      { id: 59, topic: "Conditional Statements", question: "The else part of an if statement is executed when —", options: ["The condition is true", "The condition is false", "Always executed", "Never executed"], correctAnswer: 1 },
      { id: 60, topic: "Conditional Statements", question: "What is the output of the following code?\nint x = 5;\nif (x > 2)\n    printf(\"A\");\nelse\n    printf(\"B\");", options: ["A", "B", "AB", "None"], correctAnswer: 0 },
      { id: 61, topic: "Conditional Statements", question: "Which of the following correctly represents an if-else ladder in C?", options: ["if (a > b) else if (a == b) else", "if (a > b) { } else if (a == b) { } else { }", "if (a > b) else (a == b) else", "if (a > b) then else"], correctAnswer: 1 },
      { id: 62, topic: "Conditional Statements", question: "What will be the output of the following code?\nint x = 10;\nif (x == 5)\n    printf(\"Five\");\nelse\n    printf(\"Ten\");", options: ["Five", "Ten", "Error", "No output"], correctAnswer: 1 },
      { id: 63, topic: "Conditional Statements", question: "Which of the following is the correct syntax for a nested if statement?", options: ["if (a > b) if (b > c) printf(\"Hello\");", "if (a > b) { if (b > c) printf(\"Hello\"); }", "if a > b then if b > c printf(\"Hello\");", "if (a > b) if (b > c) then printf(\"Hello\");"], correctAnswer: 1 },
      { id: 64, topic: "Conditional Statements", question: "What is the output of this code snippet?\nint a = 3, b = 5;\nif (a > b)\n    printf(\"A\");\nelse\n    printf(\"B\");", options: ["A", "B", "AB", "None"], correctAnswer: 1 },
      { id: 65, topic: "Conditional Statements", question: "Which of the following can replace the if-else statement for checking multiple conditions?", options: ["loop", "goto", "switch", "while"], correctAnswer: 2 },
      { id: 66, topic: "Conditional Statements", question: "What will be printed by the following code?\nint x = 0;\nif (x)\n    printf(\"True\");\nelse\n    printf(\"False\");", options: ["True", "False", "Error", "No output"], correctAnswer: 1 },
      { id: 67, topic: "Conditional Statements", question: "In an if statement, what type of expression is evaluated inside parentheses?", options: ["Integer expression only", "Boolean expression (True or False)", "Character expression", "String expression"], correctAnswer: 1 }
    ]
  },

  // ============================================
  // LESSON 1142: Looping & Unconditional Statements (10 questions)
  // Topics: for, while, do-while, break, continue, goto, return
  // ============================================
  {
    lessonId: 1142,
    lessonName: "Unit 2 - Lesson 2",
    courseName: "C Programming",
    questions: [
      { id: 68, topic: "Looping Statements", question: "Which of the following is an entry-controlled loop?", options: ["while", "do-while", "for", "both a and c"], correctAnswer: 3 },
      { id: 69, topic: "Looping Statements", question: "What is the output of this code?\nint i;\nfor (i = 0; i < 3; i++)\n    printf(\"%d\", i);", options: ["123", "012", "321", "Infinite loop"], correctAnswer: 1 },
      { id: 70, topic: "Looping Statements", question: "Which statement is true for a do-while loop?", options: ["It is entry-controlled", "It executes at least once", "It may never execute", "None"], correctAnswer: 1 },
      { id: 71, topic: "Unconditional Statements", question: "Which of the following is an unconditional jump statement in C?", options: ["break", "continue", "goto", "all of these"], correctAnswer: 3 },
      { id: 72, topic: "Unconditional Statements", question: "What does the break statement do?", options: ["Skips next iteration", "Exits from the loop/switch", "Restarts the loop", "Ends the program"], correctAnswer: 1 },
      { id: 73, topic: "Unconditional Statements", question: "The continue statement —", options: ["Terminates the program", "Skips remaining statements in current iteration", "Breaks the loop", "None of these"], correctAnswer: 1 },
      { id: 74, topic: "Looping Statements", question: "Which loop checks the condition before executing the loop body?", options: ["for", "while", "do-while", "both a and b"], correctAnswer: 3 },
      { id: 75, topic: "Looping Statements", question: "What will happen if the loop condition is always true?", options: ["The loop executes once", "The loop never executes", "It becomes an infinite loop", "The program shows an error"], correctAnswer: 2 },
      { id: 76, topic: "Unconditional Statements", question: "Which statement is used to jump to a specific part of the program?", options: ["continue", "goto", "return", "exit"], correctAnswer: 1 },
      { id: 77, topic: "Unconditional Statements", question: "The return statement is mainly used to —", options: ["Exit a function and optionally return a value", "Skip one iteration", "End the program immediately", "Pause the loop"], correctAnswer: 0 }
    ]
  },

  // ============================================
  // LESSON 1143: Arrays (12 questions)
  // Topics: Array Declaration, Initialization, 1D Arrays, 2D Arrays
  // ============================================
  {
    lessonId: 1143,
    lessonName: "Unit 2 - Lesson 3",
    courseName: "C Programming",
    questions: [
      { id: 78, topic: "Arrays Declaration", question: "Which is the correct syntax to declare an array?", options: ["int arr[5];", "int arr;", "array int[5];", "int arr(5);"], correctAnswer: 0 },
      { id: 79, topic: "Arrays Declaration", question: "Arrays in C are —", options: ["Sequential collection of different data types", "Random collection of variables", "Sequential collection of same data type", "None"], correctAnswer: 2 },
      { id: 80, topic: "Arrays Declaration", question: "What is the index of the first element in an array?", options: ["0", "1", "-1", "depends on size"], correctAnswer: 0 },
      { id: 81, topic: "Arrays Initialization", question: "Which is a correct initialization?", options: ["int a[3] = {1,2,3};", "int a[3] = 1,2,3;", "int a = {1,2,3};", "int[3] a = {1,2,3};"], correctAnswer: 0 },
      { id: 82, topic: "Arrays Initialization", question: "What happens if fewer values are given in initialization?", options: ["Error", "Remaining elements are 0", "Random values assigned", "None"], correctAnswer: 1 },
      { id: 83, topic: "Arrays Initialization", question: "int a[] = {10,20,30}; creates how many elements?", options: ["2", "3", "4", "1"], correctAnswer: 1 },
      { id: 84, topic: "One Dimensional Array", question: "How to access the 3rd element of array marks?", options: ["marks[2]", "marks(3)", "marks{3}", "marks.3"], correctAnswer: 0 },
      { id: 85, topic: "One Dimensional Array", question: "What is the output of this code?\nint a[5] = {1,2,3,4,5};\nprintf(\"%d\", a[4]);", options: ["1", "4", "5", "Error"], correctAnswer: 2 },
      { id: 86, topic: "One Dimensional Array", question: "The size of an array int a[10]; is —", options: ["10 bytes", "20 bytes", "40 bytes (assuming 4 bytes per int)", "4 bytes"], correctAnswer: 2 },
      { id: 87, topic: "Two Dimensional Array", question: "The correct way to declare a 2D array is —", options: ["int a[3][4];", "int a[3,4];", "int [3][4] a;", "int a(3)(4);"], correctAnswer: 0 },
      { id: 88, topic: "Two Dimensional Array", question: "How to access element in 2nd row, 3rd column?", options: ["a[2][3]", "a[1][2]", "a(2,3)", "a{2}{3}"], correctAnswer: 1 },
      { id: 89, topic: "Two Dimensional Array", question: "If int a[2][3] = {{1,2,3},{4,5,6}}; then a[1][1] = ?", options: ["1", "2", "4", "5"], correctAnswer: 3 }
    ]
  },

  // ============================================
  // LESSON 1144: Strings (10 questions)
  // Topics: String Declaration, String Initialization
  // ============================================
  {
    lessonId: 1144,
    lessonName: "Unit 2 - Lesson 4",
    courseName: "C Programming",
    questions: [
      { id: 90, topic: "String Declaration", question: "Which is the correct way to declare a string?", options: ["char name[] = \"C\";", "string name = \"C\";", "char name = \"C\";", "char name[ ] = C;"], correctAnswer: 0 },
      { id: 91, topic: "String Declaration", question: "A string in C is terminated by —", options: ["newline", "space", "null character \\0", "None"], correctAnswer: 2 },
      { id: 92, topic: "String Declaration", question: "The size of \"C\" (string) is —", options: ["1", "2", "3", "None"], correctAnswer: 1 },
      { id: 93, topic: "String Initialization", question: "Which is correct string initialization?", options: ["char name[5] = {'J','o','h','n','\\0'};", "char name = \"John\";", "string name = \"John\";", "char name[5] = \"John\";"], correctAnswer: 0 },
      { id: 94, topic: "String Initialization", question: "If char str[] = \"Hello\";, length of string is —", options: ["5", "6", "4", "7"], correctAnswer: 1 },
      { id: 95, topic: "String Initialization", question: "Which library is used for string handling?", options: ["stdio.h", "string.h", "conio.h", "stdlib.h"], correctAnswer: 1 },
      { id: 96, topic: "String Declaration", question: "Which of the following correctly declares an empty string in C?", options: ["char str[] = \"\";", "char str[] = \" \";", "char str = \"\";", "string str = \"\";"], correctAnswer: 0 },
      { id: 97, topic: "String Declaration", question: "Which data type is used to store a string in C?", options: ["int", "float", "char array", "string"], correctAnswer: 2 },
      { id: 98, topic: "String Initialization", question: "What is the output of printf(\"%s\", str); if char str[10] = \"Hi\";?", options: ["H", "Hi", "Hi\\0", "Error"], correctAnswer: 1 },
      { id: 99, topic: "String Initialization", question: "When initializing a string using character array, it must end with —", options: ["Space", "Null character \\0", "Tab", "Dot (.)"], correctAnswer: 1 }
    ]
  },

  // ============================================
  // LESSON 1145: String Handling Functions (11 questions)
  // Topics: strlen, strcmp, strcpy, strcat, strlwr, strupr, strrev
  // ============================================
  {
    lessonId: 1145,
    lessonName: "Unit 2 - Lesson 5",
    courseName: "C Programming",
    questions: [
      { id: 100, topic: "String Handling Functions", question: "Which function is used to find the length of a string?", options: ["strlen()", "strcmp()", "strcpy()", "strcat()"], correctAnswer: 0 },
      { id: 101, topic: "String Handling Functions", question: "strcmp(\"abc\",\"abc\") returns —", options: ["1", "0", "-1", "Error"], correctAnswer: 1 },
      { id: 102, topic: "String Handling Functions", question: "What is the purpose of strcat()?", options: ["Copies one string to another", "Compares two strings", "Concatenates two strings", "Finds length of string"], correctAnswer: 2 },
      { id: 103, topic: "String Handling Functions", question: "Which function is used to copy one string into another?", options: ["strlen()", "strcpy()", "strcat()", "strcmp()"], correctAnswer: 1 },
      { id: 104, topic: "String Handling Functions", question: "Which function is used to compare two strings in C?", options: ["strcpy()", "strcmp()", "strcat()", "strlen()"], correctAnswer: 1 },
      { id: 105, topic: "String Handling Functions", question: "If strlen(\"Hello\") is executed, what will be the result?", options: ["4", "5", "6", "0"], correctAnswer: 1 },
      { id: 106, topic: "String Handling Functions", question: "What does strcpy(dest, src) do?", options: ["Copies contents of src into dest", "Joins both strings", "Compares both strings", "Finds length of src"], correctAnswer: 0 },
      { id: 107, topic: "String Handling Functions", question: "Which function is used to convert a string to lowercase?", options: ["strupr()", "strrev()", "strlwr()", "strcat()"], correctAnswer: 2 },
      { id: 108, topic: "String Handling Functions", question: "The function strrev(\"C Program\") will —", options: ["Reverse the string", "Copy the string", "Compare strings", "Show an error"], correctAnswer: 0 },
      { id: 109, topic: "String Handling Functions", question: "Which header file must be included to use string functions?", options: ["stdio.h", "stdlib.h", "string.h", "conio.h"], correctAnswer: 2 },
      { id: 110, topic: "String Handling Functions", question: "The function strupr(\"hello\") returns —", options: ["hello", "HELLO", "error", "hEllO"], correctAnswer: 1 }
    ]
  },

];

export function getQuizByLessonId(lessonId: number | string): QuizQuestion[] {
  const numericId = Number(lessonId);

  // Direct match first (compare as numbers if valid, otherwise strict)
  let quiz = QUIZ_CONTENT.find(q =>
    q.lessonId == lessonId || q.lessonId === numericId
  );

  // Map new lesson IDs (1286-1295) to existing quiz content
  if (!quiz && numericId >= 1286 && numericId <= 1295) {
    const mappedId = numericId - 150; // 1286 -> 1136, 1287 -> 1137, etc.
    quiz = QUIZ_CONTENT.find(q => q.lessonId === mappedId);
  }

  return quiz?.questions || [];
}

export function getRandomQuestions(lessonId: number | string, count: number = 5): QuizQuestion[] {
  const allQuestions = getQuizByLessonId(lessonId);
  if (allQuestions.length === 0) return [];
  const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, allQuestions.length));
}


// Support for alternate lesson IDs (841-845)
export function getQuizByLessonIdWithFallback(lessonId: number | string): QuizQuestion[] {
  const numericId = Number(lessonId);

  // Try direct match first (loose comparison)
  let quiz = QUIZ_CONTENT.find(q => q.lessonId == lessonId);

  // If not found and lessonId is in 841-845 range, try 1141-1145
  if (!quiz && numericId >= 841 && numericId <= 845) {
    const alternateId = numericId + 300; // 841 -> 1141, etc.
    quiz = QUIZ_CONTENT.find(q => q.lessonId === alternateId);
  }

  // If not found and lessonId is in 1141-1145 range, try 841-845
  if (!quiz && numericId >= 1141 && numericId <= 1145) {
    const alternateId = numericId - 300; // 1141 -> 841, etc.
    quiz = QUIZ_CONTENT.find(q => q.lessonId === alternateId);
  }

  return quiz?.questions || [];
}
