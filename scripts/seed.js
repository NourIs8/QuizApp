require('dotenv').config();

const pool = require('../server/db');
const { quizzes } = require('../data/seed-data');

async function seed() {
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();
        for (const quiz of quizzes) {
            await connection.execute(
                `INSERT INTO quizzes
                    (slug, title_en, title_fr, title_ar, description_en, description_fr, description_ar)
                 VALUES (?, ?, ?, ?, ?, ?, ?)
                 ON DUPLICATE KEY UPDATE title_en = VALUES(title_en), title_fr = VALUES(title_fr),
                    title_ar = VALUES(title_ar), description_en = VALUES(description_en),
                    description_fr = VALUES(description_fr), description_ar = VALUES(description_ar),
                    is_published = TRUE`,
                [
                    quiz.slug,
                    quiz.title.en, quiz.title.fr, quiz.title.ar,
                    quiz.description.en, quiz.description.fr, quiz.description.ar
                ]
            );
            const [[storedQuiz]] = await connection.execute('SELECT id FROM quizzes WHERE slug = ?', [quiz.slug]);
            for (const [index, question] of quiz.questions.entries()) {
                await connection.execute(
                    `INSERT INTO questions
                        (quiz_id, slug, question_type, difficulty,
                         prompt_en, prompt_fr, prompt_ar, options_en, options_fr, options_ar,
                         answer_index, accepted_answers_en, accepted_answers_fr, accepted_answers_ar,
                         correct_answer_en, correct_answer_fr, correct_answer_ar,
                         explanation_en, explanation_fr, explanation_ar, sort_order, is_active)
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, TRUE)
                     ON DUPLICATE KEY UPDATE question_type = VALUES(question_type),
                        difficulty = VALUES(difficulty), prompt_en = VALUES(prompt_en),
                        prompt_fr = VALUES(prompt_fr), prompt_ar = VALUES(prompt_ar),
                        options_en = VALUES(options_en), options_fr = VALUES(options_fr),
                        options_ar = VALUES(options_ar), answer_index = VALUES(answer_index),
                        accepted_answers_en = VALUES(accepted_answers_en),
                        accepted_answers_fr = VALUES(accepted_answers_fr),
                        accepted_answers_ar = VALUES(accepted_answers_ar),
                        correct_answer_en = VALUES(correct_answer_en), correct_answer_fr = VALUES(correct_answer_fr),
                        correct_answer_ar = VALUES(correct_answer_ar), explanation_en = VALUES(explanation_en),
                        explanation_fr = VALUES(explanation_fr), explanation_ar = VALUES(explanation_ar),
                        sort_order = VALUES(sort_order), is_active = TRUE`,
                    [
                        storedQuiz.id, question.slug, question.type, question.difficulty,
                        question.prompt.en, question.prompt.fr, question.prompt.ar,
                        question.options ? JSON.stringify(question.options.en) : null,
                        question.options ? JSON.stringify(question.options.fr) : null,
                        question.options ? JSON.stringify(question.options.ar) : null,
                        question.answerIndex ?? null,
                        question.acceptedAnswers ? JSON.stringify(question.acceptedAnswers.en) : null,
                        question.acceptedAnswers ? JSON.stringify(question.acceptedAnswers.fr) : null,
                        question.acceptedAnswers ? JSON.stringify(question.acceptedAnswers.ar) : null,
                        question.correctAnswer.en, question.correctAnswer.fr, question.correctAnswer.ar,
                        question.explanation.en, question.explanation.fr, question.explanation.ar, index
                    ]
                );
            }
        }
        await connection.commit();
        console.log(`Seeded ${quizzes.length} topics and ${quizzes.reduce((sum, quiz) => sum + quiz.questions.length, 0)} questions.`);
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
        await pool.end();
    }
}

seed().catch(error => {
    console.error('Unable to seed the quiz database.', error);
    process.exitCode = 1;
});
