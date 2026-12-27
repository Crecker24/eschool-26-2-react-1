export default function TimerControls({ isRunning, onToggle, onBack, onForward, onReset }) {
    return (
        <div className="timer-controls">
            <button type="button" className="btn" onClick={onBack}>
                −5 сек
            </button>
            <button type="button" className="btn btn--primary" onClick={onToggle}>
                {isRunning ? 'Стоп' : 'Старт'}
            </button>
            <button type="button" className="btn" onClick={onForward}>
                +5 сек
            </button>
            <button type="button" className="btn" onClick={onReset}>
                Сброс
            </button>
        </div>
    );
}