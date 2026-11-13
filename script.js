const translations = {
    en: {
        skip: "Skip to content", title: "Web Learning Quizzes",
        tagline: "Accessible practice for the next generation of web developers.",
        language: "Language", darkMode: "Dark mode", lightMode: "Light mode", textSize: "Text size",
        signIn: "Sign in", createAccount: "Create account",
        accountIntro: "Create an account to save progress and practice on any device.",
        username: "Username", email: "Email", password: "Password", signOut: "Sign out",
        dashboard: "Your learning dashboard", attempts: "Quiz attempts",
        average: "Average score", topicsCompleted: "Topics practiced", dueReviews: "Reviews due",
        recentActivity: "Recent activity", noActivity: "No quiz attempts yet.",
        chooseTopic: "Choose a topic", topics: "Topics", difficulty: "Difficulty", allLevels: "All levels",
        beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced",
        startQuiz: "Start quiz", reviewDue: "Review due", noQuizzes: "No topics are available yet.",
        noQuestions: "No questions match this selection yet.", yourAnswer: "Your answer",
        checkAnswer: "Check answer", nextQuestion: "Next question", finalResult: "Final result",
        reviewTitle: "Questions to review", backToTopics: "Back to topics",
        correct: "Correct! Well done.", incorrect: "Not quite. The correct answer is:",
        explanation: "Explanation", perfect: "Excellent work! You got every question right.",
        good: "Well done! Keep practicing to improve your score.",
        retry: "Keep going! Review the answers and try again.",
        admin: "Admin", create: "Create", adminDashboard: "Admin dashboard",
        adminUsers: "Registered learners", adminMostTestedLanguage: "Most tested quiz",
        quizAttemptsCount: "{count} quiz attempts", noAttemptsYet: "No quiz attempts yet.",
        adminTopics: "Quiz languages",
        adminQuizUsage: "Languages being tested", quizUsageCount: "{attempts} attempts · {learners} learners",
        noFeedback: "No feedback yet.", close: "Close",
        adminIntro: "Create topics and manage translated questions without editing source files.",
        addLanguage: "Add a new language", newLanguageQuiz: "Create a new language quiz",
        languageName: "Language name", addAnotherQuestion: "Add another question",
        saveLanguage: "Save language and questions", question: "Question",
        questionEnglish: "Question (English)", questionFrench: "Question (French)",
        questionArabic: "Question (Arabic)", optionsEnglish: "Options (English, one per line)",
        optionsFrench: "Options (French, one per line)", optionsArabic: "Options (Arabic, one per line)",
        explanationEnglish: "Explanation (English)", explanationFrench: "Explanation (French)",
        explanationArabic: "Explanation (Arabic)", removeQuestion: "Remove question",
        languageSaved: "Language and questions saved.", questionLimit: "A language quiz can have up to 10 questions.",
        createTopic: "Create a topic", topicId: "Topic ID (lowercase, use hyphens)",
        saveTopic: "Save topic", manageQuestions: "Manage questions", topic: "Topic",
        questionId: "Question ID (lowercase, use hyphens)", questionType: "Question type",
        correctOption: "Correct option number (starting at 1)", displayOrder: "Display order",
        addQuestion: "Add question", updateQuestion: "Update question",
        cancelEdit: "Cancel edit", existingQuestions: "Existing questions",
        userFeedback: "Learner feedback", noQuestionsAdmin: "No questions for this topic yet.",
        edit: "Edit", delete: "Delete", feedbackTitle: "Help us improve",
        feedbackIntro: "Share feedback about learning web development with this app.",
        rating: "Rating", feedbackMessage: "Your feedback", sendFeedback: "Send feedback",
        audience: "Made for students learning web development in Tunisia and beyond.",
        signInRequired: "Sign in or create an account to save your quiz progress.",
        signedInAs: "Signed in as", completed: "completed", best: "Best",
        saving: "Saving your results…", noDue: "No questions are due for review in this topic.",
        serverError: "Unable to connect to the learning service. Please try again.",
        savedFeedback: "Thank you. Your feedback has been recorded.",
        questionRemoved: "The question has been removed.", confirmDelete: "Delete this question? You can't undo this.",
        adminOnly: "This account does not have administrator access.",
        quizNumber: "Question {current} of {total}", score: "Score: {score}",
        reviewResult: "Your answer: {answer}", correctResult: "Correct answer: {answer}",
        noReview: "You answered all questions correctly. Nothing to review.",
        authLogin: "Sign in", authRegister: "Create account",
        reviewDueCount: "{count} due", averagePercent: "{value}%",
        questionCount: "{count} questions", quizProgress: "{attempts} attempts · Best {percent}%",
        feedbackPrivacy: "Feedback is visible to administrators. If you are signed in, it may be associated with your account. Do not include sensitive information.",
        quizProgressLabel: "Quiz progress", displayPreferences: "Display preferences",
        accountAction: "Account action"
    },
    fr: {
        skip: "Aller au contenu", title: "Quiz pour apprendre le web",
        tagline: "Un entraînement accessible pour la prochaine génération de développeurs web.",
        language: "Langue", darkMode: "Mode sombre", lightMode: "Mode clair", textSize: "Taille du texte",
        signIn: "Se connecter", createAccount: "Créer un compte",
        accountIntro: "Créez un compte pour enregistrer votre progression et vous entraîner sur chaque appareil.",
        username: "Nom d’utilisateur", email: "E-mail", password: "Mot de passe", signOut: "Se déconnecter",
        dashboard: "Votre tableau de bord", attempts: "Tentatives",
        average: "Score moyen", topicsCompleted: "Sujets pratiqués", dueReviews: "Révisions à faire",
        recentActivity: "Activité récente", noActivity: "Aucune tentative pour le moment.",
        chooseTopic: "Choisissez un sujet", topics: "Sujets", difficulty: "Difficulté", allLevels: "Tous les niveaux",
        beginner: "Débutant", intermediate: "Intermédiaire", advanced: "Avancé",
        startQuiz: "Commencer", reviewDue: "Réviser", noQuizzes: "Aucun sujet n’est encore disponible.",
        noQuestions: "Aucune question ne correspond à cette sélection.",
        yourAnswer: "Votre réponse", checkAnswer: "Vérifier", nextQuestion: "Question suivante",
        finalResult: "Résultat final", reviewTitle: "Questions à revoir", backToTopics: "Retour aux sujets",
        correct: "Bonne réponse ! Bravo.", incorrect: "Pas tout à fait. La bonne réponse est :",
        explanation: "Explication", perfect: "Excellent ! Toutes vos réponses sont correctes.",
        good: "Bravo ! Continuez à vous entraîner pour progresser.",
        retry: "Continuez ! Consultez les réponses et réessayez.",
        admin: "Administration", create: "Créer", adminDashboard: "Tableau de bord admin",
        adminUsers: "Apprenants inscrits", adminMostTestedLanguage: "Quiz le plus testé",
        quizAttemptsCount: "{count} tentatives de quiz", noAttemptsYet: "Aucune tentative de quiz pour le moment.",
        adminTopics: "Langages des quiz",
        adminQuizUsage: "Langages testés", quizUsageCount: "{attempts} tentatives · {learners} apprenants",
        noFeedback: "Aucun avis pour le moment.", close: "Fermer",
        adminIntro: "Créez des sujets et gérez les questions traduites sans modifier les fichiers source.",
        addLanguage: "Ajouter un langage", newLanguageQuiz: "Créer un quiz sur un langage",
        languageName: "Nom du langage", addAnotherQuestion: "Ajouter une question",
        saveLanguage: "Enregistrer le langage et les questions", question: "Question",
        questionEnglish: "Question (anglais)", questionFrench: "Question (français)",
        questionArabic: "Question (arabe)", optionsEnglish: "Options (anglais, une par ligne)",
        optionsFrench: "Options (français, une par ligne)", optionsArabic: "Options (arabe, une par ligne)",
        explanationEnglish: "Explication (anglais)", explanationFrench: "Explication (français)",
        explanationArabic: "Explication (arabe)", removeQuestion: "Supprimer la question",
        languageSaved: "Le langage et ses questions ont été enregistrés.",
        questionLimit: "Un quiz peut contenir jusqu’à 10 questions.",
        createTopic: "Créer un sujet", topicId: "Identifiant du sujet (minuscules, avec des tirets)",
        saveTopic: "Enregistrer le sujet", manageQuestions: "Gérer les questions", topic: "Sujet",
        questionId: "Identifiant de la question (minuscules, avec des tirets)", questionType: "Type de question",
        correctOption: "Numéro de la bonne réponse (à partir de 1)", displayOrder: "Ordre d’affichage",
        addQuestion: "Ajouter la question", updateQuestion: "Modifier la question",
        cancelEdit: "Annuler la modification", existingQuestions: "Questions existantes",
        userFeedback: "Avis des apprenants", noQuestionsAdmin: "Aucune question pour ce sujet.",
        edit: "Modifier", delete: "Supprimer", feedbackTitle: "Aidez-nous à nous améliorer",
        feedbackIntro: "Donnez votre avis sur l’apprentissage du développement web avec cette application.",
        rating: "Évaluation", feedbackMessage: "Votre avis", sendFeedback: "Envoyer l’avis",
        audience: "Pour les étudiants qui apprennent le développement web en Tunisie et ailleurs.",
        signInRequired: "Connectez-vous ou créez un compte pour enregistrer votre progression.",
        signedInAs: "Connecté en tant que", completed: "terminé", best: "Meilleur",
        saving: "Enregistrement de vos résultats…", noDue: "Aucune question à réviser dans ce sujet.",
        serverError: "Impossible de joindre le service. Veuillez réessayer.",
        savedFeedback: "Merci. Votre avis a été enregistré.",
        questionRemoved: "La question a bien été supprimée.", confirmDelete: "Supprimer cette question ? Cette action est définitive.",
        adminOnly: "Ce compte ne dispose pas des droits d’administration.",
        quizNumber: "Question {current} sur {total}", score: "Score : {score}",
        reviewResult: "Votre réponse : {answer}", correctResult: "Bonne réponse : {answer}",
        noReview: "Toutes vos réponses sont correctes. Rien à revoir.",
        authLogin: "Se connecter", authRegister: "Créer un compte",
        reviewDueCount: "{count} à réviser", averagePercent: "{value}%",
        questionCount: "{count} questions", quizProgress: "{attempts} tentatives · Meilleur {percent}%",
        feedbackPrivacy: "Les avis sont visibles par les administrateurs. Si vous êtes connecté, ils peuvent être associés à votre compte. N’incluez pas d’informations sensibles.",
        quizProgressLabel: "Progression du quiz", displayPreferences: "Préférences d’affichage",
        accountAction: "Action du compte"
    },
    ar: {
        skip: "انتقل إلى المحتوى", title: "اختبارات تعلم الويب",
        tagline: "تدريب ميسّر للجيل القادم من مطوري الويب.",
        language: "اللغة", darkMode: "الوضع الداكن", lightMode: "الوضع الفاتح", textSize: "حجم النص",
        signIn: "تسجيل الدخول", createAccount: "إنشاء حساب",
        accountIntro: "أنشئ حسابًا لحفظ تقدمك والتدرب على أي جهاز.",
        username: "اسم المستخدم", email: "البريد الإلكتروني", password: "كلمة المرور", signOut: "تسجيل الخروج",
        dashboard: "لوحة التعلم", attempts: "محاولات الاختبار",
        average: "متوسط النتيجة", topicsCompleted: "المواضيع التي تدربت عليها", dueReviews: "مراجعات مستحقة",
        recentActivity: "النشاط الأخير", noActivity: "لا توجد محاولات اختبار بعد.",
        chooseTopic: "اختر موضوعًا", topics: "المواضيع", difficulty: "المستوى", allLevels: "كل المستويات",
        beginner: "مبتدئ", intermediate: "متوسط", advanced: "متقدم",
        startQuiz: "ابدأ الاختبار", reviewDue: "راجع المستحق", noQuizzes: "لا توجد مواضيع متاحة بعد.",
        noQuestions: "لا توجد أسئلة تطابق هذا الاختيار.",
        yourAnswer: "إجابتك", checkAnswer: "تحقق من الإجابة", nextQuestion: "السؤال التالي",
        finalResult: "النتيجة النهائية", reviewTitle: "أسئلة للمراجعة", backToTopics: "العودة إلى المواضيع",
        correct: "إجابة صحيحة! أحسنت.", incorrect: "ليست صحيحة. الإجابة الصحيحة هي:",
        explanation: "الشرح", perfect: "عمل ممتاز! جميع إجاباتك صحيحة.",
        good: "أحسنت! واصل التدريب لتحسين نتيجتك.",
        retry: "واصل المحاولة! راجع الإجابات وحاول مجددًا.",
        admin: "الإدارة", create: "إنشاء", adminDashboard: "لوحة تحكم الإدارة",
        adminUsers: "المتعلمون المسجلون", adminMostTestedLanguage: "الاختبار الأكثر اختبارًا",
        quizAttemptsCount: "{count} محاولة اختبار", noAttemptsYet: "لا توجد محاولات اختبار بعد.",
        adminTopics: "لغات الاختبار",
        adminQuizUsage: "اللغات التي يتم اختبارها",
        quizUsageCount: "{attempts} محاولة · {learners} متعلمون",
        noFeedback: "لا توجد آراء بعد.", close: "إغلاق",
        adminIntro: "أنشئ المواضيع وأدر الأسئلة المترجمة دون تعديل ملفات المصدر.",
        addLanguage: "إضافة لغة جديدة", newLanguageQuiz: "إنشاء اختبار للغة جديدة",
        languageName: "اسم اللغة", addAnotherQuestion: "أضف سؤالًا آخر",
        saveLanguage: "احفظ اللغة والأسئلة", question: "السؤال",
        questionEnglish: "السؤال (بالإنجليزية)", questionFrench: "السؤال (بالفرنسية)",
        questionArabic: "السؤال (بالعربية)", optionsEnglish: "الخيارات (بالإنجليزية، خيار في كل سطر)",
        optionsFrench: "الخيارات (بالفرنسية، خيار في كل سطر)",
        optionsArabic: "الخيارات (بالعربية، خيار في كل سطر)",
        explanationEnglish: "الشرح (بالإنجليزية)", explanationFrench: "الشرح (بالفرنسية)",
        explanationArabic: "الشرح (بالعربية)", removeQuestion: "احذف السؤال",
        languageSaved: "تم حفظ اللغة والأسئلة.", questionLimit: "يمكن أن يحتوي الاختبار على 10 أسئلة كحد أقصى.",
        createTopic: "إنشاء موضوع", topicId: "معرّف الموضوع (أحرف صغيرة وشرطات)",
        saveTopic: "حفظ الموضوع", manageQuestions: "إدارة الأسئلة", topic: "الموضوع",
        questionId: "معرّف السؤال (أحرف صغيرة وشرطات)", questionType: "نوع السؤال",
        correctOption: "رقم الإجابة الصحيحة (يبدأ من 1)", displayOrder: "ترتيب العرض",
        addQuestion: "أضف السؤال", updateQuestion: "حدّث السؤال",
        cancelEdit: "إلغاء التعديل", existingQuestions: "الأسئلة الحالية",
        userFeedback: "آراء المتعلمين", noQuestionsAdmin: "لا توجد أسئلة لهذا الموضوع بعد.",
        edit: "تعديل", delete: "حذف", feedbackTitle: "ساعدنا على التحسين",
        feedbackIntro: "شاركنا رأيك في تعلم تطوير الويب باستخدام هذا التطبيق.",
        rating: "التقييم", feedbackMessage: "رأيك", sendFeedback: "أرسل الرأي",
        audience: "للطلاب الذين يتعلمون تطوير الويب في تونس وخارجها.",
        signInRequired: "سجّل الدخول أو أنشئ حسابًا لحفظ تقدمك.",
        signedInAs: "تم تسجيل الدخول باسم", completed: "مكتمل", best: "الأفضل",
        saving: "جارٍ حفظ النتائج…", noDue: "لا توجد أسئلة مستحقة للمراجعة في هذا الموضوع.",
        serverError: "تعذر الاتصال بخدمة التعلم. حاول مرة أخرى.",
        savedFeedback: "شكرًا لك. تم تسجيل رأيك.",
        questionRemoved: "تم حذف السؤال.", confirmDelete: "هل تريد حذف هذا السؤال؟ لا يمكن التراجع عن ذلك.",
        adminOnly: "هذا الحساب ليس لديه صلاحية الإدارة.",
        quizNumber: "السؤال {current} من {total}", score: "النتيجة: {score}",
        reviewResult: "إجابتك: {answer}", correctResult: "الإجابة الصحيحة: {answer}",
        noReview: "أجبت عن جميع الأسئلة بشكل صحيح. لا يوجد ما يحتاج إلى مراجعة.",
        authLogin: "تسجيل الدخول", authRegister: "إنشاء حساب",
        reviewDueCount: "{count} مستحقة", averagePercent: "{value}%",
        questionCount: "{count} سؤال", quizProgress: "{attempts} محاولات · الأفضل {percent}%",
        feedbackPrivacy: "تظهر الآراء للمسؤولين. إذا سجلت الدخول، فقد يرتبط رأيك بحسابك. لا تكتب معلومات حساسة.",
        quizProgressLabel: "تقدم الاختبار", displayPreferences: "تفضيلات العرض",
        accountAction: "إجراء الحساب"
    }
};

