import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../api.js";
import { main_door } from "../../../shared.js";
import { useQuiz } from "../contexts/QuizContext.jsx";

import AddTodoForm from "../components/AddTodoForm/AddTodoForm.jsx";
import EditingTodo from "../components/EditingTodo/EditingTodo.jsx";
import DisplayTodo from "../components/DisplayTodo/DisplayTodo.jsx";

function Home() {
  // Holds the list of todos fetched from the backend
  const [todos, setTodos] = useState([]);

  // These are OnChange setters that track the state variable in the input fields
  // description is the input field for adding a new todo
  const [description, setDescription] = useState("");
  // editedText is the input field for editing an existing todo
  const [editedText, setEditedText] = useState("");

  // editingTodo is the id of the todo currently being edited, or null if no todo is being edited
  const [editingTodo, setEditingTodo] = useState(null);
  const [error, setError] = useState(null);

  const [loading, setLoading] = useState(false);

  const {
        questions,
        // setQuestions,
        quizScore,
        // setQuizScore,
        
        } = useQuiz();



  const getTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      // Mapped to router.get("/", async (req, res) => {}
      const res = await axios.get(`${API_URL}${main_door}/basic`);
      setTodos(res.data);
      console.log(res.data);
    } catch (err) {
      console.error(err.message);
      setError("Failed to fetch todos. Please try again later.");
    } finally {
      setLoading(false);
    }
  };
  // Renders the todos when the page is loaded for the first time only.
  useEffect(() => {
    getTodos();
  }, []);

  // Function to handle form submission for adding a new todo
  // After pressing 'Add Task' button, the new todo is added to the database and displayed in the list
  const onSubmitForm = async (e) => {
    e.preventDefault();
    if (!description.trim()) return;
    try {
      setError(null);
      // Mapped to router.post("/", (req, res) => {
      const res = await axios.post(`${API_URL}${main_door}/basic`, {
        description: description.trim(),
        completed: false,
      });
      setTodos([...todos, res.data]);
      setDescription("");
    } catch (err) {
      console.error(err.message);
      setError("Failed to add todo. Please try again.");
    }
  };

  const deleteTodo = async (id) => {
    try {
      setError(null);
      // UPDATE_SECTION : Mapped to router.put("/:id", async (req, res) => {
      // await axios.delete(`${API_URL}${main_door}/${id}`);
      await axios.post(
        `${API_URL}${main_door}/advanced/create-delete-audit-log/${id}`,
      );
      setTodos(todos.filter((todo) => todo.todo_id !== id));
    } catch (err) {
      console.error(err.message);
      setError("Failed to delete todo. Please try again.");
    }
  };

  const handleEditAudit = async (e, id) => {
    console.log("🔥 handleEditAudit fired");
    console.log("ID:", id);
    // 1. Get the button that triggered the submit
    const button = e.currentTarget;
    // 2. Extract the custom data attribute, alternatively :  button?.getAttribute("data-edit-operation")
    const my_buttonType = button?.dataset.editOperation || "UNDEFINED"; // JavaScript automatically converts attribute into camelCase in the dataset object.

    console.log("Operation:", my_buttonType);

    try {
      // Find the current todo based on the id passed to the function
      // Ensures only one todo is being edited at a time, and prevents errors when multiple todos are being edited simultaneously.
      const currentTodo = todos.find((todo) => todo.todo_id === id);
      console.log("Current todo:", currentTodo);
      if (!currentTodo) {
        throw new Error(`Todo with id ${id} not found`);
      }

      setError(null);

      let payload;
      // -----------------------------
      // UPDATE DESCRIPTION
      // -----------------------------
      if (my_buttonType === "UPDATE-DESCRIPTION") {
        const trimmedText = editedText.trim();

        // Prevent duplicate audit entries
        if (currentTodo.description === trimmedText) {
          setEditingTodo(null);
          setEditedText("");
          return;
        }

        payload = {
          editOperation: my_buttonType,
          description: trimmedText,
          completed: currentTodo.completed,
          remarks: `Changed description from "${currentTodo.description}" to "${trimmedText}"`,
        };
        // -----------------------------
        // UPDATE TOGGLE
        // -----------------------------
      } else if (my_buttonType === "UPDATE-TOGGLE") {
        payload = {
          editOperation: my_buttonType,
          description: currentTodo.description,
          completed: !currentTodo.completed,
          remarks: `Toggled completed status from "${currentTodo.completed}" to "${!currentTodo.completed}"`,
        };
        // -----------------------------
        // UNKNOWN OPERATION
        // -----------------------------
      } else {
        throw new Error(`Unknown edit operation: ${my_buttonType}`);
      }
      // -----------------------------
      // CALL API FIRST
      // -----------------------------
      await axios.put(
        `${API_URL}${main_door}/advanced/update-audit-log/${id}`,
        payload,
      );
      // -----------------------------
      // UPDATE FRONTEND STATE
      // ONLY AFTER API SUCCESS
      // -----------------------------
      setTodos(
        todos.map((todo) =>
          todo.todo_id === id
            ? {
                ...todo,
                description: payload.description,
                completed: payload.completed,
              }
            : todo,
        ),
      );
      // Clear editing state
      setEditingTodo(null);
      setEditedText("");
    } catch (err) {
      console.error(err.message);
      setError("Failed to update todo. Please try again.");
    }
  };

  return (
    <div className=" absolute-container">
      <div className="form-area">
        <div className="score-display">
          <h4>{quizScore}/{questions.length}</h4>
        </div>
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          MALCOLM'S TODO LIST
        </h1>
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
            {error}
          </div>
        )}
        <AddTodoForm
          prop_description={description}
          prop_setDescription={setDescription}
          prop_onSubmitForm={onSubmitForm}
        />
        <div>
          {" "}
          {/* List all the todos in the database */}
          {loading ? (
            <div>
              <p className="text-gray-600">Loading tasks...</p>
            </div>
          ) : todos.length === 0 ? (
            <p className="text-gray-600">No tasks available. Add a new task!</p>
          ) : (
            <div className="flex flex-col gap-y-4">
              {todos.map(
                (
                  todo, // For each todo, check if it is being edited or displayed normally
                ) => (
                  <div key={todo.todo_id} className="pb-4">
                    {/* Conditional rendering: If the todo is being edited, show the input field and save/cancel buttons */}
                    {editingTodo === todo.todo_id ? (
                      <EditingTodo
                        todo_prop={todo}
                        editedText_prop={editedText}
                        setEditedText_prop={setEditedText}
                        setEditingTodo_prop={setEditingTodo}
                        handleEditAudit_prop={handleEditAudit}
                      />
                    ) : (
                      <DisplayTodo
                        todo_prop={todo}
                        setEditedText_prop={setEditedText}
                        setEditingTodo_prop={setEditingTodo}
                        handleEditAudit_prop={handleEditAudit}
                        deleteTodo_prop={deleteTodo}
                      />
                    )}
                  </div>
                ),
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
