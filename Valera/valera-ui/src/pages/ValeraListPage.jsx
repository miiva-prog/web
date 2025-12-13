import { useEffect, useState } from "react";
import { getAllValeras, getMyValeras } from "../api/valeraApi";
import SearchBar from "../components/SearchBar";
import ValeraCard from "../components/ValeraCard";
import Loader from "../components/Loader";
import { useNavigate } from "react-router-dom";

export default function ValeraListPage() {
    const navigate = useNavigate();
    const [valeras, setValeras] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);
    const [role, setRole] = useState(null);

    const load = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                navigate("/login");
                return;
            }

            const payload = JSON.parse(atob(token.split(".")[1]));
            const userRole =
                payload.role ||
                payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
            setRole(userRole);

            let data = [];
            if (userRole === "Admin") {
                data = await getAllValeras();
            } else {
                data = await getMyValeras();
            }

            setValeras(data);
            setFiltered(data);
        } catch (err) {
            console.error(err);
            localStorage.removeItem("token");
            navigate("/login");
        }
        setLoading(false);
    };

    useEffect(() => {
        load();
    }, []);

    const handleSearch = (query) => {
        setFiltered(
            valeras.filter((v) =>
                v.name.toLowerCase().includes(query.toLowerCase())
            )
        );
    };

    const handleDeleteFromList = (id) => {
        setValeras((prev) => prev.filter((v) => v.id !== id));
        setFiltered((prev) => prev.filter((v) => v.id !== id));
    };


    if (loading) return <Loader />;

    return (
        <div className="container mt-4">
            <h1>Валеры ({role})</h1>

            <SearchBar onSearch={handleSearch} />

            <button
                className="btn btn-primary mb-3"
                onClick={() => navigate("/create")}
            >
                Создать Валеру
            </button>

            {filtered.map((v) => (
                <ValeraCard
                    key={v.id}
                    valera={v}
                    onDelete={handleDeleteFromList}
                />
            ))}


            <button
                className="btn btn-danger mb-3"
                onClick={() => {
                    localStorage.removeItem("token");
                    navigate("/login");
                }}
            >
                Выйти
            </button>
        </div>
    );
}