const supportedLanguages = ['en', 'fr', 'ar'];
const savedLanguage = readPreference('quiz-language', 'en');
const state = {
    language: supportedLanguages.includes(savedLanguage) ? savedLanguage : 'en',
    csrfToken: '',
    user: null,
    quizzes: [],
    dashboard: null,
    currentQuiz: null,
    currentDifficulty: 'all',
    questions: [],
    answers: [],
    questionIndex: 0,
    score: 0,
    authMode: 'login',
    editingQuestionId: null,
    nextLanguageQuestionId: 0,
    adminStats: null,
    adminFeedback: null
};

const $ = selector => document.querySelector(selector);
const byId = id => document.getElementById(id);
const uiText = (key, values = {}) => {
    let text = translations[state.language][key] || translations.en[key] || key;
    Object.entries(values).forEach(([name, value]) => {
        text = text.replaceAll(`{${name}}`, value);
    });
    return text;
};

async function api(url, options = {}) {
    const method = options.method || 'GET';
    const headers = { ...(options.headers || {}) };
    if (options.body && typeof options.body !== 'string') {
        headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(options.body);
    }
    if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
        headers['X-CSRF-Token'] = state.csrfToken;
    }
    let response;
    try {
        response = await fetch(url, { ...options, method, headers, credentials: 'same-origin' });
    } catch (error) {
        throw new Error(uiText('serverError'), { cause: error });
    }
    if (response.status === 204) return null;
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        const error = new Error(data.error || uiText('serverError'));
        error.status = response.status;
        throw error;
    }
    return data;
}

