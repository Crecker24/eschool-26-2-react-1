export default function DeliveryOptions({ delivery, pickupPoints, onChange }) {
    return (
        <fieldset className="order-fieldset">
            <legend>Способ получения</legend>

            <div className="radio-group">
                <label className="option-label">
                    <input
                        type="radio"
                        name="delivery-method"
                        checked={delivery.method === 'pickup'}
                        onChange={() => onChange({ method: 'pickup' })}
                    />
                    Самовывоз
                </label>
                <label className="option-label">
                    <input
                        type="radio"
                        name="delivery-method"
                        checked={delivery.method === 'courier'}
                        onChange={() => onChange({ method: 'courier' })}
                    />
                    Курьер
                </label>
            </div>

            {delivery.method === 'pickup' ? (
                <label className="field">
                    <span>Пункт выдачи:</span>
                    <select
                        className="input"
                        value={delivery.point}
                        onChange={(e) => onChange({ point: e.target.value })}
                    >
                        {pickupPoints.map((point) => (
                            <option key={point} value={point}>
                                {point}
                            </option>
                        ))}
                    </select>
                </label>
            ) : (
                <div className="courier-fields">
                    <label className="field">
                        <span>Адрес доставки:</span>
                        <input
                            type="text"
                            className="input"
                            placeholder="Город, улица, дом, квартира"
                            value={delivery.address}
                            onChange={(e) => onChange({ address: e.target.value })}
                        />
                    </label>

                    <label className="option-label">
                        <input
                            type="checkbox"
                            checked={delivery.giftWrap}
                            onChange={(e) => onChange({ giftWrap: e.target.checked })}
                        />
                        Подарочная упаковка (+100 ₽)
                    </label>
                </div>
            )}
        </fieldset>
    );
}