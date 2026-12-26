export default function NameChangeButton({ onNameChange }) {
    return (
        <button type="button" onClick={onNameChange}>
            Поменять имя
        </button>
    )
}