function readPreference(key, fallback) {
    try {
        return localStorage.getItem(key) || fallback;
    } catch (error) {
        console.warn('Browser preferences are unavailable.', error);
        return fallback;
    }
}

function savePreference(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        console.warn('Browser preferences could not be saved.', error);
    }
}

function setNotice(element, message, isError = false) {
    element.textContent = message;
    element.classList.remove('hidden', 'error');
    if (isError) element.classList.add('error');
}

function applyLanguage() {
    document.documentElement.lang = state.language;
    document.documentElement.dir = state.language === 'ar' ? 'rtl' : 'ltr';
    byId('language-select').value = state.language;
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.dataset.i18n;
        element.textContent = uiText(key);
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
        element.setAttribute('aria-label', uiText(element.dataset.i18nAriaLabel));
    });
    updateLanguageQuestionLabels();
    if (state.adminStats) renderAdminStats(state.adminStats);
    if (state.adminFeedback) renderFeedback(state.adminFeedback);
    byId('auth-intro').textContent = uiText('accountIntro');
    byId('username-input').placeholder = uiText('username');
    byId('email-input').placeholder = uiText('email');
    byId('password-input').placeholder = uiText('password');
    byId('text-size').setAttribute('aria-label', uiText('textSize'));
    byId('theme-toggle').textContent = document.body.classList.contains('dark-theme')
        ? uiText('lightMode') : uiText('darkMode');
    byId('theme-toggle').setAttribute('aria-pressed', String(document.body.classList.contains('dark-theme')));
    renderQuizzes();
    renderDashboard();
    if (state.currentQuiz && !byId('quiz-screen').classList.contains('hidden')) {
        showQuestion();
    }
}

