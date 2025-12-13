import { useState } from "react";
import { createValera } from "../api/valeraApi";
import { useNavigate } from "react-router-dom";

export default function ValeraForm() {
    const [form, setForm] = useState({
        name: "",
        hp: 100,
        alcohol: 0,
        happiness: 50,
        tiredness: 0,
        money: 0
    });

    const navigate = useNavigate();

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        await createValera(form);
        navigate("/valeras");
    };

    return (
        <form onSubmit={handleSubmit}>
            {Object.keys(form).map(key => (
                <div className="mb-3" key={key}>
                    <label className="form-label">{key}</label>
                    <input
                        className="form-control"
                        name={key}
                        value={form[key]}
                        onChange={handleChange}
                    />
                </div>
            ))}
            <button className="btn btn-success">Создать</button>
        </form>
    );
}
