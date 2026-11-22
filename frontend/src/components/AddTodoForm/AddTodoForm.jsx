import styles from "./AddTodoForm.module.css";

function AddTodoForm({
  prop_description,
  prop_setDescription,
  prop_onSubmitForm,
}) {
  return (
    <form
      onSubmit={prop_onSubmitForm}
      className={`${styles["add-todo-form"]} shadow-xl/30`}
    >
      <textarea
        className={styles["main-input"]}
        type="text"
        value={prop_description}
        onChange={(e) => prop_setDescription(e.target.value)}
        placeholder="What needs to be done?"
        required
      />
      <button className={styles["my_button"]}>Add Task</button>
    </form>
  );
}

export default AddTodoForm;
