import { MdOutlineDone } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import styles from "./EditingTodo.module.css";

function EditingTodo({
  todo_prop,
  editedText_prop,
  setEditedText_prop,
  setEditingTodo_prop,
  handleEditAudit_prop,
}) {
  return (
    <>
      <div className={styles["flex-parent"]}>
        <input
          className={`${styles["input-field-flex-child"]} focus:ring-2 focus:ring-blue-500 focus:outline-none focus:border-blue-500`}
          type="text"
          value={editedText_prop}
          onChange={(e) => setEditedText_prop(e.target.value)}
        />
        <div>
          {/* Save button */}
          <button
            type="button"
            onClick={(e) => handleEditAudit_prop(e, todo_prop.todo_id)}
            className="px-4 py-2 bg-green-500 text-white rounded-lg mr-2 mt-2 hover:bg-green-600 duration-200"
            data-edit-operation="UPDATE-DESCRIPTION"
          >
            <MdOutlineDone />
          </button>

          {/* Cancel button */}
          <button
            type="button"
            
            onClick={() => setEditingTodo_prop(null)} // Cancel editing and revert to the original todo 
            className="px-4 py-2 bg-gray-500 text-white rounded-lg mt-2 hover:bg-gray-600 duration-200"
          >
            <IoClose />
          </button>
        </div>
      </div>
    </>
  );
}

export default EditingTodo;
