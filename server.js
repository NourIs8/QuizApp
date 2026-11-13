require('dotenv').config();

const crypto = require('node:crypto');
const path = require('node:path');
const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const pool = require('./server/db');
const MySqlSessionStore = require('./server/mysql-session-store');
const { requireAdmin, requireCsrf, requireUser } = require('./server/security');

const app = express();
const port = Number(process.env.PORT || 3000);
const projectRoot = __dirname;
const trustedProxyHops = Number(process.env.TRUST_PROXY_HOPS || 0);
const allowedDifficulties = new Set(['beginner', 'intermediate', 'advanced']);
const locales = ['en', 'fr', 'ar'];

if (Number.isInteger(trustedProxyHops) && trustedProxyHops > 0) {
    app.set('trust proxy', trustedProxyHops);
}

if (process.env.NODE_ENV === 'production' && (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32)) {
    throw new Error('SESSION_SECRET must contain at least 32 characters in production.');
}

app.disable('x-powered-by');
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'"],
            styleSrc: ["'self'"],
            imgSrc: ["'self'", 'data:'],
            connectSrc: ["'self'"],
            objectSrc: ["'none'"],
            baseUri: ["'self'"],
            formAction: ["'self'"],
            frameAncestors: ["'none'"]
        }
    }
}));
app.use(express.json({ limit: '128kb' }));
app.use(express.urlencoded({ extended: false, limit: '32kb' }));
app.use('/api', (req, res, next) => {
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)
        && (req.body === null || typeof req.body !== 'object' || Array.isArray(req.body))) {
        res.status(400).json({ error: 'Request data must be a JSON object.' });
        return;
    }
    next();
});
app.use(session({
    name: 'quiz.sid',
    secret: process.env.SESSION_SECRET || 'local-development-only-secret-change-before-deploy',
    store: new MySqlSessionStore(pool),
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'strict',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 1000 * 60 * 60 * 24 * 7
    }
}));

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many sign-in attempts. Please wait and try again.' }
});
const answerLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 60,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Please slow down and try again.' }
});
const feedbackLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Feedback is limited to five submissions per hour.' }
});

app.get('/', (req, res) => res.sendFile(path.join(projectRoot, 'index.html')));
app.get('/style.css', (req, res) => res.sendFile(path.join(projectRoot, 'style.css')));
app.get('/script.js', (req, res) => res.sendFile(path.join(projectRoot, 'script.js')));

app.get('/api/session', (req, res) => {
    req.session.csrfToken ||= crypto.randomBytes(32).toString('hex');
    res.json({
        csrfToken: req.session.csrfToken,
        user: req.session.user || null
    });
});

app.use('/api', requireCsrf);

app.post('/api/auth/register', authLimiter, async (req, res, next) => {
    try {
        const username = cleanString(req.body.username, 40);
        const email = cleanString(req.body.email, 254).toLowerCase();
        const password = typeof req.body.password === 'string' ? req.body.password : '';

        if (!/^[\p{L}\p{N}_-]{3,40}$/u.test(username)) {
            res.status(400).json({ error: 'Username must be 3–40 letters, numbers, underscores, or hyphens.' });
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            res.status(400).json({ error: 'Enter a valid email address.' });
            return;
        }
        if (password.length < 10 || Buffer.byteLength(password, 'utf8') > 72) {
            res.status(400).json({ error: 'Password must be between 10 and 72 characters.' });
            return;
        }

        const passwordHash = await bcrypt.hash(password, 12);
        const [result] = await pool.execute(
            'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
            [username, email, passwordHash]
        );
        const user = { id: String(result.insertId), username, email, role: 'student' };
        await regenerateSession(req);
        req.session.user = user;
        req.session.csrfToken = crypto.randomBytes(32).toString('hex');
        res.status(201).json({ user, csrfToken: req.session.csrfToken });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            res.status(409).json({ error: 'That username or email is already in use.' });
            return;
        }
        next(error);
    }
});

