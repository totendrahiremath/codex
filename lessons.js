const COURSES = [
  {
    id: "html",
    name: "HTML Basics",
    icon: "🌐",
    color: "#e34c26",
    description: "Build web pages with HTML",
    lessons: [
      {
        id: "html-1",
        title: "What is HTML?",
        type: "multiple-choice",
        question: "What does HTML stand for?",
        code: null,
        choices: [
          "Hyper Text Markup Language",
          "High Tech Modern Language",
          "Home Tool Markup Language",
          "Hyperlink Text Mode Language"
        ],
        correct: 0,
        explanation: "HTML stands for Hyper Text Markup Language!",
        xp: 10
      },
      {
        id: "html-2",
        title: "HTML Tags",
        type: "multiple-choice",
        question: "Which tag is used for the largest heading?",
        code: "<!-- Choose the correct heading tag -->",
        choices: ["<h6>", "<h1>", "<head>", "<title>"],
        correct: 1,
        explanation: "<h1> is the largest heading, <h6> is the smallest.",
        xp: 10
      },
      {
        id: "html-3", 
        title: "Paragraphs",
        type: "fill-blank",
        question: "Complete the HTML tag for a paragraph:",
        code: "<___>Hello World</___>",
        correct: "p",
        explanation: "The <p> tag defines a paragraph in HTML.",
        xp: 15
      },
      {
        id: "html-4",
        title: "HTML Structure",
        type: "word-order",
        question: "Put these tags in the correct order for basic HTML:",
        code: null,
        words: ["<html>", "<head>", "</head>", "<body>", "</body>", "</html>"],
        correct: ["<html>", "<head>", "</head>", "<body>", "</body>", "</html>"],
        explanation: "HTML, head, and body are the basic structure tags!",
        xp: 20
      },
      {
        id: "html-5",
        title: "Links",
        type: "true-false",
        question: 'Does this code create a clickable link?\n\n<a href="https://google.com">Click me</a>',
        code: '<a href="https://google.com">Click me</a>',
        correct: true,
        explanation: "Yes! The <a> tag with href creates a hyperlink.",
        xp: 10
      },
      {
        id: "html-6",
        title: "Images",
        type: "multiple-choice",
        question: "Which attribute specifies the image source?",
        code: '<img ___ = "photo.jpg">',
        choices: ["href", "link", "src", "url"],
        correct: 2,
        explanation: "The src attribute tells where to find the image!",
        xp: 10
      },
      {
        id: "html-7",
        title: "Images",
        type: "multiple-choice",
        question: "Which attribute specifies the fount size?",
        code: '<fount ___ = >',
        choices: ["href", "size", "src", "url"],
        correct: 1,
        explanation: "The size attribute tells where to find the image!",
        xp: 10
      }

    ]
  },
  {
    id: "css",
    name: "CSS Styling",
    icon: "🎨",
    color: "#264de4",
    description: "Style your web pages",
    lessons: [
      {
        id: "css-1",
        title: "What is CSS?",
        type: "multiple-choice",
        question: "What does CSS stand for?",
        code: null,
        choices: [
          "Cascading Style Sheets",
          "Computer Style System",
          "Creative Style Syntax",
          "Colorful Style Script"
        ],
        correct: 0,
        explanation: "CSS = Cascading Style Sheets. It styles HTML!",
        xp: 10
      },
      {
        id: "css-2",
        title: "CSS Colors",
        type: "fill-blank",
        question: "Fill in the CSS property to change text color:",
        code: "p {\n  ___: red;\n}",
        correct: "color",
        explanation: "The 'color' property changes text color in CSS.",
        xp: 15
      },
      {
        id: "css-3",
        title: "CSS Selectors",
        type: "multiple-choice",
        question: "How do you select an element with id='title'?",
        code: null,
        choices: [".title", "#title", "title", "*title"],
        correct: 1,
        explanation: "#title selects the element with id='title'.",
        xp: 10
      },
      {
        id: "css-4",
        title: "Box Model",
        type: "true-false",
        question: "Does 'margin' add space OUTSIDE an element?",
        code: ".box {\n  margin: 20px;\n  padding: 10px;\n}",
        correct: true,
        explanation: "Yes! Margin is outside, padding is inside.",
        xp: 10
      },
      {
        id: "css-5",
        title: "Font Size",
        type: "fill-blank",
        question: "Fill in the property to change text size:",
        code: "h1 {\n  ___-size: 24px;\n}",
        correct: "font",
        explanation: "font-size controls how big the text appears!",
        xp: 15
      }
    ]
  },
  {
    id: "js",
    name: "JavaScript",
    icon: "⚡",
    color: "#f7df1e",
    description: "Make pages interactive",
    lessons: [
      {
        id: "js-1",
        title: "Variables",
        type: "multiple-choice",
        question: "Which keyword declares a variable in modern JavaScript?",
        code: '___ name = "Alice";',
        choices: ["var", "let", "const", "Both let and const ✓"],
        correct: 3,
        explanation: "Both 'let' and 'const' are modern ways to declare variables!",
        xp: 10
      },
      {
        id: "js-2",
        title: "Console Log",
        type: "fill-blank",
        question: "Complete the code to print 'Hello' to the console:",
        code: 'console.___(\"Hello\");',
        correct: "log",
        explanation: "console.log() prints messages to the developer console!",
        xp: 15
      },
      {
        id: "js-3",
        title: "Functions",
        type: "word-order",
        question: "Build a simple JavaScript function:",
        code: null,
        words: ["function", "greet()", "{", "return", "'Hello';", "}"],
        correct: ["function", "greet()", "{", "return", "'Hello';", "}"],
        explanation: "Functions are reusable blocks of code!",
        xp: 20
      },
      {
        id: "js-4",
        title: "If Statements",
        type: "true-false",
        question: "Will this code print 'Big'?\n\nlet x = 10;\nif (x > 5) { console.log('Big'); }",
        code: "let x = 10;\nif (x > 5) {\n  console.log('Big');\n}",
        correct: true,
        explanation: "Yes! 10 > 5 is true, so 'Big' will be printed.",
        xp: 10
      },
      {
        id: "js-5",
        title: "Arrays",
        type: "multiple-choice",
        question: "What is the output of fruits[1]?",
        code: 'let fruits = ["apple", "banana", "cherry"];',
        choices: ["apple", "banana", "cherry", "undefined"],
        correct: 1,
        explanation: "Arrays start at index 0, so index 1 = 'banana'!",
        xp: 10
      }
    ]
  },
  {
    id: "python",
    name: "Python",
    icon: "🐍",
    color: "#3776ab",
    description: "Learn the most popular language",
    locked: true,
    lessons: [
      {
        id: "py-1",
        title: "Print Statement",
        type: "fill-blank",
        question: "Complete the Python code to print 'Hello':",
        code: '___("Hello")',
        correct: "print",
        explanation: "print() displays output in Python!",
        xp: 10
      },
      {
        id: "py-2",
        title: "Variables",
        type: "multiple-choice",
        question: "How do you create a variable in Python?",
        code: null,
        choices: ["var x = 5", "let x = 5", "x = 5", "int x = 5"],
        correct: 2,
        explanation: "Python uses simple assignment: x = 5. No keyword needed!",
        xp: 10
      },
      {
        id: "py-3",
        title: "Lists",
        type: "true-false",
        question: "Is this a valid Python list?",
        code: 'fruits = ["apple", "banana", "cherry"]',
        correct: true,
        explanation: "Yes! Python lists use square brackets.",
        xp: 10
      }
    ]
  }
];

const BADGES = [
  { id: "first-lesson", emoji: "🎯", name: "First Step", desc: "Complete first lesson", req: 1 },
  { id: "five-lessons", emoji: "⚡", name: "Getting Going", desc: "Complete 5 lessons", req: 5 },
  { id: "ten-lessons", emoji: "🔥", name: "On Fire!", desc: "Complete 10 lessons", req: 10 },
  { id: "fifty-xp", emoji: "⭐", name: "Star Earner", desc: "Earn 50 XP", req: 50, xpBased: true },
  { id: "html-done", emoji: "🌐", name: "HTML Master", desc: "Complete HTML course", courseId: "html" },
  { id: "css-done", emoji: "🎨", name: "Style Master", desc: "Complete CSS course", courseId: "css" },
  { id: "js-done", emoji: "⚡", name: "JS Ninja", desc: "Complete JavaScript course", courseId: "js" },
  { id: "streak-3", emoji: "🔥", name: "3 Day Streak", desc: "3 day streak", streakReq: 3 },
  { id: "perfect", emoji: "💎", name: "Perfect!", desc: "Complete lesson perfectly", perfect: true }
];