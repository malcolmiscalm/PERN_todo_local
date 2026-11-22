//...otherwise, show theimport { MdOutlineDone } from "react-icons/md";
import { MdModeEditOutline, MdOutlineDone } from "react-icons/md";
import { FaTrash } from "react-icons/fa6";

function DisplayTodo({
  todo_prop,
  setEditedText_prop,
  setEditingTodo_prop,
  handleEditAudit_prop,
  deleteTodo_prop,
}) {
  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-x-4 overflow-hidden">
        <button // Toggle Button
          type="button"
          onClick={(e) => handleEditAudit_prop(e, todo_prop.todo_id)}
          className={`radio-button flex-shrink-0 h-6 w-6 border-2 rounded-full flex items-center justify-center ${
            todo_prop.completed
              ? "bg-green-500 border-green-500 text-white"
              : "border-gray-300 hover:border-blue-400"
          }`}
          data-edit-operation="UPDATE-TOGGLE"
        >
          {todo_prop.completed && <MdOutlineDone size={16} />}
        </button>
        {/* Display the todo description */}
        <span>{todo_prop.description}</span>
      </div>
      <div className="flex gap-x-2">
        <button // Pencil/Edit Button
          onClick={() => {
            setEditingTodo_prop(todo_prop.todo_id); // editingTodo is the id of the todo being edited, so we can conditionally render the EditingTodo component for that specific todo
            setEditedText_prop(todo_prop.description);
          }}
          className="p-2 text-blue-500 hover:text-blue-700 rounded-lg hover:bg-blue-50 duration-200"
        >
          <MdModeEditOutline />
        </button>
        <button
          onClick={() => deleteTodo_prop(todo_prop.todo_id)}
          className="p-2 text-red-500 hover:text-red-700 rounded-lg hover:bg-red-50 duration-200"
        >
          <FaTrash />
        </button>
      </div>
    </div>
  );
}
export default DisplayTodo;
