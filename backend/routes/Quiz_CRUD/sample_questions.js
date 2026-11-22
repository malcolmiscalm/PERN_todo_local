import { quizPool } from "../../db.js";

export default async function sampleQuestions(req, res) {
    try {
        // Can only use the parameters that are defined in the database function. Only use : renaming when frontend parameters are different from the database function parameters.
        const {
            p_sampling_mode,
            p_total_questions,
            p_main_categories,
            p_kc_subcategories
        } = req.body; // Rename the parameters in the request body to match the database function parameters
        const table = await quizPool.query(
              'SELECT * FROM \"AWS_KC_schema\".sample_questions($1, $2, $3::jsonb, $4::jsonb)',
              [p_sampling_mode,
               p_total_questions,  
               p_main_categories ? JSON.stringify(p_main_categories) : null,
               p_kc_subcategories ? JSON.stringify(p_kc_subcategories) : null],
            );
        res.json(table.rows);
    } catch (error) {
          console.error('Error fetching sample questions:', error);

        res.status(500).json({
            error: error.message,
            detail: error.detail,
            code: error.code,
            hint: error.hint
        });
    }
}
               