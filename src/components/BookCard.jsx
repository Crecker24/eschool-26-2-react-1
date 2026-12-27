export default function BookCard({ book, onChange }) {
    const unitPrice =
        book.price + (book.type === 'paper' && book.cover === 'hard' ? 200 : 0);

    const handleDecrease = () => {
        onChange({ qty: Math.max(0, book.qty - 1) });
    };

    const handleIncrease = () => {
        onChange({ qty: book.qty + 1 });
    };

    const handleTypeChange = (nextType) => {
        if (nextType === 'paper') {
            onChange({ type: 'paper', cover: book.cover || 'soft' });
        } else {
            onChange({ type: 'ebook' });
        }
    };

    return (
        <div className="book-card">
            <div className="book-card__header">
                <div>
                    <h3 className="book-card__title">{book.title}</h3>
                    <p className="book-card__author">{book.author}</p>
                </div>
                <span className="book-card__price">{unitPrice} ₽</span>
            </div>

            <div className="book-card__controls">
                <div className="qty-control">
                    <button
                        type="button"
                        className="btn"
                        onClick={handleDecrease}
                        disabled={book.qty === 0}
                    >
                        −
                    </button>
                    <span className="qty-control__value">{book.qty}</span>
                    <button type="button" className="btn" onClick={handleIncrease}>
                        +
                    </button>
                </div>

                <div className="radio-group">
                    <label className="option-label">
                        <input
                            type="radio"
                            name={`book-type-${book.id}`}
                            checked={book.type === 'paper'}
                            onChange={() => handleTypeChange('paper')}
                        />
                        Бумажная
                    </label>
                    <label className="option-label">
                        <input
                            type="radio"
                            name={`book-type-${book.id}`}
                            checked={book.type === 'ebook'}
                            onChange={() => handleTypeChange('ebook')}
                        />
                        Электронная
                    </label>
                </div>

                {book.type === 'paper' && (
                    <div className="radio-group">
                        <label className="option-label">
                            <input
                                type="radio"
                                name={`book-cover-${book.id}`}
                                checked={book.cover === 'soft'}
                                onChange={() => onChange({ cover: 'soft' })}
                            />
                            Мягкая обложка (+0 ₽)
                        </label>
                        <label className="option-label">
                            <input
                                type="radio"
                                name={`book-cover-${book.id}`}
                                checked={book.cover === 'hard'}
                                onChange={() => onChange({ cover: 'hard' })}
                            />
                            Твёрдая обложка (+200 ₽)
                        </label>
                    </div>
                )}
            </div>
        </div>
    );
}