function setAuthMode(mode) {
    state.authMode = mode;
    const registering = mode === 'register';
    byId('auth-title').textContent = uiText(registering ? 'createAccount' : 'signIn');
    byId('auth-submit-btn').textContent = uiText(registering ? 'createAccount' : 'signIn');
    byId('username-label').classList.toggle('hidden', !registering);
    byId('username-input').classList.toggle('hidden', !registering);
    byId('username-input').required = registering;
    byId('password-input').autocomplete = registering ? 'new-password' : 'current-password';
    byId('show-login-btn').classList.toggle('btn-secondary', !registering);
    byId('show-login-btn').classList.toggle('btn-quiet', registering);
    byId('show-register-btn').classList.toggle('btn-secondary', registering);
    byId('show-register-btn').classList.toggle('btn-quiet', !registering);
}

function setUser(user) {
    state.user = user;
    byId('auth-card').classList.toggle('hidden', Boolean(user));
    byId('learning-area').classList.toggle('hidden', !user);
    if (!user) {
        byId('admin-dashboard-card').classList.add('hidden');
        byId('admin-card').classList.add('hidden');
        byId('dashboard-card').classList.remove('hidden');
        byId('feedback-card').classList.remove('hidden');
        return;
    }
    byId('welcome-user').textContent = `${uiText('signedInAs')} ${user.username}`;
    byId('admin-open-btn').classList.toggle('hidden', user.role !== 'admin');
    showLearningOverview();
    refreshDashboard();
}

function showLearningOverview() {
    const isAdmin = state.user && state.user.role === 'admin';
    byId('admin-dashboard-card').classList.toggle('hidden', !isAdmin);
    byId('dashboard-card').classList.toggle('hidden', isAdmin);
    byId('quiz-list-section').classList.toggle('hidden', isAdmin);
    byId('feedback-card').classList.toggle('hidden', isAdmin);
    byId('admin-card').classList.add('hidden');
}

async function refreshDashboard() {
    if (!state.user) return;
    try {
        if (state.user.role === 'admin') {
            await loadAdminDashboard();
            await loadQuizzes();
            return;
        }
        state.dashboard = await api('/api/dashboard');
        renderDashboard();
        await loadQuizzes();
    } catch (error) {
        if (error.status === 401) {
            setUser(null);
            return;
        }
        showGlobalError(error.message);
    }
}

function renderDashboard() {
    if (!state.dashboard) return;
    const summary = state.dashboard.summary;
    byId('stat-attempts').textContent = summary.attempts;
    byId('stat-average').textContent = uiText('averagePercent', { value: summary.average_percent });
    byId('stat-topics').textContent = summary.quizzes_completed;
    byId('stat-due').textContent = summary.due_count;
    const recent = byId('recent-attempts');
    recent.replaceChildren();
    if (!state.dashboard.recent.length) {
        const item = document.createElement('li');
        item.textContent = uiText('noActivity');
        recent.appendChild(item);
        return;
    }
    state.dashboard.recent.forEach(attempt => {
        const item = document.createElement('li');
        const title = state.quizzes.find(quiz => quiz.slug === attempt.slug)?.title || attempt.title_en;
        item.textContent = `${title}: ${attempt.score}/${attempt.question_count} · ${new Date(attempt.completed_at).toLocaleDateString(state.language)}`;
        recent.appendChild(item);
    });
}

async function loadQuizzes() {
    const data = await api(`/api/quizzes?lang=${state.language}`);
    state.quizzes = data.quizzes;
    renderQuizzes();
    renderDashboard();
}

function renderQuizzes() {
    if (!state.user) return;
    const list = byId('quiz-list');
    list.replaceChildren();
    const dueCounts = new Map((state.dashboard?.dueByQuiz || []).map(item => [item.slug, Number(item.due_count)]));
    const progressByQuiz = new Map((state.dashboard?.progressByQuiz || []).map(item => [item.slug, item]));
    if (!state.quizzes.length) {
        setNotice(byId('quiz-list-message'), uiText('noQuizzes'));
        return;
    }
    byId('quiz-list-message').classList.add('hidden');
    state.quizzes.forEach(quiz => {
        const article = document.createElement('article');
        article.className = 'quiz-choice';
        const title = document.createElement('h3');
        title.textContent = quiz.title;
        const description = document.createElement('p');
        description.textContent = quiz.description;
        const count = document.createElement('p');
        count.textContent = uiText('questionCount', { count: quiz.question_count });
        const progress = progressByQuiz.get(quiz.slug);
        if (progress) {
            const progressText = document.createElement('p');
            progressText.textContent = uiText('quizProgress', {
                attempts: progress.attempts,
                percent: progress.best_percent
            });
            article.append(title, description, count, progressText);
        } else {
            article.append(title, description, count);
        }
        const buttons = document.createElement('div');
        buttons.className = 'quiz-actions';
        const start = document.createElement('button');
        start.type = 'button';
        start.className = 'btn btn-primary';
        start.textContent = uiText('startQuiz');
        start.addEventListener('click', () => startQuiz(quiz, false));
        buttons.appendChild(start);
        const due = dueCounts.get(quiz.slug) || 0;
        if (due) {
            const review = document.createElement('button');
            review.type = 'button';
            review.className = 'btn btn-secondary';
            review.textContent = `${uiText('reviewDue')} (${due})`;
            review.addEventListener('click', () => startQuiz(quiz, true));
            buttons.appendChild(review);
        }
        article.append(title, description, count, buttons);
        list.appendChild(article);
    });
}

