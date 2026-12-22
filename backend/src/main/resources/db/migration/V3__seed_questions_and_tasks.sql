-- Добавляем теоретические вопросы с ответами и обоснованиями
INSERT INTO interview_questions (category, difficulty, question_text, correct_answer, explanation) VALUES
                                                                                                       (
                                                                                                           'Java Core',
                                                                                                           'JUNIOR',
                                                                                                           'В чём разница между == и методом equals()?',
                                                                                                           'Оператор == сравнивает ссылки на объекты в памяти (для примитивов — значения), а метод equals() сравнивает логическое содержимое объектов.',
                                                                                                           'В базовом классе Object метод equals() реализован через ==. Поэтому в пользовательских классах его необходимо переопределять вместе с методом hashCode(), иначе объекты будут некорректно работать в хеш-коллекциях (HashMap, HashSet).'
                                                                                                       ),
                                                                                                       (
                                                                                                           'Java Core',
                                                                                                           'MIDDLE',
                                                                                                           'Как устроена HashMap внутри в Java 8+?',
                                                                                                           'Это массив бакетов (Node<K,V>[]), где индекс вычисляется по хешу ключа. Коллизии решаются методом цепочек (связный список), который при достижении 8 элементов (и размере массива >= 64) превращается в красно-чёрное дерево.',
                                                                                                           'Переход к красно-чёрному дереву защищает HashMap от деградации производительности поиска с O(1) до O(N) при массовых коллизиях, гарантируя время поиска O(log N) в худшем случае.'
                                                                                                       ),
                                                                                                       (
                                                                                                           'Spring',
                                                                                                           'JUNIOR',
                                                                                                           'В чём разница между @Component, @Service и @Repository?',
                                                                                                           'Все три аннотации регистрируют класс как Spring Bean, но @Repository дополнительно включает перехват и оборачивание низкоуровневых исключений БД в Spring DataAccessException.',
                                                                                                           '@Service и @Component технически идентичны и используются для семантического разделения слоёв бизнес-логики и общих компонентов. @Repository обрабатывается механизмом PersistenceExceptionTranslationPostProcessor.'
                                                                                                       );

-- Добавляем задачу: Two Sum
INSERT INTO coding_tasks (title, slug, category, difficulty, description, starter_code, reference_solution, explanation) VALUES
    (
        'Two Sum',
        'two-sum',
        'Arrays',
        'JUNIOR',
        'Дан массив целых чисел nums и целевое число target. Верните индексы двух чисел так, чтобы их сумма равнялась target.',
        'class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        return new int[]{};\n    }\n}',
        'class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[]{};\n    }\n}',
        'Оптимальное решение использует HashMap для хранения просмотренных чисел и их индексов. Это позволяет проверять наличие пары за O(1). Итоговая сложность: O(N) по времени и O(N) по памяти.'
    );

INSERT INTO test_cases (task_id, input_data, expected_output, hidden) VALUES
                                                                          ((SELECT id FROM coding_tasks WHERE slug = 'two-sum'), '[2,7,11,15], 9', '[0,1]', false),
                                                                          ((SELECT id FROM coding_tasks WHERE slug = 'two-sum'), '[3,2,4], 6', '[1,2]', true);
