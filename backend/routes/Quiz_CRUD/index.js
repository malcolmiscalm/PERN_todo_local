import { Router } from "express";
import getCategories from "./get_categories.js";
import sampleQuestions from "./sample_questions.js";

const QuizCRUDRouter = Router();

QuizCRUDRouter.get("/categories", getCategories);
QuizCRUDRouter.post("/sample-questions", sampleQuestions); // Assuming you have a function to handle this route

export default QuizCRUDRouter;