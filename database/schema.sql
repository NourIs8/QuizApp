CREATE DATABASE IF NOT EXISTS accessible_quiz
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE accessible_quiz;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    username VARCHAR(40) NOT NULL,
    email VARCHAR(254) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('student', 'admin') NOT NULL DEFAULT 'student',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY users_username_unique (username),
    UNIQUE KEY users_email_unique (email)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS quizzes (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    slug VARCHAR(80) NOT NULL,
    title_en VARCHAR(160) NOT NULL,
    title_fr VARCHAR(160) NOT NULL,
    title_ar VARCHAR(160) NOT NULL,
    description_en VARCHAR(500) NOT NULL DEFAULT '',
    description_fr VARCHAR(500) NOT NULL DEFAULT '',
    description_ar VARCHAR(500) NOT NULL DEFAULT '',
    is_published BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY quizzes_slug_unique (slug),
    KEY quizzes_published_idx (is_published)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS questions (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    quiz_id BIGINT UNSIGNED NOT NULL,
    slug VARCHAR(120) NOT NULL,
    question_type ENUM('multiple-choice', 'fill-blank') NOT NULL,
    difficulty ENUM('beginner', 'intermediate', 'advanced') NOT NULL DEFAULT 'beginner',
    prompt_en TEXT NOT NULL,
    prompt_fr TEXT NOT NULL,
    prompt_ar TEXT NOT NULL,
    options_en JSON NULL,
    options_fr JSON NULL,
    options_ar JSON NULL,
    answer_index TINYINT UNSIGNED NULL,
    accepted_answers_en JSON NULL,
    accepted_answers_fr JSON NULL,
    accepted_answers_ar JSON NULL,
    correct_answer_en VARCHAR(500) NOT NULL,
    correct_answer_fr VARCHAR(500) NOT NULL,
    correct_answer_ar VARCHAR(500) NOT NULL,
    explanation_en TEXT NOT NULL,
    explanation_fr TEXT NOT NULL,
    explanation_ar TEXT NOT NULL,
    sort_order INT UNSIGNED NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY questions_quiz_slug_unique (quiz_id, slug),
    KEY questions_quiz_difficulty_idx (quiz_id, difficulty, is_active, sort_order),
    CONSTRAINT questions_quiz_fk FOREIGN KEY (quiz_id)
        REFERENCES quizzes (id) ON DELETE CASCADE,
    CONSTRAINT questions_answer_index_chk CHECK (answer_index IS NULL OR answer_index < 4)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS attempts (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL,
    quiz_id BIGINT UNSIGNED NOT NULL,
    difficulty ENUM('all', 'beginner', 'intermediate', 'advanced', 'review') NOT NULL,
    score SMALLINT UNSIGNED NOT NULL,
    question_count SMALLINT UNSIGNED NOT NULL,
    completed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY attempts_user_completed_idx (user_id, completed_at),
    KEY attempts_quiz_user_idx (quiz_id, user_id),
    CONSTRAINT attempts_user_fk FOREIGN KEY (user_id)
        REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT attempts_quiz_fk FOREIGN KEY (quiz_id)
        REFERENCES quizzes (id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS attempt_answers (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    attempt_id BIGINT UNSIGNED NOT NULL,
    question_id BIGINT UNSIGNED NOT NULL,
    submitted_answer TEXT NOT NULL,
    is_correct BOOLEAN NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY attempt_answers_unique (attempt_id, question_id),
    CONSTRAINT attempt_answers_attempt_fk FOREIGN KEY (attempt_id)
        REFERENCES attempts (id) ON DELETE CASCADE,
    CONSTRAINT attempt_answers_question_fk FOREIGN KEY (question_id)
        REFERENCES questions (id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS question_progress (
    user_id BIGINT UNSIGNED NOT NULL,
    question_id BIGINT UNSIGNED NOT NULL,
    repetitions SMALLINT UNSIGNED NOT NULL DEFAULT 0,
    interval_days SMALLINT UNSIGNED NOT NULL DEFAULT 0,
    ease_factor DECIMAL(4,2) NOT NULL DEFAULT 2.50,
    next_review_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    last_result BOOLEAN NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, question_id),
    KEY question_progress_due_idx (user_id, next_review_at),
    CONSTRAINT question_progress_user_fk FOREIGN KEY (user_id)
        REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT question_progress_question_fk FOREIGN KEY (question_id)
        REFERENCES questions (id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS feedback (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NULL,
    rating TINYINT UNSIGNED NOT NULL,
    message VARCHAR(2000) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY feedback_created_idx (created_at),
    CONSTRAINT feedback_user_fk FOREIGN KEY (user_id)
        REFERENCES users (id) ON DELETE SET NULL,
    CONSTRAINT feedback_rating_chk CHECK (rating BETWEEN 1 AND 5)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS app_sessions (
    session_id VARCHAR(128) NOT NULL,
    expires_at BIGINT UNSIGNED NOT NULL,
    session_data MEDIUMTEXT NOT NULL,
    PRIMARY KEY (session_id),
    KEY app_sessions_expiry_idx (expires_at)
) ENGINE=InnoDB;
