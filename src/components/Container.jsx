import { useState } from 'react';
import Greeting from './Greeting';
import NameChangeButton from './NameChangeButton';

const NAMES = ['Алексей', 'Мария', 'Дмитрий', 'Елена', 'Иван', 'Ольга', 'Сергей'];

function getRandomName(excludeName = null) {
    const candidates = excludeName
        ? NAMES.filter((item) => item !== excludeName)
        : NAMES;
    const randomIndex = Math.floor(Math.random() * candidates.length);
    return candidates[randomIndex];
}

export default function Container() {
    const [name, setName] = useState(() => getRandomName());
    const [isNameChanged, setIsNameChanged] = useState(false);

    const handleNameChange = () => {
        setName((prevName) => getRandomName(prevName));
        setIsNameChanged(true);
    };

    return (
        <section className="section">
            <h2>Задача 1. Приветствие</h2>

            <div className="greeting-box">
                <Greeting name={name} isChanged={isNameChanged} />
                <NameChangeButton onNameChange={handleNameChange} />
            </div>
        </section>
    );
}