app.post('/api/auth/login', authLimiter, async (req, res, next) => {
    try {
        const email = cleanString(req.body.email, 254).toLowerCase();
        const password = typeof req.body.password === 'string' ? req.body.password : '';
        const [rows] = await pool.execute(
            'SELECT id, username, email, password_hash, role FROM users WHERE email = ? LIMIT 1',
            [email]
        );
        const account = rows[0];
        if (!account || !(await bcrypt.compare(password, account.password_hash))) {
            res.status(401).json({ error: 'Email or password is incorrect.' });
            return;
        }

        await regenerateSession(req);
        req.session.user = {
            id: String(account.id),
            username: account.username,
            email: account.email,
            role: account.role
        };
        req.session.csrfToken = crypto.randomBytes(32).toString('hex');
        res.json({ user: req.session.user, csrfToken: req.session.csrfToken });
    } catch (error) {
        next(error);
    }
});

app.post('/api/auth/logout', requireUser, async (req, res, next) => {
    req.session.destroy(error => {
        if (error) {
            next(error);
            return;
        }
        res.clearCookie('quiz.sid', { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production' });
        res.status(204).end();
    });
});

app.get('/api/quizzes', async (req, res, next) => {
    try {
        const language = getLocale(req.query.lang);
        const [rows] = await pool.execute(
            `SELECT q.id, q.slug, q.title_${language} AS title, q.description_${language} AS description,
                    COUNT(DISTINCT CASE WHEN questions.is_active = TRUE THEN questions.id END) AS question_count
             FROM quizzes q
             LEFT JOIN questions ON questions.quiz_id = q.id
             WHERE q.is_published = TRUE
             GROUP BY q.id
             ORDER BY q.id`
        );
        res.json({ quizzes: rows });
    } catch (error) {
        next(error);
    }
});

app.get('/api/quizzes/:slug/questions', async (req, res, next) => {
    try {
        const language = getLocale(req.query.lang);
        const difficulty = req.query.difficulty;
        const reviewOnly = req.query.review === 'true';
        if (difficulty && difficulty !== 'all' && !allowedDifficulties.has(difficulty)) {
            res.status(400).json({ error: 'Choose a valid difficulty.' });
            return;
        }
        if (reviewOnly && !req.session.user) {
            res.status(401).json({ error: 'Sign in to use spaced review.' });
            return;
        }

        const queryParams = [req.params.slug];
        let query = `
            SELECT questions.id, questions.question_type AS type, questions.difficulty,
                   questions.prompt_${language} AS prompt, questions.options_${language} AS options
            FROM questions
            INNER JOIN quizzes ON quizzes.id = questions.quiz_id
            WHERE quizzes.slug = ? AND quizzes.is_published = TRUE AND questions.is_active = TRUE`;
        if (difficulty && difficulty !== 'all') {
            query += ' AND questions.difficulty = ?';
            queryParams.push(difficulty);
        }
        if (reviewOnly) {
            query += ` AND EXISTS (
                SELECT 1 FROM question_progress
                WHERE question_progress.question_id = questions.id
                  AND question_progress.user_id = ?
                  AND question_progress.next_review_at <= UTC_TIMESTAMP()
            )`;
            queryParams.push(req.session.user.id);
        }
        query += ' ORDER BY questions.sort_order, questions.id';

        const [rows] = await pool.execute(query, queryParams);
        if (rows.length === 0) {
            const [quizRows] = await pool.execute('SELECT id FROM quizzes WHERE slug = ? AND is_published = TRUE', [req.params.slug]);
            if (quizRows.length === 0) {
                res.status(404).json({ error: 'Quiz not found.' });
                return;
            }
        }
        res.json({ questions: rows.map(row => ({ ...row, options: parseJson(row.options) })) });
    } catch (error) {
        next(error);
    }
});

app.get('/api/dashboard', requireUser, async (req, res, next) => {
    try {
        const userId = req.session.user.id;
        const [[summary]] = await pool.execute(
            `SELECT COUNT(*) AS attempts, COALESCE(ROUND(AVG(score / question_count * 100)), 0) AS average_percent,
                    COUNT(DISTINCT quiz_id) AS quizzes_completed
             FROM attempts WHERE user_id = ?`,
            [userId]
        );
        const [[due]] = await pool.execute(
            `SELECT COUNT(*) AS due_count FROM question_progress
             INNER JOIN questions ON questions.id = question_progress.question_id
             INNER JOIN quizzes ON quizzes.id = questions.quiz_id
             WHERE question_progress.user_id = ? AND question_progress.next_review_at <= UTC_TIMESTAMP()
               AND questions.is_active = TRUE AND quizzes.is_published = TRUE`,
            [userId]
        );
        const [recent] = await pool.execute(
            `SELECT quizzes.slug, quizzes.title_en, attempts.score, attempts.question_count, attempts.completed_at
             FROM attempts INNER JOIN quizzes ON quizzes.id = attempts.quiz_id
             WHERE attempts.user_id = ? ORDER BY attempts.completed_at DESC LIMIT 10`,
            [userId]
        );
        const [dueByQuiz] = await pool.execute(
            `SELECT quizzes.slug, COUNT(*) AS due_count
             FROM question_progress
             INNER JOIN questions ON questions.id = question_progress.question_id
             INNER JOIN quizzes ON quizzes.id = questions.quiz_id
             WHERE question_progress.user_id = ? AND question_progress.next_review_at <= UTC_TIMESTAMP()
               AND questions.is_active = TRUE AND quizzes.is_published = TRUE
             GROUP BY quizzes.slug`,
            [userId]
        );
        const [progressByQuiz] = await pool.execute(
            `SELECT quizzes.slug, COUNT(*) AS attempts,
                    MAX(ROUND(attempts.score / attempts.question_count * 100)) AS best_percent
             FROM attempts INNER JOIN quizzes ON quizzes.id = attempts.quiz_id
             WHERE attempts.user_id = ? GROUP BY quizzes.slug`,
            [userId]
        );
        res.json({ summary: { ...summary, due_count: due.due_count }, recent, dueByQuiz, progressByQuiz });
    } catch (error) {
        next(error);
    }
});

app.post('/api/questions/:id/check', answerLimiter, requireUser, async (req, res, next) => {
    try {
        if (!/^\d+$/.test(String(req.params.id))) {
            res.status(400).json({ error: 'Invalid question ID.' });
            return;
        }
        const answer = req.body.answer;
        if (!(typeof answer === 'string' || Number.isInteger(answer)) || String(answer).length > 500) {
            res.status(400).json({ error: 'Enter a valid answer.' });
            return;
        }
        const [rows] = await pool.execute(
            `SELECT questions.question_type, questions.answer_index,
                    questions.accepted_answers_en, questions.accepted_answers_fr, questions.accepted_answers_ar,
                    questions.correct_answer_en, questions.correct_answer_fr, questions.correct_answer_ar,
                    questions.explanation_en, questions.explanation_fr, questions.explanation_ar
             FROM questions INNER JOIN quizzes ON quizzes.id = questions.quiz_id
             WHERE questions.id = ? AND questions.is_active = TRUE AND quizzes.is_published = TRUE`,
            [req.params.id]
        );
        if (!rows.length) {
            res.status(404).json({ error: 'Question not found.' });
            return;
        }
        const question = rows[0];
        const locale = getLocale(req.body.lang);
        const isCorrect = question.question_type === 'multiple-choice'
            ? Number(answer) === question.answer_index
            : locales.some(language => localizedAnswers(question, language).some(
                accepted => normalizeAnswer(accepted) === normalizeAnswer(answer)
            ));
        res.json({
            correct: isCorrect,
            correctAnswer: isCorrect ? null : question[`correct_answer_${locale}`],
            correctOption: question.answer_index,
            explanation: question[`explanation_${locale}`]
        });
    } catch (error) {
        next(error);
    }
});

app.post('/api/attempts', requireUser, async (req, res, next) => {
    const connection = await pool.getConnection();
    let transactionStarted = false;
    try {
        const slug = cleanString(req.body.quizSlug, 80);
        const difficulty = req.body.difficulty;
        const answers = req.body.answers;
        if (!['all', 'review', ...allowedDifficulties].includes(difficulty)
            || !Array.isArray(answers)
            || answers.length < 1
            || answers.length > 50
            || answers.some(answer => !answer || typeof answer !== 'object' || Array.isArray(answer))) {
            res.status(400).json({ error: 'The submitted quiz is invalid.' });
            return;
        }

        const questionIds = answers.map(answer => String(answer.questionId || ''));
        if (questionIds.some(id => !/^\d+$/.test(id)) || new Set(questionIds).size !== questionIds.length) {
            res.status(400).json({ error: 'The submitted answers are invalid.' });
            return;
        }
        if (answers.some(answer => !(typeof answer.answer === 'string' || Number.isInteger(answer.answer))
            || String(answer.answer).length > 500)) {
            res.status(400).json({ error: 'Each answer must be a short text value or an option index.' });
            return;
        }

        const placeholders = questionIds.map(() => '?').join(',');
        await connection.beginTransaction();
        transactionStarted = true;
        const [quizRows] = await connection.execute(
            'SELECT id FROM quizzes WHERE slug = ? AND is_published = TRUE FOR UPDATE',
            [slug]
        );
        if (!quizRows.length) {
            await connection.rollback();
            transactionStarted = false;
            res.status(404).json({ error: 'Quiz not found.' });
            return;
        }

        let questionQuery = `
            SELECT id, question_type, difficulty, answer_index,
                   accepted_answers_en, accepted_answers_fr, accepted_answers_ar,
                   correct_answer_en, correct_answer_fr, correct_answer_ar,
                   explanation_en, explanation_fr, explanation_ar
            FROM questions
            WHERE quiz_id = ? AND is_active = TRUE AND id IN (${placeholders})`;
        const questionParams = [quizRows[0].id, ...questionIds];
        if (allowedDifficulties.has(difficulty)) {
            questionQuery += ' AND difficulty = ?';
            questionParams.push(difficulty);
        }
        const [questionRows] = await connection.execute(questionQuery, questionParams);
        if (questionRows.length !== answers.length) {
            await connection.rollback();
            transactionStarted = false;
            res.status(400).json({ error: 'Some submitted questions are no longer available for this quiz.' });
            return;
        }

        const questionById = new Map(questionRows.map(question => [String(question.id), question]));
        const results = answers.map(answer => {
            const question = questionById.get(String(answer.questionId));
            const isCorrect = question.question_type === 'multiple-choice'
                ? Number(answer.answer) === question.answer_index
                : locales.some(locale => localizedAnswers(question, locale).some(
                    accepted => normalizeAnswer(accepted) === normalizeAnswer(answer.answer)
                ));
            return { answer, question, isCorrect };
        });
        if (difficulty === 'review') {
            const [dueRows] = await connection.execute(
                `SELECT question_id FROM question_progress
                 WHERE user_id = ? AND next_review_at <= UTC_TIMESTAMP()
                   AND question_id IN (${placeholders})`,
                [req.session.user.id, ...questionIds]
            );
            if (dueRows.length !== answers.length) {
                await connection.rollback();
                transactionStarted = false;
                res.status(400).json({ error: 'Some questions are not due for review yet. Reload the review quiz.' });
                return;
            }
        }

        const score = results.filter(result => result.isCorrect).length;
        const [attemptResult] = await connection.execute(
            'INSERT INTO attempts (user_id, quiz_id, difficulty, score, question_count) VALUES (?, ?, ?, ?, ?)',
            [req.session.user.id, quizRows[0].id, difficulty, score, results.length]
        );
        for (const result of results) {
            const { answer, question, isCorrect } = result;
            await connection.execute(
                'INSERT INTO attempt_answers (attempt_id, question_id, submitted_answer, is_correct) VALUES (?, ?, ?, ?)',
                [attemptResult.insertId, question.id, String(answer.answer), isCorrect]
            );
            await updateSpacedRepetition(connection, req.session.user.id, question.id, isCorrect);
        }
        await connection.commit();
        transactionStarted = false;

        const language = getLocale(req.body.lang);
        res.status(201).json({
            attemptId: String(attemptResult.insertId),
            score,
            questionCount: results.length,
            review: results.filter(result => !result.isCorrect).map(({ answer, question }) => ({
                questionId: String(question.id),
                yourAnswer: formatSubmittedAnswer(question, answer.answer, language),
                correctAnswer: question[`correct_answer_${language}`],
                explanation: question[`explanation_${language}`]
            }))
        });
    } catch (error) {
        if (transactionStarted) {
            try {
                await connection.rollback();
            } catch (rollbackError) {
                console.error('Unable to roll back a failed quiz attempt.', rollbackError);
            }
        }
        next(error);
    } finally {
        connection.release();
    }
});

app.post('/api/feedback', feedbackLimiter, async (req, res, next) => {
    try {
        const rating = Number(req.body.rating);
        const message = cleanString(req.body.message, 2000);
        if (!Number.isInteger(rating) || rating < 1 || rating > 5 || message.length < 10) {
            res.status(400).json({ error: 'Choose a rating and write a message of at least 10 characters.' });
            return;
        }
        await pool.execute(
            'INSERT INTO feedback (user_id, rating, message) VALUES (?, ?, ?)',
            [req.session.user ? req.session.user.id : null, rating, message]
        );
        res.status(201).json({ message: 'Thank you. Your feedback has been recorded.' });
    } catch (error) {
        next(error);
    }
});

app.get('/api/admin/feedback', requireUser, requireAdmin, async (req, res, next) => {
    try {
        const [rows] = await pool.execute(
            `SELECT feedback.id, feedback.rating, feedback.message, feedback.created_at,
                    users.username
             FROM feedback LEFT JOIN users ON users.id = feedback.user_id
             ORDER BY feedback.created_at DESC LIMIT 100`
        );
        res.json({ feedback: rows });
    } catch (error) {
        next(error);
    }
});

app.get('/api/admin/stats', requireUser, requireAdmin, async (req, res, next) => {
    try {
        const [userResult, quizResult] = await Promise.all([
            pool.execute("SELECT COUNT(*) AS user_count FROM users WHERE role = 'student'"),
            pool.execute(
                `SELECT quizzes.slug, quizzes.title_en, quizzes.title_fr, quizzes.title_ar,
                        COUNT(attempts.id) AS attempt_count,
                        COUNT(DISTINCT attempts.user_id) AS learner_count
                 FROM quizzes LEFT JOIN attempts ON attempts.quiz_id = quizzes.id
                 GROUP BY quizzes.id ORDER BY attempt_count DESC, quizzes.id`
            )
        ]);
        res.json(formatAdminStats(userResult[0], quizResult[0]));
    } catch (error) {
        next(error);
    }
});

app.get('/api/admin/quizzes', requireUser, requireAdmin, async (req, res, next) => {
    try {
        const [rows] = await pool.execute(
            `SELECT quizzes.id, quizzes.slug, quizzes.title_en, quizzes.title_fr, quizzes.title_ar,
                    quizzes.description_en, quizzes.description_fr, quizzes.description_ar,
                    quizzes.is_published,
                    COUNT(DISTINCT CASE WHEN questions.is_active = TRUE THEN questions.id END) AS question_count
             FROM quizzes LEFT JOIN questions ON questions.quiz_id = quizzes.id
             GROUP BY quizzes.id ORDER BY quizzes.id`
        );
        res.json({ quizzes: rows });
    } catch (error) {
        next(error);
    }
});

app.get('/api/admin/quizzes/:slug/questions', requireUser, requireAdmin, async (req, res, next) => {
    try {
        const [rows] = await pool.execute(
            `SELECT questions.id, questions.slug, questions.question_type AS type, questions.difficulty,
                    questions.prompt_en, questions.prompt_fr, questions.prompt_ar,
                    questions.options_en, questions.options_fr, questions.options_ar, questions.answer_index,
                    questions.accepted_answers_en, questions.accepted_answers_fr, questions.accepted_answers_ar,
                    questions.correct_answer_en, questions.correct_answer_fr, questions.correct_answer_ar,
                    questions.explanation_en, questions.explanation_fr, questions.explanation_ar,
                    questions.sort_order, questions.is_active
             FROM questions INNER JOIN quizzes ON quizzes.id = questions.quiz_id
             WHERE quizzes.slug = ? ORDER BY questions.sort_order, questions.id`,
            [req.params.slug]
        );
        res.json({
            questions: rows.map(row => ({
                ...row,
                options_en: parseJson(row.options_en),
                options_fr: parseJson(row.options_fr),
                options_ar: parseJson(row.options_ar),
                accepted_answers_en: parseJson(row.accepted_answers_en),
                accepted_answers_fr: parseJson(row.accepted_answers_fr),
                accepted_answers_ar: parseJson(row.accepted_answers_ar)
            }))
        });
    } catch (error) {
        next(error);
    }
});

app.post('/api/admin/quizzes', requireUser, requireAdmin, async (req, res, next) => {
    try {
        const slug = cleanString(req.body.slug, 80).toLowerCase();
        const title = localizedObject(req.body.title, 160, 'quiz title');
        const description = localizedObject(req.body.description, 500, 'quiz description', true);
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
            res.status(400).json({ error: 'Quiz ID must use lowercase letters, numbers, and hyphens.' });
            return;
        }
        const [result] = await pool.execute(
            `INSERT INTO quizzes
                (slug, title_en, title_fr, title_ar, description_en, description_fr, description_ar)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [slug, title.en, title.fr, title.ar, description.en, description.fr, description.ar]
        );
        res.status(201).json({ id: String(result.insertId), slug });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            res.status(409).json({ error: 'A quiz with that ID already exists.' });
            return;
        }
        next(error);
    }
});

app.post('/api/admin/languages', requireUser, requireAdmin, async (req, res, next) => {
    let connection;
    let transactionStarted = false;
    try {
        const languageQuiz = validateLanguageQuiz(req.body);
        connection = await pool.getConnection();
        await connection.beginTransaction();
        transactionStarted = true;
        const [quizResult] = await connection.execute(
            `INSERT INTO quizzes (slug, title_en, title_fr, title_ar)
             VALUES (?, ?, ?, ?)`,
            [languageQuiz.slug, languageQuiz.name, languageQuiz.name, languageQuiz.name]
        );
        for (const question of languageQuiz.questions) {
            await connection.execute(
                `INSERT INTO questions
                    (quiz_id, slug, question_type, difficulty,
                     prompt_en, prompt_fr, prompt_ar, options_en, options_fr, options_ar,
                     answer_index, accepted_answers_en, accepted_answers_fr, accepted_answers_ar,
                     correct_answer_en, correct_answer_fr, correct_answer_ar,
                     explanation_en, explanation_fr, explanation_ar, sort_order)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                questionValues(quizResult.insertId, question)
            );
        }
        await connection.commit();
        transactionStarted = false;
        res.status(201).json({ id: String(quizResult.insertId), slug: languageQuiz.slug });
    } catch (error) {
        if (connection && transactionStarted) {
            await connection.rollback();
        }
        if (error.code === 'ER_DUP_ENTRY') {
            res.status(409).json({ error: 'A quiz or question with that ID already exists.' });
            return;
        }
        next(error);
    } finally {
        if (connection) connection.release();
    }
});

