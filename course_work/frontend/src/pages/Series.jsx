import { useEffect, useState } from "react";
import { getSeries, updateMedia, deleteMedia } from "../services/api";
import MediaCard from "../components/MediaCard";
import { Grid, Typography } from "@mui/material";

export default function Series() {
    const [series, setSeries] = useState([]);

    const load = async () => {
        try {
            const data = await getSeries();
            setSeries(data);
        } catch (e) {
            console.error("Failed to load series", e);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const handleUpdate = async (id, data) => {
        await updateMedia(id, data);
        load();
    };

    const handleDelete = async (id) => {
        await deleteMedia(id);
        load();
    };

    return (
        <Grid container spacing={2} padding={2}>
            <Typography variant="h4" sx={{ width: "100%", mb: 2 }}>Series</Typography>
            {series.map((item) => (
                <Grid item key={item.id}>
                    <MediaCard item={item} onUpdate={handleUpdate} onDelete={handleDelete} />
                </Grid>
            ))}
        </Grid>
    );
}