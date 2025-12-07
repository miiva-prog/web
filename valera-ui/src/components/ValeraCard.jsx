import { Link } from "react-router-dom";

export default function ValeraCard({ valera }) {
    return (
        <div className="card mb-3" style={{ cursor: "pointer" }}>
            <div className="card-body">
                <Link to={`/valera/${valera.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                    <h5 className="card-title">{valera.name}</h5>
                    <p className="card-text">hp: {valera.health}</p>
                </Link>
            </div>
        </div>
    );
}