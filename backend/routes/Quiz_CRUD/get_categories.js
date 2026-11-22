import {quizPool} from "../../db.js"

export default async function getCategories(req, res) {
  try {
    // Extract the return type from the request parameters
    const { p_return_type } = req.query;
    const table = await quizPool.query(
      'SELECT * FROM \"AWS_KC_schema\".get_categories_by_type($1)',
      [p_return_type]
    );
    // Map the rows to return a clean array of strings
    const categories = table.rows.map(e_row => e_row.subcategory_path);
    res.json(categories);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error wth omg !");
  }
}

