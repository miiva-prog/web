export default function SearchBar({ onSearch }) {
    return (
        <input
            type="text"
            placeholder="Поиск по имени..."
            className="form-control mb-3"
            onChange={e => onSearch(e.target.value)}
        />
    );
}
