import { useState } from "react";
import Greeting from "./Greeting";
import NameChangeButton from "./NameChangeButton";
import Card from "./Card";

const names = ['Иван', 'Алексей', 'Дмитрий', 'Сергей', 'Марина', 'Наталья', 'Оксана', 'Вероника'];

function getRandomName(excludeName = null) {
    const candidates = excludeName
        ? names.filter((item) => item !== excludeName)
        : names;
    const randomIndex = Math.floor(Math.random() * candidates.length)
    return candidates[randomIndex]
}

export default function Container() {
    const [name, setName] = useState(() => getRandomName())
    const [isNameChanged, setIsNameChanged] = useState(false)

    const handleNameChange = () => {
        setName((prevName) => getRandomName(prevName))
        setIsNameChanged(true)
    }

  return (
    <section className="section">
        <h2>Задача 1. Приветствие</h2>

        <div className="greeting-box">
            <Greeting name={name} isChanged={isNameChanged} />
            <NameChangeButton onNameChange={handleNameChange} />
        </div>

        <div className="cards-row">
            <Card
              title="React"
              description="Библиотека для построения пользовательских интерфейсов."
              bgColor="blue"
            >
                <span>Если честно</span>
            </Card>

            <Card
              title="Компоненты"
              description="Независимые переиспользуемые блоки интерфейса."
              bgColor="green"
            />

            <Card
              title="Props"
              description="Данные, которые передаются сверху вниз от родителя к ребёнку."
              bgColor="amber"
            >
                <span>Я не знаю</span>
            </Card>

            <Card
              title="State"
              description="Внутреннее состояние компонента, изменение которого вызывает ререндер."
              bgColor="pink"
            />

            <Card
              title="Однонаправленный поток"
              description="Данные идут вниз через props, события — вверх через колбэки."
              bgColor="purple"
            >
                <span>Что тут можно</span>
            </Card>

            <Card
              title="Vite"
              description="Быстрый сборщик и dev-сервер для современных веб-приложений."
              bgColor="gray"
            >
                <span>написать</span>
            </Card>
        </div>
    </section>
  );
}