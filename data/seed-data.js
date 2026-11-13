function text(en, fr, ar) {
    return { en, fr, ar };
}

function multipleChoice(slug, difficulty, prompt, options, answerIndex, correctAnswer, explanation) {
    return { slug, difficulty, type: 'multiple-choice', prompt, options, answerIndex, correctAnswer, explanation };
}

function fillBlank(slug, difficulty, prompt, acceptedAnswers, correctAnswer, explanation) {
    return { slug, difficulty, type: 'fill-blank', prompt, acceptedAnswers, correctAnswer, explanation };
}

const sourceQuizzes = [
    {
        slug: 'html',
        title: text('HTML', 'HTML', 'HTML'),
        description: text(
            'Learn the structure and meaning of web page content.',
            'Apprenez la structure et le sens du contenu des pages web.',
            'تعلّم بنية ومحتوى صفحات الويب'
        ),
        questions: [
            multipleChoice('html-acronym', 'beginner',
                text('What does HTML stand for?', 'Que signifie HTML ?', 'ماذا تعني HTML؟'),
                {
                    en: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Mark Language', 'Home Tool Markup Language'],
                    fr: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Mark Language', 'Home Tool Markup Language'],
                    ar: ['لغة ترميز النص التشعبي', 'لغة التكنولوجيا الحديثة', 'لغة نقل النص التشعبي', 'لغة ترميز أدوات الصفحة الرئيسية']
                },
                0, text('Hyper Text Markup Language', 'Hyper Text Markup Language', 'لغة ترميز النص التشعبي'),
                text('HTML uses markup tags to structure content on web pages.', 'HTML utilise des balises pour structurer le contenu des pages web.', 'تستخدم HTML وسومًا لتنظيم المحتوى في صفحات الويب.')
            ),
            multipleChoice('html-main', 'beginner',
                text('Which tag contains the main content of a page?', 'Quelle balise contient le contenu principal d’une page ?', 'ما الوسم الذي يحتوي على المحتوى الرئيسي للصفحة؟'),
                { en: ['<section>', '<header>', '<main>', '<div>'], fr: ['<section>', '<header>', '<main>', '<div>'], ar: ['<section>', '<header>', '<main>', '<div>'] },
                2, text('<main>', '<main>', '<main>'),
                text('The <main> element identifies the primary content of a page.', 'L’élément <main> identifie le contenu principal d’une page.', 'يحدد العنصر <main> المحتوى الأساسي للصفحة.')
            ),
            multipleChoice('html-link', 'beginner',
                text('Which tag creates a link to another page?', 'Quelle balise crée un lien vers une autre page ?', 'ما الوسم الذي ينشئ رابطًا إلى صفحة أخرى؟'),
                { en: ['<link>', '<a>', '<href>', '<nav>'], fr: ['<link>', '<a>', '<href>', '<nav>'], ar: ['<link>', '<a>', '<href>', '<nav>'] },
                1, text('<a>', '<a>', '<a>'),
                text('The <a> element creates a link; its href attribute specifies the destination.', 'L’élément <a> crée un lien ; son attribut href indique la destination.', 'ينشئ العنصر <a> رابطًا، ويحدد atribut href وجهته.')
            ),
            multipleChoice('html-alt', 'beginner',
                text('Which attribute provides alternative text for an image?', 'Quel attribut fournit un texte alternatif à une image ?', 'ما الخاصية التي توفر نصًا بديلًا للصورة؟'),
                { en: ['title', 'src', 'alt', 'name'], fr: ['title', 'src', 'alt', 'name'], ar: ['title', 'src', 'alt', 'name'] },
                2, text('alt', 'alt', 'alt'),
                text('The alt attribute provides a text alternative for an image, especially useful for screen readers.', 'L’attribut alt fournit un texte alternatif à une image, notamment pour les lecteurs d’écran.', 'توفر الخاصية alt نصًا بديلًا للصورة، وهو مفيد خصوصًا لقارئات الشاشة.')
            ),
            multipleChoice('html-paragraph', 'beginner',
                text('Which tag represents a paragraph?', 'Quelle balise représente un paragraphe ?', 'ما الوسم الذي يمثل فقرة؟'),
                { en: ['<h1>', '<p>', '<text>', '<paragraph>'], fr: ['<h1>', '<p>', '<text>', '<paragraph>'], ar: ['<h1>', '<p>', '<text>', '<paragraph>'] },
                1, text('<p>', '<p>', '<p>'),
                text('The <p> element represents a paragraph of text.', 'L’élément <p> représente un paragraphe de texte.', 'يمثل العنصر <p> فقرة نصية.')
            ),
            fillBlank('html-alt-fill', 'beginner',
                text('The ______ attribute provides alternative text for an image.', 'L’attribut ______ fournit un texte alternatif à une image.', 'توفر الخاصية ______ نصًا بديلًا للصورة.'),
                { en: ['alt'], fr: ['alt'], ar: ['alt'] }, text('alt', 'alt', 'alt'),
                text('The alt attribute provides a text alternative for an image.', 'L’attribut alt fournit un texte alternatif à une image.', 'توفر الخاصية alt نصًا بديلًا للصورة.')
            ),
            multipleChoice('html-semantic', 'intermediate',
                text('Which element is best for a self-contained article?', 'Quel élément convient le mieux à un article autonome ?', 'ما العنصر الأنسب لمقال مستقل بذاته؟'),
                { en: ['<article>', '<span>', '<b>', '<br>'], fr: ['<article>', '<span>', '<b>', '<br>'], ar: ['<article>', '<span>', '<b>', '<br>'] },
                0, text('<article>', '<article>', '<article>'),
                text('The article element represents a self-contained composition that can stand on its own.', 'L’élément article représente un contenu autonome qui peut être distribué séparément.', 'يمثل العنصر article محتوى مستقلًا يمكن عرضه أو توزيعه بمفرده.')
            ),
            multipleChoice('html-form-label', 'advanced',
                text('Which attribute connects a label to an input by ID?', 'Quel attribut relie un libellé à un champ par son identifiant ?', 'ما الخاصية التي تربط التسمية بحقل الإدخال بواسطة المعرّف؟'),
                { en: ['for', 'src', 'action', 'target'], fr: ['for', 'src', 'action', 'target'], ar: ['for', 'src', 'action', 'target'] },
                0, text('for', 'for', 'for'),
                text('A label’s for value must match the input’s id to associate them.', 'La valeur for du libellé doit correspondre à l’id du champ.', 'يجب أن تطابق قيمة for في التسمية قيمة id في حقل الإدخال لربطهما.')
            )
        ]
    },
    {
        slug: 'css',
        title: text('CSS', 'CSS', 'CSS'),
        description: text(
            'Practice styles, selectors, responsive layouts, and visual design.',
            'Pratiquez les styles, les sélecteurs, les mises en page adaptatives et le design.',
            'تدرّب على التنسيقات والمحددات والتصميم المتجاوب'
        ),
        questions: [
            multipleChoice('css-acronym', 'beginner',
                text('What does CSS stand for?', 'Que signifie CSS ?', 'ماذا تعني CSS؟'),
                {
                    en: ['Creative Style Sheets', 'Cascading Style Sheets', 'Computer Style System', 'Colorful Style Syntax'],
                    fr: ['Creative Style Sheets', 'Cascading Style Sheets', 'Computer Style System', 'Colorful Style Syntax'],
                    ar: ['أوراق الأنماط الإبداعية', 'أوراق الأنماط المتتالية', 'نظام أنماط الحاسوب', 'صياغة الأنماط الملونة']
                },
                1, text('Cascading Style Sheets', 'Cascading Style Sheets', 'أوراق الأنماط المتتالية'),
                text('CSS describes how HTML content should look.', 'CSS décrit l’apparence du contenu HTML.', 'تصف CSS الشكل الذي ينبغي أن يظهر به محتوى HTML.')
            ),
            multipleChoice('css-text-color', 'beginner',
                text('Which property changes the text color?', 'Quelle propriété change la couleur du texte ?', 'ما الخاصية التي تغيّر لون النص؟'),
                { en: ['font-style', 'text-color', 'color', 'background-color'], fr: ['font-style', 'text-color', 'color', 'background-color'], ar: ['font-style', 'text-color', 'color', 'background-color'] },
                2, text('color', 'color', 'color'),
                text('The color property sets the foreground text color.', 'La propriété color définit la couleur du texte.', 'تحدد الخاصية color لون النص.')
            ),
            multipleChoice('css-grid', 'beginner',
                text('Which declaration enables CSS Grid?', 'Quelle déclaration active CSS Grid ?', 'أي تصريح يفعّل CSS Grid؟'),
                { en: ['display: flex;', 'position: grid;', 'display: grid;', 'grid: on;'], fr: ['display: flex;', 'position: grid;', 'display: grid;', 'grid: on;'], ar: ['display: flex;', 'position: grid;', 'display: grid;', 'grid: on;'] },
                2, text('display: grid;', 'display: grid;', 'display: grid;'),
                text('Setting display to grid makes an element a grid container.', 'La valeur grid de display transforme l’élément en conteneur de grille.', 'تجعل قيمة grid لخاصية display العنصر حاوية شبكة.')
            ),
            multipleChoice('css-id-selector', 'beginner',
                text("Which selector targets an element with the ID 'menu'?", "Quel sélecteur cible l’élément dont l’identifiant est « menu » ?", 'ما المحدد الذي يستهدف عنصرًا معرّفه menu؟'),
                { en: ['.menu', '#menu', 'menu', '*menu'], fr: ['.menu', '#menu', 'menu', '*menu'], ar: ['.menu', '#menu', 'menu', '*menu'] },
                1, text('#menu', '#menu', '#menu'),
                text('An ID selector starts with #; a dot selects a class.', 'Un sélecteur d’identifiant commence par # ; un point sélectionne une classe.', 'يبدأ محدد المعرّف بالرمز #، أما النقطة فتحدد فئة.')
            ),
            multipleChoice('css-padding', 'beginner',
                text('Which property adds space inside an element?', 'Quelle propriété ajoute de l’espace à l’intérieur d’un élément ?', 'ما الخاصية التي تضيف مساحة داخل العنصر؟'),
                { en: ['margin', 'spacing', 'padding', 'gap'], fr: ['margin', 'spacing', 'padding', 'gap'], ar: ['margin', 'spacing', 'padding', 'gap'] },
                2, text('padding', 'padding', 'padding'),
                text('Padding is the space between content and border; margin is outside the border.', 'Le padding est l’espace entre le contenu et la bordure ; la marge se trouve à l’extérieur.', 'المسافة الداخلية padding تقع بين المحتوى والحد، أما margin فتقع خارجه.')
            ),
            fillBlank('css-padding-fill', 'beginner',
                text('The ______ property adds space between content and an element’s border.', 'La propriété ______ ajoute de l’espace entre le contenu et la bordure.', 'تضيف الخاصية ______ مساحة بين المحتوى وحدود العنصر.'),
                { en: ['padding'], fr: ['padding'], ar: ['padding'] }, text('padding', 'padding', 'padding'),
                text('Padding creates inner space between an element’s content and border.', 'Le padding crée un espace intérieur entre le contenu et la bordure.', 'تنشئ padding مساحة داخلية بين محتوى العنصر وحدوده.')
            ),
            multipleChoice('css-media-query', 'intermediate',
                text('Which at-rule applies styles based on viewport conditions?', 'Quelle règle applique des styles selon les conditions de la fenêtre d’affichage ?', 'أي قاعدة تطبق التنسيقات وفق شروط مساحة العرض؟'),
                { en: ['@supports', '@media', '@keyframes', '@import'], fr: ['@supports', '@media', '@keyframes', '@import'], ar: ['@supports', '@media', '@keyframes', '@import'] },
                1, text('@media', '@media', '@media'),
                text('@media lets styles respond to viewport size and user device settings.', '@media permet d’adapter les styles à la taille de l’écran et aux préférences.', 'تسمح @media بتكييف التنسيقات مع حجم العرض وإعدادات الجهاز.')
            ),
            multipleChoice('css-focus-visible', 'advanced',
                text('Which pseudo-class targets keyboard-visible focus?', 'Quelle pseudo-classe cible le focus visible au clavier ?', 'ما الفئة الوهمية التي تستهدف التركيز الظاهر بلوحة المفاتيح؟'),
                { en: [':hover', ':focus-visible', ':visited', ':active'], fr: [':hover', ':focus-visible', ':visited', ':active'], ar: [':hover', ':focus-visible', ':visited', ':active'] },
                1, text(':focus-visible', ':focus-visible', ':focus-visible'),
                text(':focus-visible helps show focus indicators when a user navigates with a keyboard.', ':focus-visible aide à afficher un indicateur lorsque l’utilisateur navigue au clavier.', 'تساعد focus-visible على إظهار مؤشر التركيز عند التنقل بلوحة المفاتيح.')
            )
        ]
    },
    {
        slug: 'javascript',
        title: text('JavaScript', 'JavaScript', 'JavaScript'),
        description: text(
            'Build confidence with JavaScript language and browser fundamentals.',
            'Renforcez vos bases en JavaScript et dans le navigateur.',
            'عزّز مهاراتك في JavaScript وأساسيات المتصفح'
        ),
        questions: [
            multipleChoice('js-let', 'beginner',
                text('Which keyword declares a reassignable variable?', 'Quel mot-clé déclare une variable réassignable ?', 'ما الكلمة المفتاحية التي تعرّف متغيرًا يمكن إعادة تعيينه؟'),
                { en: ['const', 'let', 'define', 'static'], fr: ['const', 'let', 'define', 'static'], ar: ['const', 'let', 'define', 'static'] },
                1, text('let', 'let', 'let'),
                text('let declares a block-scoped variable whose value can be reassigned.', 'let déclare une variable de portée bloc dont la valeur peut être réassignée.', 'تعرّف let متغيرًا ضمن نطاق كتلي يمكن إعادة تعيين قيمته.')
            ),
            multipleChoice('js-get-element', 'beginner',
                text('Which method selects an element by its ID?', 'Quelle méthode sélectionne un élément par son identifiant ?', 'ما الطريقة التي تختار عنصرًا بواسطة معرّفه؟'),
                {
                    en: ["document.getElementById('id')", "document.getId('id')", "document.find('#id')", "document.selectId('id')"],
                    fr: ["document.getElementById('id')", "document.getId('id')", "document.find('#id')", "document.selectId('id')"],
                    ar: ["document.getElementById('id')", "document.getId('id')", "document.find('#id')", "document.selectId('id')"]
                },
                0, text("document.getElementById('id')", "document.getElementById('id')", "document.getElementById('id')"),
                text('getElementById returns the element with the matching id.', 'getElementById renvoie l’élément dont l’id correspond.', 'تعيد getElementById العنصر الذي يطابق معرّفه القيمة المحددة.')
            ),
            multipleChoice('js-line-comment', 'beginner',
                text('Which symbol begins a single-line JavaScript comment?', 'Quel symbole commence un commentaire JavaScript sur une ligne ?', 'ما الرمز الذي يبدأ تعليق JavaScript من سطر واحد؟'),
                { en: ['<!-- -->', '##', '//', '**'], fr: ['<!-- -->', '##', '//', '**'], ar: ['<!-- -->', '##', '//', '**'] },
                2, text('//', '//', '//'),
                text('Two forward slashes begin a single-line JavaScript comment.', 'Deux barres obliques commencent un commentaire JavaScript sur une ligne.', 'تبدأ علامتا الشرطة المائلة تعليق JavaScript من سطر واحد.')
            ),
            multipleChoice('js-strict-equality', 'beginner',
                text('Which operator checks for strict equality?', 'Quel opérateur teste l’égalité stricte ?', 'ما العامل الذي يتحقق من المساواة الصارمة؟'),
                { en: ['=', '==', '===', '!='], fr: ['=', '==', '===', '!='], ar: ['=', '==', '===', '!='] },
                2, text('===', '===', '==='),
                text('=== compares value and type without coercion.', '=== compare la valeur et le type sans conversion implicite.', 'يقارن === القيمة والنوع دون تحويل ضمني.')
            ),
            multipleChoice('js-boolean', 'beginner',
                text("Which data type does the value 'true' represent?", 'Quel type de données représente la valeur true ?', 'ما نوع البيانات الذي تمثله القيمة true؟'),
                { en: ['String', 'Boolean', 'Number', 'Array'], fr: ['String', 'Boolean', 'Number', 'Array'], ar: ['String', 'Boolean', 'Number', 'Array'] },
                1, text('Boolean', 'Boolean', 'Boolean'),
                text('true is a Boolean value; Booleans can be true or false.', 'true est une valeur booléenne ; un booléen vaut true ou false.', 'القيمة true من النوع المنطقي، ويمكن أن تكون قيمة المنطق true أو false.')
            ),
            fillBlank('js-let-fill', 'beginner',
                text('Use the ______ keyword to declare a reassignable variable.', 'Utilisez le mot-clé ______ pour déclarer une variable réassignable.', 'استخدم الكلمة المفتاحية ______ لتعريف متغير قابل لإعادة التعيين.'),
                { en: ['let'], fr: ['let'], ar: ['let'] }, text('let', 'let', 'let'),
                text('let declares a block-scoped variable whose value can be reassigned.', 'let déclare une variable de portée bloc dont la valeur peut être réassignée.', 'تعرّف let متغيرًا ضمن نطاق كتلي يمكن إعادة تعيين قيمته.')
            ),
            multipleChoice('js-array-map', 'intermediate',
                text('Which array method transforms every item into a new array?', 'Quelle méthode transforme chaque élément en un nouveau tableau ?', 'ما طريقة المصفوفة التي تحول كل عنصر إلى مصفوفة جديدة؟'),
                { en: ['forEach()', 'map()', 'find()', 'some()'], fr: ['forEach()', 'map()', 'find()', 'some()'], ar: ['forEach()', 'map()', 'find()', 'some()'] },
                1, text('map()', 'map()', 'map()'),
                text('map returns a new array containing the callback result for each item.', 'map renvoie un nouveau tableau contenant le résultat du rappel pour chaque élément.', 'تعيد map مصفوفة جديدة تحتوي على نتيجة الدالة لكل عنصر.')
            ),
            multipleChoice('js-async-await', 'advanced',
                text('What does an async function return?', 'Que renvoie une fonction async ?', 'ماذا تعيد الدالة async؟'),
                { en: ['A Promise', 'A CSS rule', 'A DOM node', 'A string only'], fr: ['A Promise', 'A CSS rule', 'A DOM node', 'A string only'], ar: ['وعد (Promise)', 'قاعدة CSS', 'عقدة DOM', 'سلسلة نصية فقط'] },
                0, text('A Promise', 'A Promise', 'وعد (Promise)'),
                text('An async function always returns a Promise, even when it returns a plain value.', 'Une fonction async renvoie toujours une Promise, même si elle retourne une valeur simple.', 'تعيد الدالة async دائمًا Promise حتى عندما تعيد قيمة عادية.')
            )
        ]
    },
    {
        slug: 'accessibility',
        title: text('Accessibility', 'Accessibilité', 'إمكانية الوصول'),
        description: text(
            'Learn practical accessibility patterns for inclusive web experiences.',
            'Découvrez des pratiques d’accessibilité pour un web plus inclusif.',
            'تعلّم ممارسات عملية لبناء تجارب ويب شاملة'
        ),
        questions: [
            multipleChoice('a11y-alt-text', 'beginner',
                text('What should useful alternative text describe?', 'Que doit décrire un texte alternatif utile ?', 'ماذا ينبغي أن يصف النص البديل المفيد؟'),
                {
                    en: ['The image purpose or content', 'The file size', 'The CSS class', 'The upload date'],
                    fr: ['Le rôle ou le contenu de l’image', 'La taille du fichier', 'La classe CSS', 'La date d’envoi'],
                    ar: ['غرض الصورة أو محتواها', 'حجم الملف', 'فئة CSS', 'تاريخ الرفع']
                },
                0, text('The image purpose or content', 'Le rôle ou le contenu de l’image', 'غرض الصورة أو محتواها'),
                text('Alternative text communicates the image information or function to people who cannot see it.', 'Le texte alternatif communique l’information ou la fonction de l’image aux personnes qui ne la voient pas.', 'ينقل النص البديل معلومات الصورة أو وظيفتها لمن لا يستطيعون رؤيتها.')
            ),
            multipleChoice('a11y-keyboard', 'intermediate',
                text('Which control is naturally keyboard-operable?', 'Quel contrôle est naturellement utilisable au clavier ?', 'أي عنصر يمكن استخدامه بلوحة المفاتيح بطبيعته؟'),
                { en: ['<button>', '<div onclick>', '<span>', '<b>'], fr: ['<button>', '<div onclick>', '<span>', '<b>'], ar: ['<button>', '<div onclick>', '<span>', '<b>'] },
                0, text('<button>', '<button>', '<button>'),
                text('A native button supports keyboard activation and exposes its role to assistive technology.', 'Un bouton natif prend en charge l’activation au clavier et expose son rôle aux technologies d’assistance.', 'يدعم الزر الأصلي التفعيل بلوحة المفاتيح ويعلن عن دوره للتقنيات المساعدة.')
            ),
            fillBlank('a11y-label', 'advanced',
                text('A form control should have a programmatically associated ______.', 'Un champ de formulaire doit être associé à un ______ identifiable par programme.', 'ينبغي ربط عنصر النموذج بـ______ يمكن للتقنيات المساعدة التعرف عليه.'),
                { en: ['label'], fr: ['label', 'libellé'], ar: ['label', 'تسمية', 'تسمية نصية'] },
                text('label', 'label', 'تسمية'),
                text('An associated label gives the control an accessible name and makes it easier to use.', 'Un libellé associé donne un nom accessible au champ et facilite son utilisation.', 'تمنح التسمية المرتبطة عنصر التحكم اسمًا ميسرًا وتجعل استخدامه أسهل.')
            )
        ]
    }
];

