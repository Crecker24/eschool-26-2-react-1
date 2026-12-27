export default function QuoteCard({ quote }) {
    return (
        <figure className="quote-card">
            <blockquote className="quote-card__text">«{quote.quote}»</blockquote>
            <figcaption className="quote-card__author">
                — {quote.author || 'Неизвестный автор'}
            </figcaption>
        </figure>
    );
}