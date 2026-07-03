import { useState } from "react";
import QuestionList from "./QuestionList";
import "./Quiz.css";
const Quiz = () => {
  const questions = [
    {
      question: "what is react?",
      options: [
        "css framework",
        "react lib",
        "react framework",
        "testing tool",
      ],
      answer: "react lib",
    },

    {
      question: "what is 2+2?",
      options: ["4", "6", "8", "10"],
      answer: "4",
    },
    {
      question: "What is 5 + 3?",
      options: ["6", "7", "8", "9"],
      answer: "8",
    },
    {
      question: "What is the capital of India?",
      options: ["Mumbai", "Delhi", "Kolkata", "Chennai"],
      answer: "Delhi",
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Earth", "Mars", "Venus", "Jupiter"],
      answer: "Mars",
    },
    {
      question: "What is 10 - 4?",
      options: ["5", "6", "7", "8"],
      answer: "6",
    },
    {
      question: "Which is the largest ocean?",
      options: ["Atlantic", "Indian", "Pacific", "Arctic"],
      answer: "Pacific",
    },
    {
      question: "How many days are there in a week?",
      options: ["5", "6", "7", "8"],
      answer: "7",
    },
    {
      question: "What is 9 × 2?",
      options: ["16", "17", "18", "20"],
      answer: "18",
    },
    {
      question: "Which animal is called the King of the Jungle?",
      options: ["Tiger", "Lion", "Elephant", "Bear"],
      answer: "Lion",
    },
    {
      question: "What is the boiling point of water?",
      options: ["90°C", "95°C", "100°C", "110°C"],
      answer: "100°C",
    },
    {
      question: "Which language is used for web page structure?",
      options: ["CSS", "JavaScript", "HTML", "Python"],
      answer: "HTML",
    },
    {
      question: "What is 15 + 10?",
      options: ["20", "25", "30", "35"],
      answer: "25",
    },
    {
      question: "Which gas do plants absorb?",
      options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
      answer: "Carbon Dioxide",
    },
    {
      question: "How many months are there in a year?",
      options: ["10", "11", "12", "13"],
      answer: "12",
    },
    {
      question: "Which is the smallest prime number?",
      options: ["0", "1", "2", "3"],
      answer: "2",
    },
    {
      question: "Which bird is known for mimicking human speech?",
      options: ["Crow", "Parrot", "Pigeon", "Peacock"],
      answer: "Parrot",
    },
    {
      question: "What is 20 ÷ 4?",
      options: ["4", "5", "6", "7"],
      answer: "5",
    },
    {
      question: "Which is the fastest land animal?",
      options: ["Tiger", "Leopard", "Cheetah", "Horse"],
      answer: "Cheetah",
    },
    {
      question: "Which color is formed by mixing red and blue?",
      options: ["Green", "Purple", "Orange", "Yellow"],
      answer: "Purple",
    },
    {
      question: "What is the square root of 81?",
      options: ["7", "8", "9", "10"],
      answer: "9",
    },
    {
      question: "Which planet is closest to the Sun?",
      options: ["Earth", "Venus", "Mercury", "Mars"],
      answer: "Mercury",
    },
    {
      question: "Which organ pumps blood in the body?",
      options: ["Brain", "Heart", "Lungs", "Kidney"],
      answer: "Heart",
    },
    {
      question: "How many hours are there in a day?",
      options: ["12", "18", "24", "30"],
      answer: "24",
    },
    {
      question: "Which is the national animal of India?",
      options: ["Lion", "Elephant", "Tiger", "Peacock"],
      answer: "Tiger",
    },
    {
      question: "What is 7 × 7?",
      options: ["42", "48", "49", "56"],
      answer: "49",
    },
    {
      question: "Which programming language is mainly used with React?",
      options: ["Python", "JavaScript", "C++", "Java"],
      answer: "JavaScript",
    },
    {
      question: "Which continent is India located in?",
      options: ["Europe", "Africa", "Asia", "Australia"],
      answer: "Asia",
    },
    {
      question: "What is 100 - 45?",
      options: ["50", "55", "60", "65"],
      answer: "55",
    },
    {
      question: "Which shape has three sides?",
      options: ["Square", "Circle", "Triangle", "Rectangle"],
      answer: "Triangle",
    },
    {
      question: "Which is the largest mammal?",
      options: ["Elephant", "Blue Whale", "Giraffe", "Shark"],
      answer: "Blue Whale",
    },
    {
      question: "What does CSS stand for?",
      options: [
        "Computer Style Sheets",
        "Creative Style System",
        "Cascading Style Sheets",
        "Color Style Sheets",
      ],
      answer: "Cascading Style Sheets",
    },
  ];
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const handleClick = (option) => {
    setCurrentAnswer(option);
    if (option === questions[currentQuestionIndex].answer) {
      setScore(score + 1);
    }
  };
  const handleNextQuestion = () => {
    setCurrentQuestionIndex(currentQuestionIndex + 1);
    setCurrentAnswer(null);
  };
  return (
    <div>
      {currentQuestionIndex < questions.length ? (
        <div>
          <QuestionList
            question={questions[currentQuestionIndex].question}
            options={questions[currentQuestionIndex].options}
            handleClick={handleClick}
            currentAnswer={currentAnswer}
          />
          <button
            disabled={currentAnswer === null}
            className={currentAnswer === null ? "button-disable" : "button"}
            onClick={handleNextQuestion}
          >
            Next Question
          </button>
        </div>
      ) : (
        <div>Your Score Is:{score}</div>
      )}
    </div>
  );
};
export default Quiz;
