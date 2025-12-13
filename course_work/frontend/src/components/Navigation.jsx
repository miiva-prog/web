import { AppBar, Toolbar, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Navigation() {
    return (
        <AppBar position="static" sx={{ marginBottom: 3 }}>
            <Toolbar>
                <Button
                    variant="outlined"
                    color="inherit"
                    component={Link}
                    to="/add"
                    sx={{ border: "2px solid white", fontWeight: "bold", mr: 2, borderRadius: "25px" }}
                >
                    + Add New
                </Button>
                <Button color="inherit" component={Link} to="/">
                    All
                </Button>
                <Button color="inherit" component={Link} to="/movies">
                    Movies
                </Button>
                <Button color="inherit" component={Link} to="/series">
                    Series
                </Button>
            </Toolbar>
        </AppBar >
    );
}