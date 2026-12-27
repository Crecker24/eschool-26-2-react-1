import Card from './Card';

export default function CardList({ cards }) {
    if (cards.length === 0) {
        return <p className="empty-state">Ничего не найдено</p>;
    }

    return (
        <div className="cards-row">
            {cards.map((card) => (
                <Card
                    key={card.id}
                    title={card.title}
                    description={card.description}
                    bgColor={card.bgColor}
                />
            ))}
        </div>
    );
}