app.post('/api/admin/quizzes/:slug/questions', requireUser, requireAdmin, async (req, res, next) => {
    try {
        const [quizzes] = await pool.execute('SELECT id FROM quizzes WHERE slug = ?', [req.params.slug]);
        if (!quizzes.length) {
            res.status(404).json({ error: 'Quiz not found.' });
            return;
        }
        const question = validateQuestion(req.body);
        const [result] = await pool.execute(
            `INSERT INTO questions
                (quiz_id, slug, question_type, difficulty,
                 prompt_en, prompt_fr, prompt_ar, options_en, options_fr, options_ar,
                 answer_index, accepted_answers_en, accepted_answers_fr, accepted_answers_ar,
                 correct_answer_en, correct_answer_fr, correct_answer_ar,
                 explanation_en, explanation_fr, explanation_ar, sort_order)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            questionValues(quizzes[0].id, question)
        );
        res.status(201).json({ id: String(result.insertId) });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            res.status(409).json({ error: 'That question ID already exists in this quiz.' });
            return;
        }
        next(error);
    }
});

app.put('/api/admin/questions/:id', requireUser, requireAdmin, async (req, res, next) => {
    try {
        if (!/^\d+$/.test(String(req.params.id))) {
            res.status(400).json({ error: 'Invalid question ID.' });
            return;
        }
        const question = validateQuestion(req.body);
        const values = questionValues(null, question).slice(1);
        values.push(req.params.id);
        const [result] = await pool.execute(
            `UPDATE questions SET
                slug = ?, question_type = ?, difficulty = ?, prompt_en = ?, prompt_fr = ?, prompt_ar = ?,
                options_en = ?, options_fr = ?, options_ar = ?, answer_index = ?,
                accepted_answers_en = ?, accepted_answers_fr = ?, accepted_answers_ar = ?,
                correct_answer_en = ?, correct_answer_fr = ?, correct_answer_ar = ?,
                explanation_en = ?, explanation_fr = ?, explanation_ar = ?, sort_order = ?
             WHERE id = ? AND is_active = TRUE`,
            values
        );
        if (!result.affectedRows) {
            res.status(404).json({ error: 'Question not found.' });
            return;
        }
        res.json({ updated: true });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            res.status(409).json({ error: 'That question ID already exists in this quiz.' });
            return;
        }
        next(error);
    }
});

app.delete('/api/admin/questions/:id', requireUser, requireAdmin, async (req, res, next) => {
    try {
        const [result] = await pool.execute('UPDATE questions SET is_active = FALSE WHERE id = ?', [req.params.id]);
        if (!result.affectedRows) {
            res.status(404).json({ error: 'Question not found.' });
            return;
        }
        res.status(204).end();
    } catch (error) {
        next(error);
    }
});

function cleanString(value, maxLength) {
    return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function getLocale(value) {
    return locales.includes(value) ? value : 'en';
}

function parseJson(value) {
    if (typeof value !== 'string') return value;
    try {
        return JSON.parse(value);
    } catch {
        return null;
    }
}

function normalizeAnswer(value) {
    return String(value).trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.;]+$/, '');
}

function localizedAnswers(question, locale) {
    return parseJson(question[`accepted_answers_${locale}`]) || [];
}

function formatSubmittedAnswer(question, submittedAnswer, locale) {
    if (question.question_type === 'multiple-choice') {
        const options = parseJson(question[`options_${locale}`]) || [];
        return options[Number(submittedAnswer)] || '';
    }
    return String(submittedAnswer);
}

async function updateSpacedRepetition(connection, userId, questionId, isCorrect) {
    const [rows] = await connection.execute(
        'SELECT repetitions, interval_days, ease_factor FROM question_progress WHERE user_id = ? AND question_id = ? FOR UPDATE',
        [userId, questionId]
    );
    const previous = rows[0] || { repetitions: 0, interval_days: 0, ease_factor: 2.5 };
    const ease = isCorrect
        ? Math.min(3.0, Number(previous.ease_factor) + 0.1)
        : Math.max(1.3, Number(previous.ease_factor) - 0.2);
    const repetitions = isCorrect ? Number(previous.repetitions) + 1 : 0;
    const intervalDays = !isCorrect ? 1
        : repetitions === 1 ? 1
            : repetitions === 2 ? 6
                : Math.min(365, Math.round(Number(previous.interval_days) * ease));

    await connection.execute(
        `INSERT INTO question_progress (user_id, question_id, repetitions, interval_days, ease_factor, next_review_at, last_result)
         VALUES (?, ?, ?, ?, ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL ? DAY), ?)
         ON DUPLICATE KEY UPDATE repetitions = VALUES(repetitions), interval_days = VALUES(interval_days),
             ease_factor = VALUES(ease_factor), next_review_at = VALUES(next_review_at), last_result = VALUES(last_result)`,
        [userId, questionId, repetitions, intervalDays, ease, intervalDays, isCorrect]
    );
}

function localizedObject(value, maxLength, label, allowEmpty = false) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        throw validationError(`Provide ${label} in English, French, and Arabic.`);
    }
    const result = {};
    for (const locale of locales) {
        const text = cleanString(value[locale], maxLength);
        if (!allowEmpty && !text) throw validationError(`The ${label} in ${locale} is required.`);
        result[locale] = text;
    }
    return result;
}

function localizedOptions(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        throw validationError('Provide answer options in English, French, and Arabic.');
    }
    const result = {};
    for (const locale of locales) {
        if (!Array.isArray(value[locale]) || value[locale].length < 2 || value[locale].length > 4
            || value[locale].some(option => typeof option !== 'string' || !option.trim() || option.length > 300)) {
            throw validationError(`Add 2–4 valid answer options in ${locale}.`);
        }
        result[locale] = value[locale].map(option => option.trim());
    }
    return result;
}

function localizedAnswerLists(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        throw validationError('Provide accepted answers in English, French, and Arabic.');
    }
    const result = {};
    for (const locale of locales) {
        const list = value[locale];
        if (!Array.isArray(list) || list.length < 1 || list.length > 10
            || list.some(answer => typeof answer !== 'string' || !answer.trim() || answer.length > 500)) {
            throw validationError(`Add 1–10 valid accepted answers in ${locale}.`);
        }
        result[locale] = list.map(answer => answer.trim());
    }
    return result;
}

function validateQuestion(body) {
    const slug = cleanString(body.slug, 120).toLowerCase();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        throw validationError('Question ID must use lowercase letters, numbers, and hyphens.');
    }
    if (!['multiple-choice', 'fill-blank'].includes(body.type)) {
        throw validationError('Choose a valid question type.');
    }
    if (!allowedDifficulties.has(body.difficulty)) {
        throw validationError('Choose a valid difficulty.');
    }
    const prompt = localizedObject(body.prompt, 2000, 'question');
    const correctAnswer = localizedObject(body.correctAnswer, 500, 'correct answer');
    const explanation = localizedObject(body.explanation, 2000, 'explanation');
    let options = { en: null, fr: null, ar: null };
    let acceptedAnswers = { en: null, fr: null, ar: null };
    let answerIndex = null;
    if (body.type === 'multiple-choice') {
        options = localizedOptions(body.options);
        answerIndex = Number(body.answerIndex);
        if (!Number.isInteger(answerIndex) || answerIndex < 0
            || locales.some(locale => answerIndex >= options[locale].length)) {
            throw validationError('Choose a valid correct answer option.');
        }
        if (locales.some(locale => options[locale][answerIndex] !== correctAnswer[locale])) {
            throw validationError('The correct answer must match the selected option in every language.');
        }
    } else {
        acceptedAnswers = localizedAnswerLists(body.acceptedAnswers);
    }
    const sortOrder = Number(body.sortOrder || 0);
    if (!Number.isInteger(sortOrder) || sortOrder < 0 || sortOrder > 100000) {
        throw validationError('Question order must be a non-negative whole number.');
    }
    return { slug, type: body.type, difficulty: body.difficulty, prompt, correctAnswer, explanation, options, acceptedAnswers, answerIndex, sortOrder };
}

function validateLanguageQuiz(body) {
    const name = cleanString(body.name, 160);
    if (!name) throw validationError('Enter a language name.');
    const slug = name.toLowerCase()
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/\+\+/g, '-plus-plus')
        .replace(/#/g, '-sharp')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 80)
        .replace(/-+$/g, '');
    if (!slug) throw validationError('Use a language name containing Latin letters or numbers.');
    if (!Array.isArray(body.questions) || body.questions.length < 1 || body.questions.length > 10) {
        throw validationError('Add between 1 and 10 questions.');
    }
    const questions = body.questions.map((question, index) => validateQuestion({
        ...question,
        slug: `question-${index + 1}`,
        type: 'multiple-choice',
        sortOrder: index
    }));
    return { name, slug, questions };
}

function questionValues(quizId, question) {
    return [
        quizId, question.slug, question.type, question.difficulty,
        question.prompt.en, question.prompt.fr, question.prompt.ar,
        question.options.en ? JSON.stringify(question.options.en) : null,
        question.options.fr ? JSON.stringify(question.options.fr) : null,
        question.options.ar ? JSON.stringify(question.options.ar) : null,
        question.answerIndex,
        question.acceptedAnswers.en ? JSON.stringify(question.acceptedAnswers.en) : null,
        question.acceptedAnswers.fr ? JSON.stringify(question.acceptedAnswers.fr) : null,
        question.acceptedAnswers.ar ? JSON.stringify(question.acceptedAnswers.ar) : null,
        question.correctAnswer.en, question.correctAnswer.fr, question.correctAnswer.ar,
        question.explanation.en, question.explanation.fr, question.explanation.ar, question.sortOrder
    ];
}

function formatAdminStats(userRows, quizRows) {
    const quizUsage = quizRows.map(row => ({
        slug: row.slug,
        title: { en: row.title_en, fr: row.title_fr, ar: row.title_ar },
        attemptCount: Number(row.attempt_count),
        learnerCount: Number(row.learner_count)
    }));
    quizUsage.sort((left, right) => right.attemptCount - left.attemptCount || left.slug.localeCompare(right.slug));
    return { userCount: Number(userRows[0].user_count), quizUsage };
}

function validationError(message) {
    const error = new Error(message);
    error.status = 400;
    return error;
}

function regenerateSession(req) {
    return new Promise((resolve, reject) => {
        req.session.regenerate(error => error ? reject(error) : resolve());
    });
}

app.use('/api', (req, res) => res.status(404).json({ error: 'API route not found.' }));
app.use((error, req, res, next) => {
    if (res.headersSent) {
        next(error);
        return;
    }
    if (error.status && error.status < 500) {
        res.status(error.status).json({ error: error.message });
        return;
    }
    console.error(error);
    res.status(500).json({ error: 'Something went wrong. Please try again later.' });
});

async function start() {
    await pool.query('SELECT 1');
    app.listen(port, () => {
        console.log(`Quiz app running at http://localhost:${port}`);
    });
}

if (require.main === module) {
    start().catch(error => {
        console.error('Unable to start the quiz server. Check MySQL and your .env settings.', error);
        process.exitCode = 1;
    });
}

module.exports = {
    app,
    normalizeAnswer,
    updateSpacedRepetition,
    validateQuestion,
    validateLanguageQuiz,
    formatAdminStats
};
