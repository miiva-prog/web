import { useState } from "react";
import api from "../api/apiClient";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
    const [email, setEmail] = useState("");
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    async function handleRegister(e) {
        e.preventDefault();
        setError("");

        try {
            await api.post("/Auth/register", {
                email,
                password,
                userName
            });

            alert("Регистрация успешна! Теперь войдите.");
            navigate("/login");
        } catch (err) {
            setError("Ошибка регистрации: возможно email уже используется");
        }
    }

    return (
        <div style={{ maxWidth: 400, margin: "40px auto" }}>
            <h2>Регистрация</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}

            <form onSubmit={handleRegister}>
                <input
                    type="email"
                    placeholder="Email"
                    className="form-control mb-2"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Имя пользователя"
                    className="form-control mb-2"
                    required
                    value={userName}
                    onChange={e => setUserName(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Пароль"
                    className="form-control mb-2"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />

                <button className="btn btn-primary w-100">
                    Создать аккаунт
                </button>
            </form>
        </div>
    );
}