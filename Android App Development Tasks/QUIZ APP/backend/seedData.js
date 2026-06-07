const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Quiz = require('./models/Quiz');

dotenv.config();

const quizzes = [
  {
    title: "General Knowledge",
    description: "Test your knowledge across various topics.",
    category: "General",
    questions: [
      {
        questionText: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correctAnswerIndex: 2
      },
      {
        questionText: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Saturn"],
        correctAnswerIndex: 1
      },
      {
        questionText: "Who wrote 'Romeo and Juliet'?",
        options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
        correctAnswerIndex: 1
      }
    ]
  },
  {
    title: "Programming Basics",
    description: "Assess your fundamental programming skills.",
    category: "Technology",
    questions: [
      {
        questionText: "Which language is primarily used for web development styling?",
        options: ["HTML", "Python", "CSS", "C++"],
        correctAnswerIndex: 2
      },
      {
        questionText: "What does 'JS' stand for?",
        options: ["Just Script", "JavaScript", "JavaSource", "JollyScript"],
        correctAnswerIndex: 1
      },
      {
        questionText: "Which symbol is used for comments in most languages?",
        options: ["
        correctAnswerIndex: 0
      }
    ]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');
    
    await Quiz.deleteMany({});
    console.log('Cleared existing quizzes.');
    
    await Quiz.insertMany(quizzes);
    console.log('Seeded database with sample quizzes.');
    
    mongoose.connection.close();
    console.log('Seeding completed and connection closed.');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
