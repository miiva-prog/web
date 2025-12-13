import { useEffect, useState } from "react";
import { getAllMedia, updateMedia, deleteMedia } from "../services/api";
import MediaCard from "../components/MediaCard";
import { Grid, Typography } from "@mui/material";

export default function Home() {
    const [items, setItems] = useState([]);

    const load = async () => {
        try {
            const data = await getAllMedia();
            setItems(data);
        } catch (e) {
            console.error("Failed to load all media", e);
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
            <Typography variant="h4" sx={{ width: "100%", mb: 2 }}>Media</Typography>
            {items.map((item) => (
                <Grid item key={item.id}>
                    <MediaCard item={item} onUpdate={handleUpdate} onDelete={handleDelete} />
                </Grid>
            ))}
        </Grid>
    );
}