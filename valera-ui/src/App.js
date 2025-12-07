import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import StartPage from "./pages/StartPage";
import ValeraListPage from "./pages/ValeraListPage";
import CreateValeraPage from "./pages/CreateValeraPage";
import ValeraDetailsPage from "./pages/ValeraDetailsPage";
import { Navigate } from "react-router-dom";

function Private({ children }) {
    const token = localStorage.getItem("token");
    return token ? children : <Navigate to="/" />;
}

export default function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<StartPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                <Route
                    path="/valeras"
                    element={
                        <Private>
                            <ValeraListPage />
                        </Private>
                    }
                />

                <Route
                    path="/create"
                    element={
                        <Private>
                            <CreateValeraPage />
                        </Private>
                    }
                />

                <Route
                    path="/valera/:id"
                    element={
                        <Private>
                            <ValeraDetailsPage />
                        </Private>
                    }
                />
            </Routes>
        </Router>
    );
}