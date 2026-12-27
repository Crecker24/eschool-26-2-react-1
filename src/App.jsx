import Header from './components/Header';
import Container from './components/Container';
import BookOrder from './components/BookOrder';
import CardsControlled from './components/CardsControlled';
import CardsUncontrolled from './components/CardsUncontrolled';
import Timer from './components/Timer';
import Quotes from './components/Quotes';
import './App.css';

const INITIAL_CARDS = [
    {
        id: 1,
        title: 'Солнечный свет',
        description: 'Доходит до Земли за 8 минут 20 секунд.',
        bgColor: 'amber',
    },
    {
        id: 2,
        title: 'Юпитер',
        description: 'В Юпитере поместилось бы больше 1300 Земель.',
        bgColor: 'blue',
    },
    {
        id: 3,
        title: 'Нейтронная звезда',
        description: 'Чайная ложка её вещества весит миллиарды тонн.',
        bgColor: 'purple',
    },
    {
        id: 4,
        title: 'Венера',
        description: 'Сутки на Венере длиннее, чем её год вокруг Солнца.',
        bgColor: 'pink',
    },
    {
        id: 5,
        title: 'Космос и звук',
        description: 'В вакууме звук не распространяется, потому что нет среды.',
        bgColor: 'gray',
    },
    {
        id: 6,
        title: 'МКС',
        description: 'Международная космическая станция облетает Землю примерно за 90 минут.',
        bgColor: 'green',
    },
    {
        id: 7,
        title: 'Марс',
        description: 'Гора Олимп на Марсе почти в три раза выше Эвереста.',
        bgColor: 'amber',
    },
    {
        id: 8,
        title: 'Млечный Путь',
        description: 'В нашей галактике по разным оценкам от 100 до 400 миллиардов звёзд.',
        bgColor: 'blue',
    },
];

export default function App() {
    return (
        <div className="app">
            <Header />
            <main className="main">
                <Container />
                <BookOrder />
                <CardsControlled cards={INITIAL_CARDS} />
                <CardsUncontrolled cards={INITIAL_CARDS} />
                <Timer />
                <Quotes />
            </main>
        </div>
    );
}