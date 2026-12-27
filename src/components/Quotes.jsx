import { useEffect, useState } from 'react';
import QuoteCard from './QuoteCard';
import CategorySelect from './CategorySelect';

export default function Quotes() {
    const [quote, setQuote] = useState(null);
    const [category, setCategory] = useState('');
    const [status, setStatus] = useState('loading');
    const [error, setError] = useState('');
    const [requestId, setRequestId] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        const endpoint =
            requestId === 0
                ? '/api/quoteoftheday'
                : category
                    ? `/api/randomquotes?categories=${encodeURIComponent(category)}`
                    : '/api/randomquotes';

        async function loadQuote() {
            try {
                const response = await fetch(endpoint, { signal: controller.signal });

                if (!response.ok) {
                    throw new Error(`Ошибка запроса: ${response.status}`);
                }

                const data = await response.json();

                if (!Array.isArray(data) || data.length === 0) {
                    throw new Error('Цитата не найдена');
                }

                if (!controller.signal.aborted) {
                    setQuote(data[0]);
                    setStatus('ready');
                }
            } catch (err) {
                if (err.name === 'AbortError' || controller.signal.aborted) {
                    return;
                }
                setError(err.message || 'Не удалось загрузить цитату');
                setStatus('error');
            }
        }

        loadQuote();

        return () => {
            controller.abort();
        };
    }, [category, requestId]);

    const handleRandomClick = () => {
        setStatus('loading');
        setError('');
        setCategory('');
        setRequestId((id) => id + 1);
    };

    const handleCategoryChange = (nextCategory) => {
        setStatus('loading');
        setError('');
        setCategory(nextCategory);
        setRequestId((id) => id + 1);
    };

    const handleRetry = () => {
        setStatus('loading');
        setError('');
        setRequestId((id) => id + 1);
    };

    return (
        <section className="section">
            <h2>Задача 5. Цитаты</h2>

            <div className="quotes-controls">
                <CategorySelect value={category} onChange={handleCategoryChange} />
                <button type="button" className="btn btn--primary" onClick={handleRandomClick}>
                    Получить случайную цитату
                </button>
            </div>

            {status === 'loading' && <p className="quotes-status">Загрузка...</p>}

            {status === 'error' && (
                <div className="quotes-error">
                    <p>{error}</p>
                    <button type="button" className="btn" onClick={handleRetry}>
                        Повторить
                    </button>
                </div>
            )}

            {status === 'ready' && quote && <QuoteCard quote={quote} />}
        </section>
    );
}