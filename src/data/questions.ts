export type Question = {
  id: number;
  question: string;
  options: string[];
  answerIndex?: number;
};

export const questions: Question[] = [
  {
    id: 1,
    question: "Which icon is commonly used for cloud storage?",
    options: ["Microsoft Word", "Dropbox", "Excel", "OneNote"],
    answerIndex: 1,
  },
  {
    id: 2,
    question: "Which tool helps with version control?",
    options: ["Figma", "GitHub", "Photoshop", "Notepad"],
    answerIndex: 1,
  },
  {
    id: 3,
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    answerIndex: 1,
  },
  {
    id: 4,
    question: "What does 'API' stand for?",
    options: [
      "Application Programming Interface",
      "App Program Input",
      "Access Point Interface",
      "Advanced Programming Interface",
    ],
    answerIndex: 0,
  },
];
