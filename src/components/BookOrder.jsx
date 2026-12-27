import { useState } from 'react';
import BookCard from './BookCard';
import DeliveryOptions from './DeliveryOptions';
import GiftSection from './GiftSection';
import OrderSummary from './OrderSummary';

const INITIAL_BOOKS = [
    { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
    { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
    { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
];

const PICKUP_POINTS = [
    'ул. Ленина, 10',
    'пр. Мира, 45',
    'ул. Гагарина, 7',
];

const INITIAL_DELIVERY = {
    method: 'pickup',
    point: PICKUP_POINTS[0],
    address: '',
    giftWrap: false,
};

export default function BookOrder() {
    const [books, setBooks] = useState(INITIAL_BOOKS);
    const [delivery, setDelivery] = useState(INITIAL_DELIVERY);
    const [isGift, setIsGift] = useState(false);
    const [giftNote, setGiftNote] = useState('');
    const [sent, setSent] = useState(false);

    const booksCount = books.reduce((sum, book) => sum + book.qty, 0);

    const booksTotal = books.reduce((sum, book) => {
        const coverExtra = book.type === 'paper' && book.cover === 'hard' ? 200 : 0;
        return sum + book.qty * (book.price + coverExtra);
    }, 0);

    const giftWrapExtra = delivery.method === 'courier' && delivery.giftWrap ? 100 : 0;
    const total = booksTotal + giftWrapExtra;

    const handleBookChange = (bookId, patch) => {
        setBooks((prevBooks) =>
            prevBooks.map((book) =>
                book.id === bookId ? { ...book, ...patch } : book
            )
        );
        setSent(false);
    };

    const handleDeliveryChange = (patch) => {
        setDelivery((prev) => ({ ...prev, ...patch }));
        setSent(false);
    };

    const handleGiftChange = (patch) => {
        if ('isGift' in patch) setIsGift(patch.isGift);
        if ('giftNote' in patch) setGiftNote(patch.giftNote);
        setSent(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (booksCount === 0) return;
        setSent(true);
    };

    const handleReset = () => {
        setBooks(INITIAL_BOOKS);
        setDelivery(INITIAL_DELIVERY);
        setIsGift(false);
        setGiftNote('');
        setSent(false);
    };

    const order = {
        books: books
            .filter((book) => book.qty > 0)
            .map((book) => ({
                id: book.id,
                title: book.title,
                qty: book.qty,
                type: book.type,
                ...(book.type === 'paper' ? { cover: book.cover } : {}),
            })),
        delivery:
            delivery.method === 'courier'
                ? { method: 'courier', address: delivery.address, giftWrap: delivery.giftWrap }
                : { method: 'pickup', point: delivery.point },
        isGift,
        ...(isGift ? { giftNote } : {}),
        booksCount,
        total,
    };

    return (
        <section className="section">
            <h2>Задача 2. Заказ книг</h2>

            <form className="book-order" onSubmit={handleSubmit}>
                <div className="book-list">
                    {books.map((book) => (
                        <BookCard
                            key={book.id}
                            book={book}
                            onChange={(patch) => handleBookChange(book.id, patch)}
                        />
                    ))}
                </div>

                <DeliveryOptions
                    delivery={delivery}
                    pickupPoints={PICKUP_POINTS}
                    onChange={handleDeliveryChange}
                />

                <GiftSection
                    isGift={isGift}
                    giftNote={giftNote}
                    onChange={handleGiftChange}
                />

                <OrderSummary booksCount={booksCount} total={total} />

                <div className="order-actions">
                    <button
                        type="submit"
                        className="btn btn--primary"
                        disabled={booksCount === 0}
                    >
                        Оформить заказ
                    </button>
                    <button type="button" className="btn" onClick={handleReset}>
                        Сбросить
                    </button>
                </div>
            </form>

            {sent && (
                <div className="order-result">
                    <h3>Заказ оформлен:</h3>
                    <pre className="order-json">{JSON.stringify(order, null, 2)}</pre>
                </div>
            )}
        </section>
    );
}