const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {
    app,
    normalizeAnswer,
    updateSpacedRepetition,
    validateQuestion,
    validateLanguageQuiz,
    formatAdminStats
} = require('../server');
const { quizzes } = require('../data/seed-data');

test('answer normalization ignores case, repeated spaces, and trailing punctuation', () => {
    assert.equal(normalizeAnswer('  DISPLAY:   GRID; '), 'display: grid');
});

test('admin question validation accepts a translated multiple-choice question', () => {
    const question = validateQuestion({
        slug: 'test-grid',
        type: 'multiple-choice',
        difficulty: 'intermediate',
        prompt: { en: 'Choose grid', fr: 'Choisissez la grille', ar: 'اختر الشبكة' },
        options: {
            en: ['grid', 'flex'],
            fr: ['grid', 'flex'],
            ar: ['grid', 'flex']
        },
        answerIndex: 0,
        correctAnswer: { en: 'grid', fr: 'grid', ar: 'grid' },
        explanation: { en: 'Explanation', fr: 'Explication', ar: 'شرح' },
        sortOrder: 1
    });

    assert.equal(question.answerIndex, 0);
    assert.equal(question.options.en.length, 2);
});

test('admin question validation rejects an answer index outside the choices', () => {
    assert.throws(() => validateQuestion({
        slug: 'bad-question',
        type: 'multiple-choice',
        difficulty: 'beginner',
        prompt: { en: 'Prompt', fr: 'Question', ar: 'سؤال' },
        options: { en: ['one', 'two'], fr: ['un', 'deux'], ar: ['واحد', 'اثنان'] },
        answerIndex: 2,
        correctAnswer: { en: 'one', fr: 'un', ar: 'واحد' },
        explanation: { en: 'Why', fr: 'Pourquoi', ar: 'لماذا' }
    }), /valid correct answer option/);
});

    test('admin question validation rejects a correct answer that differs from its selected option', () => {
        assert.throws(() => validateQuestion({
            slug: 'mismatched-answer',
            type: 'multiple-choice',
            difficulty: 'beginner',
            prompt: { en: 'Pick one', fr: 'Choisissez', ar: 'اختر' },
            options: { en: ['one', 'two'], fr: ['un', 'deux'], ar: ['واحد', 'اثنان'] },
            answerIndex: 0,
            correctAnswer: { en: 'two', fr: 'un', ar: 'واحد' },
            explanation: { en: 'Why', fr: 'Pourquoi', ar: 'لماذا' }
        }), /must match the selected option/i);
    });

    test('admin language quiz validation creates a slug and validates its questions', () => {
        const languageQuiz = validateLanguageQuiz({
            name: 'C++',
            questions: [{
                difficulty: 'beginner',
                prompt: { en: 'What does C++ add?', fr: 'Que permet C++ ?', ar: 'ماذا تضيف C++؟' },
                options: {
                    en: ['Classes', 'Stylesheets'],
                    fr: ['Les classes', 'Les feuilles de style'],
                    ar: ['الأصناف', 'أوراق الأنماط']
                },
                answerIndex: 0,
                correctAnswer: { en: 'Classes', fr: 'Les classes', ar: 'الأصناف' },
                explanation: { en: 'It supports classes.', fr: 'Il prend en charge les classes.', ar: 'إنها تدعم الأصناف.' }
            }]
        });

        assert.equal(languageQuiz.slug, 'c-plus-plus');
        assert.equal(languageQuiz.name, 'C++');
        assert.equal(languageQuiz.questions[0].slug, 'question-1');
        assert.equal(languageQuiz.questions[0].sortOrder, 0);
    });

    test('admin language quiz validation requires at least one valid question', () => {
        assert.throws(() => validateLanguageQuiz({ name: 'Python', questions: [] }), /between 1 and 10 questions/i);
        assert.throws(() => validateLanguageQuiz({
            name: 'Python',
            questions: [{ difficulty: 'beginner', prompt: { en: 'Question', fr: '', ar: 'سؤال' } }]
        }), /question in fr is required/i);
    });

    test('admin statistics expose the learner count and rank languages by attempts', () => {
        const stats = formatAdminStats(
            [{ user_count: '2' }],
            [
                { slug: 'css', title_en: 'CSS', title_fr: 'CSS', title_ar: 'CSS', attempt_count: '0', learner_count: '0' },
                { slug: 'html', title_en: 'HTML', title_fr: 'HTML', title_ar: 'HTML', attempt_count: '3', learner_count: '2' }
            ]
        );

        assert.equal(stats.userCount, 2);
        assert.equal(stats.quizUsage[0].slug, 'html');
        assert.equal(stats.quizUsage[0].attemptCount, 3);
        assert.equal(stats.quizUsage[0].learnerCount, 2);
    });

