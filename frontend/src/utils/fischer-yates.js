export function shuffleQuestionOptions(questionObj) {
  // 1. Pair each option with its original index
  const pairedOptions = questionObj.Options.map((option, index) => ({
    text: option,
    isCorrect: questionObj.Correct_Indices.includes(index)
  }));
  console.log("1.) Paired Options before shuffle:", pairedOptions); // Debugging line

  // 2. Perform the Fisher-Yates shuffle
  for (let i = pairedOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairedOptions[i], pairedOptions[j]] = [pairedOptions[j], pairedOptions[i]];
  }

  // 3. Extract the shuffled options and recalculate Correct_Indices
  const shuffledOptions = [];
  const updatedCorrectIndices = [];

  pairedOptions.forEach((item, newIndex) => {
    shuffledOptions.push(item.text);
    if (item.isCorrect) {
      updatedCorrectIndices.push(newIndex);
    }
  });

  // 4. Return a new object without mutating the original
  return {
    ...questionObj,
    Options: shuffledOptions,
    Correct_Indices: updatedCorrectIndices
  };
}

// --- Example Usage ---
const questionDataObj = {
  index: 11,
  Main_Category: "Cloud Foundations",
  KC_Subcategory: "KC - Development Team Roles",
  Question_Number: 2,
  Question: "Which job role writes code and runs initial tests to confirm that the product works?",
  Options: [
    "Database administrator",
    "Software developer",
    "Analyst",
    "Quality assurance engineer"
  ],
  Correct_Answers: ["Software developer"],
  Correct_Indices: [1],
  Correct_Count: 1
};


const questionsArray = [{
    "index": "4",
    "Main_Category": "Cloud Foundations",
    "KC_Subcategory": "KC - Introduction to Cloud Computing",
    "Question_Number": "5",
    "Question": "Which of the following are examples of operating systems? (Select TWO.)",
    "Options": [
        "MySQL Server",
        "Amazon Elastic Compute Cloud (Amazon EC2)",
        "Amazon Linux 2",
        "iOS",
        "Oracle"
    ],
    "Correct_Answers": [
        "Amazon Linux 2",
        "iOS"
    ],
    "Correct_Indices": [
        2,
        3
    ],
    "Correct_Count": "2"
},
{
    "index": "1",
    "Main_Category": "Cloud Foundations",
    "KC_Subcategory": "KC - Introduction to Cloud Computing",
    "Question_Number": "2",
    "Question": "What is the role of the motherboard in a computer system?",
    "Options": [
        "It displays information on the screen.",
        "It runs a set of instructions.",
        "It connects all the components.",
        "It stores data."
    ],
    "Correct_Answers": [
        "It connects all the components."
    ],
    "Correct_Indices": [
        2
    ],
    "Correct_Count": "1"
}]

export function shuffleArrayOfObjects(questionsArray) {
  return questionsArray.map(shuffleQuestionOptions);
}

// Example usage of the shuffleArrayOfObjects function
const shuffledQuestionsArray = shuffleArrayOfObjects(questionsArray);
console.log('2.) Shuffled Questions Array:', shuffledQuestionsArray);

// Example usage of the shuffleQuestionOptions function
// const shuffledQuestion = shuffleQuestionOptions(questionDataObj);
// console.log(shuffledQuestion);