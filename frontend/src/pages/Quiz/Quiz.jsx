import { useState, useEffect } from "react";
import axios from "axios";
import { API_URL } from "../../api.js";
import { main_door } from "../../../../shared.js"; 

import { shuffleQuestionOptions, shuffleArrayOfObjects } from '../../utils/fischer-yates.js'; // Import the utility function
import { useQuiz } from "../../contexts/QuizContext.jsx";

import styles from "./Quiz.module.css";

function Quiz() {

    // Radio button state for quiz type selection
    const [quizType, setQuizType] = useState("KC_SUBCATEGORY"); // Default return type
    const handleQuizTypeChange = (e) => {
        setQuizType(e.target.value);
        setSelectedList([]); // Reset selections when type changes

        // Reset the saved quiz state - WE DO NOT NEED ANY OF THESE
        // window.localStorage.removeItem('MY_APP_STATE');
        // window.localStorage.setItem('MY_APP_STATE', JSON.stringify({}));

        setSelectedAnswers_di({});
        setGradedQuestions_di({});
        setQuizScore(0);

        setQuestions([]);
        setShowQuestions(false);
        setError(null);
    };  
    // How many questions to display
    const [question_number, setQuestion_number] = useState(1); // Track the current question number
    // 2. Define the onChange handler function
    const handleQuestionChange = (event) => {
        setQuestion_number(Number(event.target.value));
    };

    // State for categories fetched from the backend and the user's selected categories
    const [categories, setCategories] = useState([]);
    // Mutually exclusive state for the selected categories list, which is updated when the user selects or removes items from the dropdown.
    const [selectedList, setSelectedList] = useState([]);


    // CONTEXT : Track the fetched questions from the backend
    // const [questions, setQuestions] = useState([]); 
    

    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false); // Track submission state

    const [showQuestions, setShowQuestions] = useState(false); // Track whether to show questions after submission

    // State to track the user's selected answers for each question
    // Dict with question index aka PK as key and an array of selected option indices as value
    const [selectedAnswers_di, setSelectedAnswers_di] = useState({});
    const [gradedQuestions_di, setGradedQuestions_di] = useState({});

    // CONTEXT : 
    // const [quizScore, setQuizScore] = useState(0);

    const {
        questions,
        setQuestions,
        // quizScore,
        setQuizScore,
        
        } = useQuiz();

    

    const getCategories = async () => {
        try {
            setLoading(true);
            setError(null);
            // Alternatively, if using post request send payload in the body: { p_return_type: quizType }, and use req.body in the backend instead of req.query
            const res = await axios.get(`${API_URL}${main_door}/quiz/categories`, {
                params: {
                    p_return_type: quizType
                }
            });
            setCategories(res.data);
            console.log(res.data);
        } catch (err) { 
            console.error(err.message);
            setError("Failed to fetch categories. Please try again later.");
        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() => {
        getCategories();
    }, [quizType]); // Fetch categories whenever quizType changes

    const handleDropdownChange = (e) => {
        const chosenCategory = e.target.value;

        // If no category is chosen, exit the function early
        if (!chosenCategory) return;

        setSelectedList((prevList) => {
            // Check if the chosen category is already in the selected list to avoid duplicates
            if (prevList.includes(chosenCategory)) {
                return prevList;
            } else { // Append the chosen category to the selected list if it's not already present
                return [...prevList, chosenCategory];
            }
        });
       // Remove the chosen category from the available categories to prevent it from being selected again
        setCategories((prevCategories) =>
            prevCategories.filter(e_category => e_category !== chosenCategory)
        );
    };

    const handleRemoveItem = (indexToRemove) => {
        // Get the item to be removed from the selected list by its index
        const removedItem = selectedList[indexToRemove];
        // Update the selected list
        setSelectedList((prevList) =>
            // Subtract the item at the specified index from the selected list
            prevList.filter((_, index) => index !== indexToRemove) 
        );
        // Add the removed item back to the available categories
        setCategories((prevCategories) => [...prevCategories, removedItem]);
    };

    // New function to submit the selected list to the backend
    const handleSubmitGenerateQuiz = async (e) => {
        e.preventDefault(); // Prevent page refresh if inside a form
        
        if (selectedList.length === 0) {
            setError("Please select at least one category before submitting.");
            return;
        }

        try {
            setIsSubmitting(true);
            setError(null);

            let payload;
            if (quizType === "MAIN_CATEGORY") {
                payload = { p_main_categories: selectedList,
                            p_sampling_mode: quizType, // Ensure the other parameter is null to avoid backend errors
                            p_kc_subcategories: null,
                            p_total_questions: question_number }; // Ensure the other parameter is null to avoid backend errors
        
            } else if (quizType === "KC_SUBCATEGORY") {
                const formatedselectedList = selectedList.map((item) => (item.split("|")[1] ? item.split("|")[1].trim() : item));
                payload = { p_kc_subcategories: formatedselectedList, // Trim the text after the last '|' character in the string, if it exists, otherwise use the whole string
                            p_sampling_mode: quizType, // Ensure the other parameter is null to avoid backend errors
                            p_main_categories: null,
                            p_total_questions: question_number }; // Ensure the other parameter is null to avoid backend errors
                 };
            
            console.log("Payload to send:", payload);
            // Ready to send the payload to the backend
            const res = await axios.post(`${API_URL}${main_door}/quiz/sample-questions`,
                     payload);

            console.log("GET RESPONSE:", res.data);
            console.log("IS ARRAY:", Array.isArray(res.data));
            // Update the questions state with the fetched data

            // Shuffle the questions once when receiving the response
            const shuffledQuestions = shuffleArrayOfObjects(res.data);

            setQuestions(shuffledQuestions);
            setShowQuestions(true); // Show the questions after successful submission
            console.log("Questions state updated:", questions);
             // Optional: Clear selection after successful submission
            setSelectedList([]);

            console.log("Submission successful:", questions);
        }
          catch (err) {
            console.error(err.message);
            setError("Failed to submit choices. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    const handleAnswerChange = (questionKey, optionIndex, isChecked) => {
    setSelectedAnswers_di((prevAnswers) => {
        // currentAnswers is an array of selected option indices,
        // prevAnswers alias for selectedAnswers, is an object with questionKey as key and an array of selected option indices as value
        const currentAnswers = prevAnswers[questionKey] || [];

        const updatedAnswers = isChecked
            ? [...currentAnswers, optionIndex]
            : currentAnswers.filter(index => index !== optionIndex);

        return {
            ...prevAnswers,
            [questionKey]: updatedAnswers
        };
    });
    }; 
    
    const handleQuestionSubmit = (e, question) => {
        e.preventDefault();

        const questionKey = question.index;

        // Prevent duplicate grading
        if (gradedQuestions_di[questionKey]) return;

        // Retrieve the user's selected option indices
        const userAnswers_li = selectedAnswers_di[questionKey] || [];

        // Retrieve the correct option indices
        const correctAnswers_li = question.Correct_Indices.map(x => Number(x));

        // Mark this question as graded
        setGradedQuestions_di((prev) => ({
            ...prev,
            [questionKey]: true
        }));

        // Score a point if selected all correct options
        const isFullyCorrect = userAnswers_li.length === correctAnswers_li.length &&
                               correctAnswers_li.every(index => userAnswers_li.includes(index));

        if (isFullyCorrect) {
            setQuizScore((score) => score + 1);
        }

        console.log("User answers:", userAnswers_li);
        console.log("Correct answers:", correctAnswers_li);
    };

    const [hasLoaded, setHasLoaded] = useState(false);

    // 2. Load all quiz states once after mount
    useEffect(() => {
    const savedData = window.localStorage.getItem('MY_APP_STATE');
    if (savedData !== null) {
        const parsed = JSON.parse(savedData);
        setShowQuestions(parsed.showQuestions ?? false);
        setQuestions(parsed.questions ?? []);
        setSelectedAnswers_di(parsed.selectedAnswers_di ?? {});
        setGradedQuestions_di(parsed.gradedQuestions_di ?? {});
                            }
        setHasLoaded(true);
                    }, []);

    // 1. Save all quiz states whenever any of them change (only after initial load)
    useEffect(() => {
    if (!hasLoaded) return;
        const stateToSave = {
            showQuestions,
            questions,
            selectedAnswers_di,
            gradedQuestions_di,
                            };
        window.localStorage.setItem('MY_APP_STATE', JSON.stringify(stateToSave));
            }, [hasLoaded, showQuestions, questions, selectedAnswers_di, gradedQuestions_di]);



    let questionHTML = null;
    if (showQuestions) {
        questionHTML = (
            <div className="questions-container">
                <h2>Sample Questions</h2>
                {/* Render the questions here */}
                {questions.map((question, index) => (
                    <div key={index} className="question-item">
                        <div className={styles["topic-banner"]}>
                            <li> {question.Main_Category}   </li>
                            <li> {question.KC_Subcategory}  </li>
                            <li> {question.index} </li>
                        </div>
                        <h3>{`${index + 1}. ${question.Question}`}</h3>
                        {console.log("Question:", question)} {/* Debugging line */}
                        {console.log("Question options type:", typeof question.Options)} {/* Debugging line */}
                        {/* Render options if available */}
                        {/* CONVERT THE Options jsonb into an array */} 
                        {Array.isArray(question.Options) ? (
                            <ul>
                                <form onSubmit={(e) => handleQuestionSubmit(e, question)}>
                                    {question.Options.map((option, optIndex) => {
                                        // Assuming 'index' is a unique identifier for each question
                                        const questionKey = question.index; 
                                        // Check if the current option is selected for this question
                                        const isSelected = ( selectedAnswers_di[questionKey] || []).includes(optIndex); 
                                        // Check if the current option is correct
                                        const isCorrect = question.Correct_Indices.map(Number).includes(optIndex); 
                                         // Check if the question has been graded
                                        const isGraded = gradedQuestions_di[questionKey] || false;

                                        // Determine the class name based on grading and correctness
                                        let answerClassName = "";

                                        if (isGraded) {
                                            if (isSelected && isCorrect) {
                                                answerClassName = styles["correct-answer"];
                                            } else if (isSelected && !isCorrect) {
                                                answerClassName = styles["type-1-error"];
                                            } else if (!isSelected && isCorrect) {
                                                answerClassName = styles["type-2-error"];
                                            }
  
                                        }

                                        return (
                                            <li key={optIndex} className={answerClassName}>
                                                <input type="checkbox"
                                                       name={`question-${questionKey}`}
                                                       id={`question-${questionKey}-option-${optIndex}`}
                                                       value={`option-${optIndex}`}
                                                       checked={isSelected}
                                                       disabled={isGraded} // Disable the checkbox if the question has been graded
                                                       onChange={(e) => handleAnswerChange(
                                                            questionKey,
                                                            optIndex,
                                                            e.target.checked)} // Call the handler with the question key and option index
                                                />
                                                <label htmlFor={`question-${questionKey}-option-${optIndex}`}>
                                                    {option}
                                                </label><br />
                                            </li>
                                        )
                                    })}
                                    <button
                                     type="submit"
                                     disabled={gradedQuestions_di[question.index]} // Disable the submit button if the question has been graded
                                    >
                                        Submit Answer
                                    </button>
                                </form>
                            </ul>
                        ) : (
                            <p>No options available.</p>
                        )}
                    </div>
                ))}
            </div>
        );
    }


                   

    return (
        <div className="quiz-container">

            <h1>Select Quiz Categories</h1>
            
            {loading && <p>Loading categories...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}

            {/* Radio Buttons */}
            <div className="radio-buttons">
                <label>
                    <input type="radio" name="quizType" value="MAIN_CATEGORY"
                     checked={quizType === "MAIN_CATEGORY"} onChange={handleQuizTypeChange} />
                    'MAIN_CATEGORY'
                </label>
                <label>
                    <input type="radio" name="quizType" value="KC_SUBCATEGORY"
                     checked={quizType === "KC_SUBCATEGORY"} onChange={handleQuizTypeChange} />
                    'KC_SUBCATEGORY'
                </label>
            </div>


            {/* Dropdown */}
            <select onChange={handleDropdownChange} value="">
                <option value="" disabled>Choose a category...</option>
                {categories.map((category, index) => (
                    <option key={index} value={category}>{category}</option>
                ))}
            </select>

            {/* Question Number Input */}
            <div className="question-number-input">
                <label htmlFor="questionNumber">Number of Questions:</label>
                <input 
                    type="number" 
                    id="questionNumber" 
                    value={question_number} 
                    onChange={handleQuestionChange} 
                    min={selectedList.length || 1} // Minimum is either the number of selected categories or 1.
                    max="100" 
                />
            </div>

            {/* Selected Items List */}
            <div className="selected-items">
                <h3>Your Selection:</h3>
                <ul>
                    {selectedList.map((item, index) => (
                        <li key={index}>
                            {/* Bool_test ? then trim : just display the item */ }
                            {item.split("|")[1] ? item.split("|")[1].trim() : item} {/* Display only the last part of the path */}
                             <button onClick={() => handleRemoveItem(index)}>
                                Remove
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Submit Button */}
            <button 
                onClick={handleSubmitGenerateQuiz} 
                disabled={isSubmitting || selectedList.length === 0}
            >
                {isSubmitting ? "Submitting..." : "Submit Categories"}
            </button>
            {questionHTML} {/* Render questions if showQuestions is true */}
        </div>
    )                  
};

export default Quiz;