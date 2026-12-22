
-- 2. Таблица настроек пользователя
CREATE TABLE user_settings (
                               user_id BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
                               preferred_language VARCHAR(20) NOT NULL DEFAULT 'JAVA',
                               editor_theme VARCHAR(20) NOT NULL DEFAULT 'DARK',
                               ai_strictness VARCHAR(20) NOT NULL DEFAULT 'MEDIUM',
                               email_notifications BOOLEAN NOT NULL DEFAULT TRUE
);

-- 3. База теоретических вопросов (модуль course)
CREATE TABLE interview_questions (
                                     id BIGSERIAL PRIMARY KEY,
                                     category VARCHAR(100) NOT NULL,
                                     difficulty VARCHAR(20) NOT NULL,
                                     question_text TEXT NOT NULL,
                                     correct_answer TEXT NOT NULL,
                                     explanation TEXT NOT NULL,
                                     created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_questions_category ON interview_questions(category);
CREATE INDEX idx_questions_difficulty ON interview_questions(difficulty);

-- 4. База практических задач по программированию (модуль course)
CREATE TABLE coding_tasks (
                              id BIGSERIAL PRIMARY KEY,
                              title VARCHAR(150) NOT NULL,
                              slug VARCHAR(150) NOT NULL UNIQUE,
                              category VARCHAR(100) NOT NULL,
                              difficulty VARCHAR(20) NOT NULL,
                              description TEXT NOT NULL,
                              starter_code TEXT,
                              reference_solution TEXT,
                              explanation TEXT NOT NULL,
                              created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- 5. Тест-кейсы для проверки задач
CREATE TABLE test_cases (
                            id BIGSERIAL PRIMARY KEY,
                            task_id BIGINT NOT NULL REFERENCES coding_tasks(id) ON DELETE CASCADE,
                            input_data TEXT NOT NULL,
                            expected_output TEXT NOT NULL,
                            hidden BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE INDEX idx_test_cases_task_id ON test_cases(task_id);
