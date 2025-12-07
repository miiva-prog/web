import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getValera, deleteValera } from "../api/valeraApi";
import Loader from "../components/Loader";
import ValeraStats from "../components/ValeraStats";
import ValeraActions from "../components/ValeraActions";

export default function ValeraDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [valera, setValera] = useState(null);

    const role = localStorage.getItem("role");

    const load = async () => {
        try {
            const data = await getValera(id);
            setValera(data);
        } catch (err) {
            if (err.response && (err.response.status === 401 || err.response.status === 403)) {
                localStorage.removeItem("token");
                navigate("/login");
            } else {
                navigate("/");
            }
        }
    };

    const handleDelete = async () => {
        if (!window.confirm("Удалить Валеру?")) return;

        try {
            await deleteValera(id);
            navigate("/valeras");
        } catch (err) {
            alert("Ошибка при удалении");
            console.error(err);
        }
    };

    useEffect(() => {
        load();
    }, [id]);

    if (!valera) return <Loader />;

    return (
        <div className="container mt-4">
            <h1>Имя: {valera.name}</h1>

            <ValeraStats valera={valera} />
            <ValeraActions id={valera.id} onActionComplete={load} />

            {role === "Admin" && (
                <button className="btn btn-danger mt-4" onClick={handleDelete}>
                    Удалить
                </button>
            )}
        </div>
    );
}