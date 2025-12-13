import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addMedia } from "../services/api";
import { TextField, Button, Typography, Paper, FormControl, InputLabel, Select, MenuItem, FormControlLabel, Checkbox } from "@mui/material";

export default function Add() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        title: "",
        genre: "",
        type: "movie",
        image: "",
        description: "",
        age: "",
        watched: false
    });

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    const handleChecked = (e) => setForm({ ...form, watched: e.target.checked });

    const handleSubmit = async () => {
        try {
            const payload = {
                ...form,
                age: form.age === "" ? null : parseInt(form.age, 10),
                watched: Boolean(form.watched)
            };
            await addMedia(payload);
            navigate("/");
        } catch (e) {
            console.error(e);
            alert("Add failed");
        }
    };

    return (
        <Paper sx={{ maxWidth: 400, mx: "auto", p: 3, border: "2px solid #3f51b5" }}>
            <Typography variant="h5" sx={{ mb: 2 }}>Add Media</Typography>
            <TextField fullWidth label="Title" name="title" value={form.title} onChange={handleChange} sx={{ mb: 2 }} />
            <TextField fullWidth label="Genre" name="genre" value={form.genre} onChange={handleChange} sx={{ mb: 2 }} />
            <TextField fullWidth label="Image URL" name="image" value={form.image} onChange={handleChange} sx={{ mb: 2 }} />

            <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Type</InputLabel>
                <Select value={form.type} name="type" onChange={handleChange}>
                    <MenuItem value="movie">Movie</MenuItem>
                    <MenuItem value="series">Series</MenuItem>
                </Select>
            </FormControl>

            <TextField fullWidth label="Description" name="description" value={form.description} onChange={handleChange} sx={{ mb: 2 }} multiline rows={3} />
            <TextField fullWidth label="Age" name="age" value={form.age} onChange={handleChange} sx={{ mb: 2 }} />

            <FormControlLabel
                control={<Checkbox checked={form.watched} onChange={handleChecked} />}
                label="Просмотрено"
            />

            <Button variant="contained" fullWidth onClick={handleSubmit} sx={{ mt: 2 }}>Add</Button>
        </Paper>
    );
}