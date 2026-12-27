export default function OrderSummary({ booksCount, total }) {
    return (
        <div className="order-summary">
            <span>Выбрано книг: <strong>{booksCount}</strong></span>
            <span>Итого: <strong>{total} ₽</strong></span>
        </div>
    );
}