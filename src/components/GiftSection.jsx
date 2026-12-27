export default function GiftSection({ isGift, giftNote, onChange }) {
    return (
        <fieldset className="order-fieldset">
            <legend>Подарок</legend>

            <label className="option-label">
                <input
                    type="checkbox"
                    checked={isGift}
                    onChange={(e) => onChange({ isGift: e.target.checked })}
                />
                Это подарок
            </label>

            {isGift && (
                <label className="field">
                    <span>Подпись на открытке:</span>
                    <textarea
                        className="input"
                        rows={3}
                        placeholder="Напишите пожелание..."
                        value={giftNote}
                        onChange={(e) => onChange({ giftNote: e.target.value })}
                    />
                </label>
            )}
        </fieldset>
    );
}