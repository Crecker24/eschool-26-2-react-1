export default function Card({ title, description, bgColor = 'deafult', children }) {
    return (
        <article className={`card card--${bgColor}`}>
            <h3 className="card__title">{title}</h3>
            {description && <p className="card__description">{description}</p>}
            {children && <div className="card__extra">{children}</div>}
        </article>
    )
}