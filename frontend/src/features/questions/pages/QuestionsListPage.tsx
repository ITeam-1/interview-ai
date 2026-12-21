import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { Badge, Card, CardHeader, Input, Select } from '../../../ui';
import { DEMO_QUESTIONS } from '../../demo/demoData';
import '../../workspace.css';

export function QuestionsListPage() {
  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState('Все темы');
  const [level, setLevel] = useState('Любая сложность');
  const [expanded, setExpanded] = useState<string | null>(null);
  const topics = ['Python', 'Java', 'SQL', 'System Design', 'Frontend', 'Linux', 'Алгоритмы'];
  const filtered = useMemo(() => DEMO_QUESTIONS.filter((item) => {
    const matchesSearch = `${item.title} ${item.description}`.toLowerCase().includes(search.toLowerCase());
    const matchesTopic = topic === 'Все темы' || item.topic === topic;
    const matchesLevel = level === 'Любая сложность' || item.level === level;
    return matchesSearch && matchesTopic && matchesLevel;
  }), [search, topic, level]);

  return (
    <section className="page-section">
      <div className="page-heading"><div><h1>База вопросов</h1><p>Системная практика по ключевым темам технических собеседований</p></div><Link className="workspace-text-link" to="/questions/learning">Режим обучения →</Link></div>
      <div className="questions-layout">
        <Card className="questions-filters">
          <CardHeader title="Фильтры" />
          <Input label="Поиск" placeholder="Поиск вопроса..." value={search} onChange={(event) => setSearch(event.target.value)} />
          <Select label="Тема" value={topic} onChange={(event) => setTopic(event.target.value)} options={[{ label: 'Все темы', value: 'Все темы' }, ...topics.map((item) => ({ label: item, value: item }))]} />
          <Select label="Сложность" value={level} onChange={(event) => setLevel(event.target.value)} options={[
            { label: 'Любая сложность', value: 'Любая сложность' }, { label: 'Лёгкий', value: 'Лёгкий' },
            { label: 'Средний', value: 'Средний' }, { label: 'Сложный', value: 'Сложный' },
          ]} />
          <button type="button" className="workspace-reset" onClick={() => { setSearch(''); setTopic('Все темы'); setLevel('Любая сложность'); }}>Сбросить фильтры</button>
        </Card>
        <div className="questions-results">
          <div className="workspace-results-heading"><strong>{filtered.length} вопросов</strong><span>Демо-база для проверки интерфейса</span></div>
          {filtered.map((item) => (
            <Card key={item.id} className="question-list-card">
              <button type="button" className="question-list-toggle" onClick={() => setExpanded(expanded === item.id ? null : item.id)} aria-expanded={expanded === item.id}>
                <span><strong>{item.title}</strong><small>{item.topic} · {item.level}</small></span>
                <span className="question-list-arrow">{expanded === item.id ? '⌃' : '⌄'}</span>
              </button>
              {expanded === item.id && <div className="question-list-expanded"><p>{item.description}</p><div className="question-list-actions"><Badge>{item.topic}</Badge><Link to={`/questions/${item.id}`}>Открыть вопрос →</Link></div></div>}
            </Card>
          ))}
          {filtered.length === 0 && <Card className="workspace-empty"><h2>Ничего не найдено</h2><p>Измени поисковый запрос или сбрось фильтры.</p></Card>}
          <div className="workspace-banner"><div><h2>Каждый вопрос приближает тебя к цели</h2><p>Практикуйся, анализируй и улучшай свой результат.</p></div><Link to="/interviews">Начать практику</Link></div>
        </div>
      </div>
    </section>
  );
}
