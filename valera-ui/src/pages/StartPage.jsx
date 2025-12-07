import { useNavigate } from "react-router-dom";

export default function StartPage() {
    const navigate = useNavigate();

    return (
        <div style={{
            maxWidth: 400,
            margin: "60px auto",
            textAlign: "center",
        }}>
            <h2>Добро пожаловать</h2>
            <br></br>
            <br></br>

            <button
                className="btn btn-primary w-100 mb-3"
                onClick={() => navigate("/login")}
            >
                Войти
            </button>

            <button
                className="btn btn-secondary w-100"
                onClick={() => navigate("/register")}
            >
                Регистрация
            </button>
        </div>
    );
}