async function startQuiz(quiz, reviewOnly) {
    const params = new URLSearchParams({ lang: state.language });
    if (reviewOnly) params.set('review', 'true');
    try {
        const data = await api(`/api/quizzes/${encodeURIComponent(quiz.slug)}/questions?${params}`);
        if (!data.questions.length) {
            setNotice(byId('quiz-list-message'), reviewOnly ? uiText('noDue') : uiText('noQuestions'));
            return;
        }
        state.currentQuiz = quiz;
        state.currentDifficulty = reviewOnly ? 'review' : 'all';
        state.questions = data.questions;
        state.answers = [];
        state.score = 0;
        state.questionIndex = 0;
        byId('result-screen').classList.add('hidden');
        byId('quiz-list-section').classList.add('hidden');
        byId('admin-dashboard-card').classList.add('hidden');
        byId('dashboard-card').classList.add('hidden');
        byId('feedback-card').classList.add('hidden');
        byId('quiz-screen').classList.remove('hidden');
        showQuestion();
    } catch (error) {
        showGlobalError(error.message);
    }
}

function showQuestion() {
    const question = state.questions[state.questionIndex];
    const progress = byId('progress-bar');
    const percent = Math.round((state.questionIndex / state.questions.length) * 100);
    progress.style.width = `${percent}%`;
    progress.parentElement.setAttribute('aria-valuenow', percent);
    byId('quiz-title').textContent = state.currentQuiz.title;
    byId('question-counter').textContent = uiText('quizNumber', {
        current: state.questionIndex + 1,
        total: state.questions.length
    });
    byId('score-live').textContent = uiText('score', { score: state.score });
    byId('question-text').textContent = question.prompt;
    byId('feedback').className = 'feedback hidden';
    byId('next-btn').classList.add('hidden');
    byId('options-container').replaceChildren();
    byId('answer-form').classList.toggle('hidden', question.type !== 'fill-blank');
    byId('answer-input').value = '';
    byId('answer-input').disabled = false;
    byId('submit-answer-btn').disabled = false;
    byId('language-select').disabled = false;

    if (question.type === 'multiple-choice') {
        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'option-btn';
            button.textContent = option;
            button.addEventListener('click', () => checkAnswer(index));
            byId('options-container').appendChild(button);
        });
        byId('question-text').focus();
    } else {
        byId('answer-input').focus();
    }
}

async function checkAnswer(answer) {
    const question = state.questions[state.questionIndex];
    const isMultipleChoice = question.type === 'multiple-choice';
    const submittedAnswer = isMultipleChoice ? answer : byId('answer-input').value.trim();
    if (!isMultipleChoice && !submittedAnswer) {
        byId('answer-input').focus();
        return;
    }

    byId('answer-input').disabled = true;
    byId('submit-answer-btn').disabled = true;
    document.querySelectorAll('.option-btn').forEach(button => {
        button.disabled = true;
    });
    try {
        const result = await api(`/api/questions/${question.id}/check`, {
            method: 'POST',
            body: { answer: submittedAnswer, lang: state.language }
        });
        state.answers[state.questionIndex] = { questionId: question.id, answer: submittedAnswer };
        if (result.correct) state.score++;
        if (isMultipleChoice) {
            document.querySelectorAll('.option-btn').forEach((button, index) => {
                if (index === Number(result.correctOption)) button.classList.add('correct');
            });
            if (!result.correct) document.querySelectorAll('.option-btn')[submittedAnswer].classList.add('wrong');
        }
        byId('score-live').textContent = uiText('score', { score: state.score });
        byId('language-select').disabled = true;
        const feedback = byId('feedback');
        feedback.className = `feedback ${result.correct ? 'correct' : 'wrong'}`;
        feedback.textContent = `${result.correct ? uiText('correct') : `${uiText('incorrect')} ${result.correctAnswer}`}\n\n${uiText('explanation')}: ${result.explanation}`;
        feedback.focus();
        byId('next-btn').classList.remove('hidden');
        byId('next-btn').focus();
    } catch (error) {
        byId('language-select').disabled = false;
        byId('answer-input').disabled = false;
        byId('submit-answer-btn').disabled = false;
        document.querySelectorAll('.option-btn').forEach(button => {
            button.disabled = false;
            button.classList.remove('wrong', 'correct');
        });
        showGlobalError(error.message);
    }
}

async function goToNextQuestion() {
    if (state.questionIndex + 1 < state.questions.length) {
        state.questionIndex++;
        showQuestion();
        return;
    }
    const nextButton = byId('next-btn');
    nextButton.disabled = true;
    try {
        const result = await api('/api/attempts', {
            method: 'POST',
            body: {
                quizSlug: state.currentQuiz.slug,
                difficulty: state.currentDifficulty,
                lang: state.language,
                answers: state.answers
            }
        });
        showResults(result);
        await refreshDashboard();
    } catch (error) {
        nextButton.disabled = false;
        showGlobalError(error.message);
    }
}

function showResults(result) {
    byId('quiz-screen').classList.add('hidden');
    byId('result-screen').classList.remove('hidden');
    byId('final-score').textContent = result.score;
    byId('total-score').textContent = result.questionCount;
    const ratio = result.score / result.questionCount;
    byId('result-message').textContent = ratio === 1 ? uiText('perfect')
        : ratio >= 0.6 ? uiText('good') : uiText('retry');
    const review = byId('review-container');
    review.replaceChildren();
    if (!result.review.length) {
        const message = document.createElement('p');
        message.textContent = uiText('noReview');
        review.appendChild(message);
    } else {
        result.review.forEach(item => {
            const article = document.createElement('article');
            article.className = 'review-item';
            const prompt = state.questions.find(question => String(question.id) === item.questionId)?.prompt || '';
            const heading = document.createElement('h4');
            heading.textContent = prompt;
            const yourAnswer = document.createElement('p');
            yourAnswer.textContent = uiText('reviewResult', { answer: item.yourAnswer || '—' });
            const correct = document.createElement('p');
            correct.textContent = uiText('correctResult', { answer: item.correctAnswer });
            const explanation = document.createElement('p');
            explanation.textContent = `${uiText('explanation')}: ${item.explanation}`;
            article.append(heading, yourAnswer, correct, explanation);
            review.appendChild(article);
        });
    }
    byId('result-title').focus();
}

