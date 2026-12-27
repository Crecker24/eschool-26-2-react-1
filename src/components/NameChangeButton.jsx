export default function NameChangeButton({ onNameChange }) {
    return (
        <button type="button" onClick={onNameChange} className="btn">
            Поменять имя
        </button>
    )
}