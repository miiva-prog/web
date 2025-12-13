import { doAction } from "../api/valeraApi";

export default function ValeraActions({ id, onActionComplete }) {
    const actions = [
        { key: "work", label: "Пойти на работу" },
        { key: "sleep", label: "Спать" },
        { key: "nature", label: "Созерцать природу" },
        { key: "wine", label: "Пить вино" },
        { key: "bar", label: "Сходить в бар" },
        { key: "marginals", label: "Выпить с маргиналами" },
        { key: "sing", label: "Петь в метро" }
    ];

    const handle = async (action) => {
        try {
            await doAction(id, action);
            onActionComplete();
        } catch (err) {
            console.error(err);
            alert("Ошибка при выполнении действия");
        }
    };

    return (
        <div>
            <h3>Действия</h3>
            {actions.map((a) => (
                <button
                    key={a.key}
                    className="btn btn-outline-primary me-2 mb-2"
                    onClick={() => handle(a.key)}
                >
                    {a.label}
                </button>
            ))}
        </div>
    );
}