function showGlobalError(message) {
    const element = state.user ? byId('global-message') : byId('auth-message');
    setNotice(element, message || uiText('serverError'), true);
}

async function submitAuth(event) {
    event.preventDefault();
    const body = {
        email: byId('email-input').value,
        password: byId('password-input').value
    };
    if (state.authMode === 'register') body.username = byId('username-input').value;
    try {
        const result = await api(`/api/auth/${state.authMode === 'register' ? 'register' : 'login'}`, {
            method: 'POST',
            body
        });
        state.csrfToken = result.csrfToken;
        byId('auth-form').reset();
        byId('auth-message').classList.add('hidden');
        setUser(result.user);
    } catch (error) {
        setNotice(byId('auth-message'), error.message, true);
    }
}

async function logout() {
    try {
        await api('/api/auth/logout', { method: 'POST', body: {} });
        state.user = null;
        state.dashboard = null;
        state.quizzes = [];
        state.currentQuiz = null;
        const session = await api('/api/session');
        state.csrfToken = session.csrfToken;
        setUser(null);
        renderQuizzes();
    } catch (error) {
        showGlobalError(error.message);
    }
}

function showAdmin() {
    byId('admin-dashboard-card').classList.add('hidden');
    byId('dashboard-card').classList.add('hidden');
    byId('quiz-list-section').classList.add('hidden');
    byId('feedback-card').classList.add('hidden');
    byId('quiz-screen').classList.add('hidden');
    byId('result-screen').classList.add('hidden');
    byId('admin-card').classList.remove('hidden');
    loadAdminData();
}

function closeAdmin() {
    showLearningOverview();
}

async function loadAdminDashboard() {
    const [stats, feedbackResult] = await Promise.all([
        api('/api/admin/stats'),
        api('/api/admin/feedback')
    ]);
    state.adminStats = stats;
    state.adminFeedback = feedbackResult.feedback;
    renderAdminStats(stats);
    renderFeedback(feedbackResult.feedback);
}

async function loadAdminData() {
    try {
        const quizResult = await api('/api/admin/quizzes');
        renderAdminQuizzes(quizResult.quizzes);
        await loadAdminQuestions();
    } catch (error) {
        setNotice(byId('admin-message'), error.message, true);
    }
}

function renderAdminQuizzes(quizzes) {
    const select = byId('admin-quiz-select');
    const previous = select.value;
    select.replaceChildren();
    quizzes.forEach(quiz => {
        const option = document.createElement('option');
        option.value = quiz.slug;
        option.textContent = `${quiz.title_en} (${quiz.question_count})`;
        select.appendChild(option);
    });
    if (quizzes.some(quiz => quiz.slug === previous)) select.value = previous;
}

function renderAdminStats(stats) {
    byId('admin-stat-learners').textContent = stats.userCount;
    byId('admin-stat-topics').textContent = stats.quizUsage.length;
    const mostTested = stats.quizUsage.find(quiz => quiz.attemptCount > 0);
    byId('admin-stat-top-language').textContent = mostTested
        ? mostTested.title[state.language]
        : '—';
    byId('admin-stat-top-attempts').textContent = mostTested
        ? uiText('quizAttemptsCount', { count: mostTested.attemptCount })
        : uiText('noAttemptsYet');
    const list = byId('admin-language-stats');
    list.replaceChildren();
    if (!stats.quizUsage.length) {
        const item = document.createElement('li');
        item.textContent = uiText('noQuizzes');
        list.appendChild(item);
        return;
    }
    const maxAttempts = Math.max(...stats.quizUsage.map(quiz => quiz.attemptCount), 0);
    stats.quizUsage.forEach(quiz => {
        const item = document.createElement('li');
        const heading = document.createElement('div');
        heading.className = 'language-stat-heading';
        const title = document.createElement('strong');
        title.textContent = quiz.title[state.language];
        const usage = document.createElement('span');
        usage.textContent = uiText('quizUsageCount', {
            attempts: quiz.attemptCount,
            learners: quiz.learnerCount
        });
        const track = document.createElement('span');
        track.className = 'language-stat-track';
        track.setAttribute('aria-hidden', 'true');
        const fill = document.createElement('span');
        fill.className = 'language-stat-fill';
        fill.style.width = maxAttempts ? `${Math.round(quiz.attemptCount / maxAttempts * 100)}%` : '0%';
        track.appendChild(fill);
        heading.append(title, usage);
        item.append(heading, track);
        list.appendChild(item);
    });
}

async function loadAdminQuestions() {
    if (!byId('admin-quiz-select').value) return;
    const { questions } = await api(`/api/admin/quizzes/${encodeURIComponent(byId('admin-quiz-select').value)}/questions`);
    const list = byId('admin-question-list');
    list.replaceChildren();
    if (!questions.length) {
        const item = document.createElement('li');
        item.textContent = uiText('noQuestionsAdmin');
        list.appendChild(item);
    }
    questions.forEach(question => {
        const item = document.createElement('li');
        const label = document.createElement('span');
        label.textContent = `${question.prompt_en} (${question.difficulty})${question.is_active ? '' : ' — removed'}`;
        const edit = document.createElement('button');
        edit.type = 'button';
        edit.className = 'btn btn-quiet';
        edit.textContent = uiText('edit');
        edit.addEventListener('click', () => editQuestion(question));
        item.append(label, edit);
        if (question.is_active) {
            const remove = document.createElement('button');
            remove.type = 'button';
            remove.className = 'btn btn-quiet danger';
            remove.textContent = uiText('delete');
            remove.addEventListener('click', () => deleteQuestion(question.id));
            item.appendChild(remove);
        }
        list.appendChild(item);
    });
    state.adminQuestions = questions;
}

function renderFeedback(feedback) {
    const list = byId('feedback-list');
    list.replaceChildren();
    if (!feedback.length) {
        const item = document.createElement('li');
        item.textContent = uiText('noFeedback');
        list.appendChild(item);
        return;
    }
    feedback.forEach(entry => {
        const item = document.createElement('li');
        const heading = document.createElement('strong');
        heading.textContent = `${entry.rating}/5 · ${entry.username || 'Guest'} · ${new Date(entry.created_at).toLocaleDateString(state.language)}`;
        const message = document.createElement('p');
        message.textContent = entry.message;
        item.append(heading, message);
        list.appendChild(item);
    });
}

