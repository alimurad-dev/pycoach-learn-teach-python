import { DailyContent, ProjectStatus } from './types';

export const INITIAL_STATS = {
  daysCompleted: 3,
  currentStreak: 3,
  projectsBuilt: 2,
  postsShared: 3,
  earnings: 150
};

export const CURRICULUM: DailyContent[] = [
  {
    day: 1,
    title: "Python Setup & Hello World",
    category: "Basics",
    description: "Install Python, set up your environment, and write your first line of code.",
    theory: "Python is an interpreted, high-level language. The `print()` function is your primary way to output data to the console. We use strings (text inside quotes) to display messages.",
    codeSnippet: `# Day 1: Your First Python Program\n\n# This is a comment. It isn't executed.\nmessage = "Hello, World!"\n\n# Print the message to the screen\nprint(message)\n\n# Basic Math\nprint("5 + 3 =", 5 + 3)`,
    expectedOutput: `Hello, World!\n5 + 3 = 8`,
    miniProject: {
      title: "Personal Business Card",
      description: "Create a script that prints your name, role, and one fun fact formatted nicely.",
      requirements: ["Use multiple print statements", "Use a variable for your name", "Add separators like '---'"],
      difficulty: "Easy"
    },
    socialPost: {
      headline: "🐍 Day 1: I Just Wrote My First Python Code!",
      body: "I've officially started my journey to master Python in 30 days. Today was all about setup and the classic 'Hello World'. \n\nIt feels amazing to see the computer do exactly what I tell it to. I'm using VS Code as my editor. Who else is learning code this year?",
      imagePrompt: "Screenshot of VS Code with 'Hello World' in terminal.",
      hashtags: ["#Python", "#CodingJourney", "#100DaysOfCode", "#LearnToCode"],
      engagementQuestion: "What was the first programming language you ever tried?"
    },
    monetizationTip: "Create a 'Python Setup Guide' PDF or offer 1-on-1 setup help on Fiverr for absolute beginners.",
    resources: [
      { title: "Python.org Downloads", url: "https://python.org" },
      { title: "VS Code Setup", url: "https://code.visualstudio.com" }
    ],
    troubleshooting: [
      { issue: "SyntaxError: EOL while scanning string literal", solution: "You likely forgot to close a quote mark." },
      { issue: "Command not found: python", solution: "Try using 'python3' or ensure Python is added to your system PATH." }
    ]
  },
  {
    day: 2,
    title: "Variables & Data Types",
    category: "Basics",
    description: "Understanding how to store information using strings, integers, floats, and booleans.",
    theory: "Variables are containers for storing data values. Python has no command for declaring a variable; it is created the moment you assign a value to it.",
    codeSnippet: `# Day 2: Variables\n\nname = "Alex"       # String\nage = 28            # Integer\nheight = 5.9        # Float\nis_student = True   # Boolean\n\nprint(f"User: {name}, Age: {age}")\nprint(f"Is Student? {is_student}")\n\n# Type checking\nprint(type(height))`,
    expectedOutput: `User: Alex, Age: 28\nIs Student? True\n<class 'float'>`,
    miniProject: {
      title: "Tip Calculator",
      description: "Build a program that takes a bill amount and calculates the total with a 15% tip.",
      requirements: ["Store bill amount in a variable", "Calculate tip", "Print total"],
      difficulty: "Easy"
    },
    socialPost: {
      headline: "💡 Understanding Python Variables",
      body: "Day 2 of Python! Learned how to store data using variables. It's like labeling boxes in a warehouse. \n\nDid you know Python is dynamically typed? You don't need to tell it that '5' is a number, it just knows!",
      imagePrompt: "Infographic showing boxes labeled 'String', 'Int', 'Bool' with contents inside.",
      hashtags: ["#PythonTips", "#DevCommunity", "#CodingLife"],
      engagementQuestion: "Dynamic vs Static typing: Which do you prefer and why?"
    },
    monetizationTip: "Create flashcards for programming concepts and sell them on Gumroad.",
    resources: [
      { title: "W3Schools Python Variables", url: "https://w3schools.com" }
    ],
    troubleshooting: [
      { issue: "TypeError: can only concatenate str (not 'int') to str", solution: "Convert the number to a string using str() or use f-strings." }
    ]
  },
  {
    day: 3,
    title: "Control Flow: If/Else",
    category: "Basics",
    description: "Making decisions in your code based on conditions.",
    theory: "If/Else statements allow your program to execute different blocks of code based on whether a condition is true or false.",
    codeSnippet: `# Day 3: Decision Making\n\nscore = 85\n\nif score >= 90:\n    grade = "A"\nelif score >= 80:\n    grade = "B"\nelse:\n    grade = "C"\n\nprint(f"Score: {score}, Grade: {grade}")`,
    expectedOutput: `Score: 85, Grade: B`,
    miniProject: {
      title: "Password Checker",
      description: "Script that checks if a password meets length requirements.",
      requirements: ["Variable for password", "Check if length > 8", "Print success or error"],
      difficulty: "Easy"
    },
    socialPost: {
      headline: "🚦 How Computers Make Decisions",
      body: "Day 3: Logic! Implemented If/Else statements today. This is the brain of any program. If this happens -> Do that.\n\nI built a simple grade calculator. Next step: Loops!",
      imagePrompt: "Flowchart showing a Yes/No decision path.",
      hashtags: ["#Logic", "#PythonCode", "#Programming"],
      engagementQuestion: "What's the most complex 'if' logic you've had to write?"
    },
    monetizationTip: "Write a blog post: 'Python Logic for Beginners' and use affiliate links for hosting.",
    resources: [],
    troubleshooting: [
      { issue: "IndentationError", solution: "Python relies on whitespace. Ensure your if/else blocks are indented consistently (usually 4 spaces)." }
    ]
  },
  {
    day: 4,
    title: "Loops & Iterations",
    category: "Basics",
    description: "Repeating tasks efficiently using For and While loops.",
    theory: "Loops allow you to repeat a block of code multiple times. Use 'for' to iterate over a sequence (like a list) and 'while' to repeat as long as a condition is true.",
    codeSnippet: `# Day 4: Loops\n\nprint("Countdown:")\nfor i in range(5, 0, -1):\n    print(i)\nprint("Blastoff!")\n\nfruits = ["apple", "banana", "cherry"]\nfor fruit in fruits:\n    print(f"I like {fruit}")`,
    expectedOutput: `Countdown:\n5\n4\n3\n2\n1\nBlastoff!\nI like apple\nI like banana\nI like cherry`,
    miniProject: {
      title: "Multiplication Table Generator",
      description: "Ask for a number and print its multiplication table up to 10.",
      requirements: ["Use a loop", "Format output clearly"],
      difficulty: "Medium"
    },
    socialPost: {
      headline: "🔄 The Power of Automation: Loops",
      body: "Why write the same code 10 times when you can write a loop once? Day 4 was mind-blowing. \n\nI learned 'For' and 'While' loops. It's amazing how fast a computer can count to a million.",
      imagePrompt: "Video of a terminal scrolling numbers rapidly.",
      hashtags: ["#Automation", "#PythonLoops", "#Coding"],
      engagementQuestion: "Do you prefer For loops or While loops? 🧐"
    },
    monetizationTip: "Offer simple automation scripts (like file renaming loops) on Upwork.",
    resources: [],
    troubleshooting: [
      { issue: "Infinite Loop", solution: "Ensure your 'while' loop condition eventually becomes False, or the program will run forever." }
    ]
  }
];

export const PROJECTS_DATA: ProjectStatus[] = [
  { id: 'p1', day: 1, title: "Personal Business Card", status: 'Completed', description: "CLI Output formatting" },
  { id: 'p2', day: 2, title: "Tip Calculator", status: 'Completed', description: "Math & Variables" },
  { id: 'p3', day: 3, title: "Password Checker", status: 'In Progress', description: "Conditionals" },
  { id: 'p4', day: 4, title: "Multiplication Table", status: 'Pending', description: "Loops" },
];