
import { createContext, useContext, useState } from "react";

const QuizContext = createContext(null);

export function QuizProvider({ children }) {

    // CONTEXT : Track the fetched questions from the backend
    const [questions, setQuestions] = useState([]); 
    // CONTEXT : 
    const [quizScore, setQuizScore] = useState(0);

    const value = {
        questions,
        setQuestions,

        quizScore,
        setQuizScore,
    };

    return (
        <QuizContext.Provider value={value}>
            {children}
        </QuizContext.Provider>
    );
}

export function useQuiz() {
    const context = useContext(QuizContext);

    if (!context) {
        throw new Error("useQuiz must be used within QuizProvider");
    }
    return context;
}