function splitLines(value) {
    return value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
}

function editQuestion(question) {
    state.editingQuestionId = question.id;
    byId('question-id').value = question.slug;
    byId('question-type').value = question.type;
    byId('question-difficulty').value = question.difficulty;
    for (const locale of ['en', 'fr', 'ar']) {
        byId(`prompt-${locale}`).value = question[`prompt_${locale}`];
        byId(`correct-${locale}`).value = question[`correct_answer_${locale}`];
        byId(`explanation-${locale}`).value = question[`explanation_${locale}`];
        byId(`options-${locale}`).value = (question[`options_${locale}`] || []).join('\n');
        byId(`accepted-${locale}`).value = (question[`accepted_answers_${locale}`] || []).join('\n');
    }
    byId('answer-index').value = Number(question.answer_index) + 1;
    byId('question-order').value = question.sort_order;
    byId('save-question-btn').textContent = uiText('updateQuestion');
    byId('cancel-edit-btn').classList.remove('hidden');
    updateQuestionTypeFields();
    byId('question-id').focus();
}

function resetQuestionForm() {
    state.editingQuestionId = null;
    byId('question-form').reset();
    byId('question-order').value = 0;
    byId('save-question-btn').textContent = uiText('addQuestion');
    byId('cancel-edit-btn').classList.add('hidden');
    updateQuestionTypeFields();
}

function updateQuestionTypeFields() {
    const isFillBlank = byId('question-type').value === 'fill-blank';
    byId('choice-fields').classList.toggle('hidden', isFillBlank);
    byId('blank-fields').classList.toggle('hidden', !isFillBlank);
}

function questionPayload() {
    const type = byId('question-type').value;
    const body = {
        slug: byId('question-id').value,
        type,
        difficulty: byId('question-difficulty').value,
        prompt: { en: byId('prompt-en').value, fr: byId('prompt-fr').value, ar: byId('prompt-ar').value },
        correctAnswer: { en: byId('correct-en').value, fr: byId('correct-fr').value, ar: byId('correct-ar').value },
        explanation: { en: byId('explanation-en').value, fr: byId('explanation-fr').value, ar: byId('explanation-ar').value },
        sortOrder: Number(byId('question-order').value)
    };
    if (type === 'multiple-choice') {
        body.options = {
            en: splitLines(byId('options-en').value),
            fr: splitLines(byId('options-fr').value),
            ar: splitLines(byId('options-ar').value)
        };
        body.answerIndex = Number(byId('answer-index').value) - 1;
    } else {
        body.acceptedAnswers = {
            en: splitLines(byId('accepted-en').value),
            fr: splitLines(byId('accepted-fr').value),
            ar: splitLines(byId('accepted-ar').value)
        };
    }
    return body;
}

async function saveQuestion(event) {
    event.preventDefault();
    const isEditing = Boolean(state.editingQuestionId);
    const endpoint = isEditing
        ? `/api/admin/questions/${state.editingQuestionId}`
        : `/api/admin/quizzes/${encodeURIComponent(byId('admin-quiz-select').value)}/questions`;
    try {
        await api(endpoint, { method: isEditing ? 'PUT' : 'POST', body: questionPayload() });
        resetQuestionForm();
        await loadAdminQuestions();
        await loadQuizzes();
        setNotice(byId('admin-message'), uiText(isEditing ? 'updateQuestion' : 'addQuestion'));
    } catch (error) {
        setNotice(byId('admin-message'), error.message, true);
    }
}

async function deleteQuestion(questionId) {
    if (!window.confirm(uiText('confirmDelete'))) return;
    try {
        await api(`/api/admin/questions/${questionId}`, { method: 'DELETE' });
        await loadAdminQuestions();
        await loadQuizzes();
        setNotice(byId('admin-message'), uiText('questionRemoved'));
    } catch (error) {
        setNotice(byId('admin-message'), error.message, true);
    }
}

async function createTopic(event) {
    event.preventDefault();
    try {
        await api('/api/admin/quizzes', {
            method: 'POST',
            body: {
                slug: byId('topic-slug').value,
                title: {
                    en: byId('topic-title-en').value,
                    fr: byId('topic-title-fr').value,
                    ar: byId('topic-title-ar').value
                },
                description: {
                    en: byId('topic-description-en').value,
                    fr: byId('topic-description-fr').value,
                    ar: byId('topic-description-ar').value
                }
            }
        });
        byId('topic-form').reset();
        await loadAdminData();
        await loadQuizzes();
        await loadAdminDashboard();
        setNotice(byId('admin-message'), uiText('saveTopic'));
    } catch (error) {
        setNotice(byId('admin-message'), error.message, true);
    }
}

function updateLanguageQuestionLabels() {
    const questions = [...byId('language-questions').children];
    questions.forEach((section, index) => {
        section.querySelector('legend').textContent = `${uiText('question')} ${index + 1}`;
        section.querySelectorAll('[data-i18n]').forEach(element => {
            element.textContent = uiText(element.dataset.i18n);
        });
        const removeButton = section.querySelector('.remove-language-question-btn');
        removeButton.disabled = questions.length === 1;
    });
    byId('add-language-question-btn').disabled = questions.length >= 10;
}

function addLanguageQuestion(shouldFocus = true) {
    const questions = byId('language-questions');
    if (questions.children.length >= 10) {
        setNotice(byId('admin-message'), uiText('questionLimit'), true);
        return;
    }
    const fragment = byId('language-question-template').content.cloneNode(true);
    const section = fragment.querySelector('.language-question');
    const questionNumber = ++state.nextLanguageQuestionId;
    section.querySelectorAll('[data-field]').forEach(element => {
        const field = element.dataset.field;
        const isLabel = field.endsWith('-label');
        const controlName = isLabel ? field.slice(0, -6) : field;
        const id = `language-question-${questionNumber}-${controlName}`;
        element.id = id;
        if (isLabel) element.htmlFor = id;
        else element.name = `question-${questionNumber}-${controlName}`;
    });
    section.querySelector('.remove-language-question-btn').addEventListener('click', () => {
        section.remove();
        updateLanguageQuestionLabels();
    });
    questions.appendChild(fragment);
    updateLanguageQuestionLabels();
    if (shouldFocus) section.querySelector('[data-field="prompt-en"]').focus();
}

