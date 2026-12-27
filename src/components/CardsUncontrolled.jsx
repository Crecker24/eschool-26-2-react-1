import { useRef, useState } from 'react';
import CardList from './CardList';

export default function CardsUncontrolled({ cards }) {
    const [query, setQuery] = useState('');
    const inputRef = useRef(null);

    const normalizedQuery = query.trim().toLowerCase();
    const filteredCards = normalizedQuery
        ? cards.filter((card) => {
            const titleMatch = card.title.toLowerCase().includes(normalizedQuery);
            const descMatch = card.description.toLowerCase().includes(normalizedQuery);
            return titleMatch || descMatch;
        })
        : cards;

    const handleClear = () => {
        setQuery('');
        if (inputRef.current) {
            inputRef.current.value = '';
            inputRef.current.focus();
        }
    };

    return (
        <section className="section">
            <h2>Задача 3б. Карточки с фильтром (неконтролируемый инпут)</h2>

            <div className="filter-bar">
                <input
                    ref={inputRef}
                    type="text"
                    className="input"
                    placeholder="Поиск по заголовку или описанию..."
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button type="button" className="btn" onClick={handleClear}>
                    Очистить
                </button>
            </div>

            <CardList cards={filteredCards} />
        </section>
    );
}