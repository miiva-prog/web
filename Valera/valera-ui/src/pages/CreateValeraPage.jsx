import ValeraForm from "../components/ValeraForm";
import { useNavigate } from "react-router-dom";

export default function CreateValeraPage() {
    const navigate = useNavigate();

    const handleSuccess = () => {
        navigate("/valeras");
    };

    return (
        <div className="container mt-4">
            <h1>Создать Валеру</h1>
            <ValeraForm onSuccess={handleSuccess} />
        </div>
    );
}