function languageQuestionPayload(section, sortOrder) {
    const options = Object.fromEntries(['en', 'fr', 'ar'].map(locale => [
        locale,
        splitLines(section.querySelector(`[data-field="options-${locale}"]`).value)
    ]));
    const answerIndex = Number(section.querySelector('[data-field="answer-index"]').value) - 1;
    return {
        difficulty: section.querySelector('[data-field="difficulty"]').value,
        prompt: Object.fromEntries(['en', 'fr', 'ar'].map(locale => [
            locale,
            section.querySelector(`[data-field="prompt-${locale}"]`).value
        ])),
        options,
        answerIndex,
        correctAnswer: Object.fromEntries(['en', 'fr', 'ar'].map(locale => [
            locale,
            options[locale][answerIndex] || ''
        ])),
        explanation: Object.fromEntries(['en', 'fr', 'ar'].map(locale => [
            locale,
            section.querySelector(`[data-field="explanation-${locale}"]`).value
        ])),
        sortOrder
    };
}

async function createLanguage(event) {
    event.preventDefault();
    const submitButton = byId('save-language-btn');
    submitButton.disabled = true;
    try {
        const questions = [...byId('language-questions').children]
            .map((section, index) => languageQuestionPayload(section, index));
        const result = await api('/api/admin/languages', {
            method: 'POST',
            body: { name: byId('language-name').value, questions }
        });
        byId('language-form').reset();
        byId('language-questions').replaceChildren();
        state.nextLanguageQuestionId = 0;
        addLanguageQuestion(false);
        byId('language-dialog').close();
        await loadQuizzes();
        await loadAdminData();
        await loadAdminDashboard();
        byId('admin-quiz-select').value = result.slug;
        await loadAdminQuestions();
        setNotice(byId('admin-message'), uiText('languageSaved'));
    } catch (error) {
        setNotice(byId('admin-message'), error.message, true);
    } finally {
        submitButton.disabled = false;
    }
}

async function submitFeedback(event) {
    event.preventDefault();
    try {
        await api('/api/feedback', {
            method: 'POST',
            body: { rating: Number(byId('feedback-rating').value), message: byId('feedback-message').value }
        });
        byId('feedback-form').reset();
        setNotice(byId('feedback-status'), uiText('savedFeedback'));
    } catch (error) {
        setNotice(byId('feedback-status'), error.message, true);
    }
}

function setTheme(dark) {
    document.body.classList.toggle('dark-theme', dark);
    byId('theme-toggle').setAttribute('aria-pressed', String(dark));
    byId('theme-toggle').textContent = uiText(dark ? 'lightMode' : 'darkMode');
    savePreference('quiz-theme', dark ? 'dark' : 'light');
}

function setTextSize(value) {
    document.documentElement.style.setProperty('--text-scale', `${value / 100}`);
    byId('text-size').value = value;
    savePreference('quiz-text-size', value);
}

async function initialize() {
    applyLanguage();
    setTheme(readPreference('quiz-theme', 'light') === 'dark');
    const savedTextSize = Number(readPreference('quiz-text-size', '100'));
    setTextSize(Number.isFinite(savedTextSize) ? Math.min(125, Math.max(90, savedTextSize)) : 100);
    setAuthMode('login');
    byId('language-select').addEventListener('change', event => {
        changeLanguage(event.target.value);
    });
    byId('theme-toggle').addEventListener('click', () => {
        setTheme(!document.body.classList.contains('dark-theme'));
    });
    byId('text-size').addEventListener('input', event => setTextSize(event.target.value));
    byId('show-login-btn').addEventListener('click', () => setAuthMode('login'));
    byId('show-register-btn').addEventListener('click', () => setAuthMode('register'));
    byId('auth-form').addEventListener('submit', submitAuth);
    byId('logout-btn').addEventListener('click', logout);
    byId('answer-form').addEventListener('submit', event => {
        event.preventDefault();
        checkAnswer();
    });
    byId('next-btn').addEventListener('click', goToNextQuestion);
    byId('back-to-topics-btn').addEventListener('click', async () => {
        byId('result-screen').classList.add('hidden');
        showLearningOverview();
        state.currentQuiz = null;
        await refreshDashboard();
        if (state.user) {
            byId(state.user.role === 'admin' ? 'admin-dashboard-title' : 'quiz-list-title').focus();
        }
    });
    byId('admin-open-btn').addEventListener('click', showAdmin);
    byId('admin-close-btn').addEventListener('click', closeAdmin);
    byId('add-language-btn').addEventListener('click', () => byId('language-dialog').showModal());
    byId('close-language-dialog-btn').addEventListener('click', () => byId('language-dialog').close());
    byId('add-language-question-btn').addEventListener('click', addLanguageQuestion);
    byId('language-form').addEventListener('submit', createLanguage);
    byId('admin-quiz-select').addEventListener('change', loadAdminQuestions);
    byId('question-type').addEventListener('change', updateQuestionTypeFields);
    byId('question-form').addEventListener('submit', saveQuestion);
    byId('cancel-edit-btn').addEventListener('click', resetQuestionForm);
    byId('topic-form').addEventListener('submit', createTopic);
    byId('feedback-form').addEventListener('submit', submitFeedback);
    addLanguageQuestion(false);

    try {
        const session = await api('/api/session');
        state.csrfToken = session.csrfToken;
        if (session.user) setUser(session.user);
        else setUser(null);
    } catch (error) {
        showGlobalError(error.message);
    }
}

async function changeLanguage(language) {
    const isInQuiz = state.currentQuiz && !byId('quiz-screen').classList.contains('hidden');
    state.language = language;
    savePreference('quiz-language', state.language);
    applyLanguage();
    if (!state.user) return;
    try {
        await loadQuizzes();
        if (isInQuiz) {
            state.currentQuiz = state.quizzes.find(quiz => quiz.slug === state.currentQuiz.slug) || state.currentQuiz;
            const params = new URLSearchParams({ lang: state.language });
            if (state.currentDifficulty === 'review') params.set('review', 'true');
            else if (state.currentDifficulty !== 'all') params.set('difficulty', state.currentDifficulty);
            const result = await api(`/api/quizzes/${encodeURIComponent(state.currentQuiz.slug)}/questions?${params}`);
            state.questions = result.questions;
            if (state.questionIndex >= state.questions.length) state.questionIndex = 0;
            showQuestion();
        }
    } catch (error) {
        showGlobalError(error.message);
    }
}

initialize();