test('seed content has translated questions with valid difficulty and answer data', () => {
    assert.equal(quizzes.length, 4);
    assert.deepEqual(quizzes.map(quiz => quiz.slug), ['html', 'css', 'javascript', 'laravel']);
    const difficulties = new Set();
    let questionCount = 0;
    for (const quiz of quizzes) {
        assert.ok(quiz.title.en && quiz.title.fr && quiz.title.ar);
        assert.equal(quiz.questions.length, 5, `${quiz.slug} should have five questions`);
        questionCount += quiz.questions.length;
        for (const question of quiz.questions) {
            difficulties.add(question.difficulty);
            for (const language of ['en', 'fr', 'ar']) {
                assert.ok(question.prompt[language], `${quiz.slug}/${question.slug} prompt ${language}`);
                assert.ok(question.correctAnswer[language], `${quiz.slug}/${question.slug} answer ${language}`);
                assert.ok(question.explanation[language], `${quiz.slug}/${question.slug} explanation ${language}`);
            }
            if (question.type === 'multiple-choice') {
                for (const language of ['en', 'fr', 'ar']) {
                    assert.ok(question.options[language].length >= 2 && question.options[language].length <= 4);
                    assert.ok(question.answerIndex >= 0 && question.answerIndex < question.options[language].length);
                    assert.equal(question.options[language][question.answerIndex], question.correctAnswer[language]);
                }
            } else {
                assert.equal(question.type, 'fill-blank');
                assert.ok(question.acceptedAnswers.en.length);
            }
        }
    }
    assert.equal(questionCount, 20);
    assert.deepEqual([...difficulties].sort(), ['advanced', 'beginner', 'intermediate']);
});

test('spaced repetition schedules missed answers sooner and extends successful intervals', async () => {
    let progress = null;
    const connection = {
        async execute(query, params) {
            if (query.startsWith('SELECT')) return [progress ? [progress] : []];
            progress = {
                repetitions: params[2],
                interval_days: params[3],
                ease_factor: params[4],
                is_correct: params[6]
            };
            return [{ affectedRows: 1 }];
        }
    };

    await updateSpacedRepetition(connection, '1', '22', true);
    assert.equal(progress.interval_days, 1);
    await updateSpacedRepetition(connection, '1', '22', true);
    assert.equal(progress.interval_days, 6);
    await updateSpacedRepetition(connection, '1', '22', true);
    assert.ok(progress.interval_days > 6);
    await updateSpacedRepetition(connection, '1', '22', false);
    assert.equal(progress.repetitions, 0);
    assert.equal(progress.interval_days, 1);
});

test('every visible UI translation key exists in English, French, and Arabic', () => {
    const html = fs.readFileSync(require.resolve('../index.html'), 'utf8');
    const script = fs.readFileSync(require.resolve('../script.js'), 'utf8');
    const translationDeclaration = script.match(/const translations = \{[\s\S]*?\n\};/);
    assert.ok(translationDeclaration);
    const translations = vm.runInNewContext(`${translationDeclaration[0]}\ntranslations`);
    const keys = [...html.matchAll(/data-i18n(?:-aria-label)?="([^"]+)"/g)].map(match => match[1]);
    for (const key of keys) {
        for (const locale of ['en', 'fr', 'ar']) {
            assert.ok(translations[locale][key], `missing ${locale} translation for ${key}`);
        }
    }
});

test('application HTML has unique IDs and its form labels point to existing controls', () => {
    const html = fs.readFileSync(require.resolve('../index.html'), 'utf8');
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, 'IDs must be unique');
    assert.match(html, /id="quiz-list-title"[^>]*data-i18n="topics"/);
    assert.doesNotMatch(html, /id="difficulty-select"/);
    for (const [, target] of html.matchAll(/<label\b[^>]*\bfor="([^"]+)"/g)) {
        assert.ok(ids.includes(target), `label target ${target} must exist`);
    }
});

test('admin statistics are not available without an authenticated admin session', async t => {
    const server = app.listen(0);
    t.after(() => server.close());
    await new Promise(resolve => server.once('listening', resolve));
    const response = await fetch(`http://127.0.0.1:${server.address().port}/api/admin/stats`);

    assert.equal(response.status, 401);
});

test('web server serves the app and security headers without exposing project files', async t => {
    const server = app.listen(0);
    t.after(() => server.close());
    await new Promise(resolve => server.once('listening', resolve));
    const baseUrl = `http://127.0.0.1:${server.address().port}`;

    const page = await fetch(baseUrl);
    assert.equal(page.status, 200);
    assert.match(await page.text(), /id="language-select"/);
    assert.ok(page.headers.get('content-security-policy'));

    const css = await fetch(`${baseUrl}/style.css`);
    assert.equal(css.status, 200);
    assert.match(await css.text(), /prefers-reduced-motion/);

    const privateSource = await fetch(`${baseUrl}/server.js`);
    assert.equal(privateSource.status, 404);
});

test('mutating API requests require a CSRF token', async t => {
    const server = app.listen(0);
    t.after(() => server.close());
    await new Promise(resolve => server.once('listening', resolve));
    const response = await fetch(`http://127.0.0.1:${server.address().port}/api/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating: 5, message: 'A helpful learning app.' })
    });

    assert.equal(response.status, 403);
    assert.match((await response.json()).error, /session expired/i);
});

test('logout sends the JSON object required by the mutating API middleware', () => {
    const script = fs.readFileSync(require.resolve('../script.js'), 'utf8');
    const logoutFunction = script.match(/async function logout\(\) \{[\s\S]*?\n\}/);
    assert.ok(logoutFunction);
    assert.match(logoutFunction[0], /api\('\/api\/auth\/logout',\s*\{\s*method:\s*'POST',\s*body:\s*\{\}\s*\}\)/);
});
