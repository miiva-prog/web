import { useState } from "react";
import api from "../api/apiClient";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleLogin(e) {
        e.preventDefault();
        setError("");

        try {
            const r = await api.post("/Auth/login", { email, password });
            const token = r.data.token;
            localStorage.setItem("token", token);
            const payload = JSON.parse(atob(token.split(".")[1]));
            const role =
                payload.role ||
                payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];

            localStorage.setItem("role", role);

            window.location.href = "/valeras";
        } catch (e) {
            setError("Ошибка входа: проверьте email и пароль");
        }
    }

    return (
        <div style={{ maxWidth: 400, margin: "40px auto" }}>
            <h2>Вход</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <form onSubmit={handleLogin}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="form-control mb-2"
                    required
                />
                <input
                    type="password"
                    placeholder="Пароль"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="form-control mb-2"
                    required
                />
                <button className="btn btn-primary w-100">Войти</button>
            </form>
        </div>
    );
}