const selectedQuestions = {
    html: new Set(['html-acronym', 'html-main', 'html-link', 'html-alt', 'html-semantic']),
    css: new Set(['css-acronym', 'css-text-color', 'css-grid', 'css-media-query', 'css-focus-visible']),
    javascript: new Set(['js-let', 'js-get-element', 'js-line-comment', 'js-array-map', 'js-async-await'])
};

const quizzes = sourceQuizzes
    .filter(quiz => selectedQuestions[quiz.slug])
    .map(quiz => ({
        ...quiz,
        questions: quiz.questions.filter(question => selectedQuestions[quiz.slug].has(question.slug))
    }));

quizzes.push({
    slug: 'laravel',
    title: text('Laravel', 'Laravel', 'Laravel'),
    description: text(
        'Learn the fundamentals of building web apps with Laravel.',
        'Découvrez les bases du développement d’applications web avec Laravel.',
        'تعلّم أساسيات إنشاء تطبيقات الويب باستخدام Laravel.'
    ),
    questions: [
        multipleChoice('laravel-framework', 'beginner',
            text('What is Laravel?', 'Qu’est-ce que Laravel ?', 'ما Laravel؟'),
            {
                en: ['A PHP web application framework', 'A relational database', 'A JavaScript runtime', 'A CSS preprocessor'],
                fr: ['Un framework PHP pour applications web', 'Une base de données relationnelle', 'Un environnement JavaScript', 'Un préprocesseur CSS'],
                ar: ['إطار عمل PHP لتطبيقات الويب', 'قاعدة بيانات علائقية', 'بيئة تشغيل JavaScript', 'معالج CSS مسبق']
            },
            0,
            text('A PHP web application framework', 'Un framework PHP pour applications web', 'إطار عمل PHP لتطبيقات الويب'),
            text('Laravel provides tools and conventions for building web applications with PHP.', 'Laravel fournit des outils et des conventions pour créer des applications web en PHP.', 'يوفر Laravel أدوات واتفاقيات لإنشاء تطبيقات ويب باستخدام PHP.')
        ),
        multipleChoice('laravel-artisan-serve', 'beginner',
            text('Which Artisan command starts Laravel’s local development server?', 'Quelle commande Artisan démarre le serveur de développement local de Laravel ?', 'أي أمر Artisan يشغّل خادم التطوير المحلي في Laravel؟'),
            {
                en: ['php artisan serve', 'php artisan start', 'composer serve', 'artisan run'],
                fr: ['php artisan serve', 'php artisan start', 'composer serve', 'artisan run'],
                ar: ['php artisan serve', 'php artisan start', 'composer serve', 'artisan run']
            },
            0, text('php artisan serve', 'php artisan serve', 'php artisan serve'),
            text('The serve Artisan command starts a local server for development.', 'La commande Artisan serve démarre un serveur local pour le développement.', 'يشغّل أمر Artisan serve خادمًا محليًا لأغراض التطوير.')
        ),
        multipleChoice('laravel-web-routes', 'beginner',
            text('Which file contains Laravel’s default browser-facing web routes?', 'Quel fichier contient les routes web par défaut de Laravel ?', 'أي ملف يحتوي على مسارات الويب الافتراضية في Laravel؟'),
            {
                en: ['routes/web.php', 'routes/api.php', 'config/app.php', 'app/Models/User.php'],
                fr: ['routes/web.php', 'routes/api.php', 'config/app.php', 'app/Models/User.php'],
                ar: ['routes/web.php', 'routes/api.php', 'config/app.php', 'app/Models/User.php']
            },
            0, text('routes/web.php', 'routes/web.php', 'routes/web.php'),
            text('The routes/web.php file defines routes that use Laravel’s web middleware.', 'Le fichier routes/web.php définit les routes qui utilisent le middleware web de Laravel.', 'يعرّف الملف routes/web.php المسارات التي تستخدم وسيط الويب في Laravel.')
        ),
        multipleChoice('laravel-migration-command', 'intermediate',
            text('Which command creates a migration named for a posts table?', 'Quelle commande crée une migration nommée pour une table posts ?', 'أي أمر ينشئ ترحيلًا لجدول posts؟'),
            {
                en: ['php artisan make:migration create_posts_table', 'php artisan migrate create_posts_table', 'composer make:migration create_posts_table', 'php artisan create:table posts'],
                fr: ['php artisan make:migration create_posts_table', 'php artisan migrate create_posts_table', 'composer make:migration create_posts_table', 'php artisan create:table posts'],
                ar: ['php artisan make:migration create_posts_table', 'php artisan migrate create_posts_table', 'composer make:migration create_posts_table', 'php artisan create:table posts']
            },
            0,
            text('php artisan make:migration create_posts_table', 'php artisan make:migration create_posts_table', 'php artisan make:migration create_posts_table'),
            text('The make:migration command generates a migration file that you can edit before running migrations.', 'La commande make:migration génère un fichier de migration que vous pouvez modifier avant de l’exécuter.', 'ينشئ الأمر make:migration ملف ترحيل يمكنك تعديله قبل تشغيل عمليات الترحيل.')
        ),
        multipleChoice('laravel-eager-loading', 'advanced',
            text('Which Eloquent method eager-loads a relationship named posts?', 'Quelle méthode Eloquent charge à l’avance une relation nommée posts ?', 'أي طريقة في Eloquent تحمّل مسبقًا علاقة باسم posts؟'),
            {
                en: ["with('posts')", "loadCss('posts')", "joinView('posts')", "use('posts')"],
                fr: ["with('posts')", "loadCss('posts')", "joinView('posts')", "use('posts')"],
                ar: ["with('posts')", "loadCss('posts')", "joinView('posts')", "use('posts')"]
            },
            0, text("with('posts')", "with('posts')", "with('posts')"),
            text("Eloquent’s with method eager-loads relationships and can prevent repeated queries when accessing related models.", 'La méthode with d’Eloquent charge les relations à l’avance et peut éviter des requêtes répétées.', 'تحمّل طريقة with في Eloquent العلاقات مسبقًا، وقد تمنع تكرار الاستعلامات عند الوصول إلى النماذج المرتبطة.')
        )
    ]
});

module.exports = { quizzes };
