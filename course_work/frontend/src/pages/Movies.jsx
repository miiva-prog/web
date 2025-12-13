import { useEffect, useState } from "react";
import { getMovies, updateMedia, deleteMedia } from "../services/api";
import MediaCard from "../components/MediaCard";
import { Grid, Typography } from "@mui/material";

export default function Movies() {
    const [movies, setMovies] = useState([]);

    const load = async () => setMovies(await getMovies());
    useEffect(() => { load(); }, []);

    const handleUpdate = async (id, data) => { await updateMedia(id, data); load(); };
    const handleDelete = async (id) => { await deleteMedia(id); load(); };

    return (
        <Grid container spacing={2} padding={2}>
            <Typography variant="h4" sx={{ width: "100%", mb: 2 }}>Movie</Typography>
            {movies.map(m => (
                <Grid item key={m.id}><MediaCard item={m} onUpdate={handleUpdate} onDelete={handleDelete} /></Grid>
            ))}
        </Grid>
    );
}