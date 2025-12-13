import { useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    FormControlLabel,
    Checkbox,
} from "@mui/material";

export default function EditForm({ item, onClose, onUpdate, onDelete }) {
    const [form, setForm] = useState({
        title: item.title || "",
        genre: item.genre || "",
        type: item.type || "movie",
        image: item.image || "",
        description: item.description || "",
        age: item.age || "",
        watched: item.watched || false,
    });

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    const toggleWatched = () => setForm({ ...form, watched: !form.watched });

    const handleSave = async () => {
        try {
            await onUpdate(item.id, form);
            onClose();
        } catch (e) {
            console.error(e);
            alert("UPDATE failed");
        }
    };

    const handleDelete = async () => {
        if (confirm("Delete?")) {
            try {
                await onDelete(item.id);
                onClose();
            } catch (e) {
                console.error(e);
                alert("DELETE failed");
            }
        }
    };

    return (
        <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>Редактировать: {item.title}</DialogTitle>
            <DialogContent>
                <TextField fullWidth label="Title" name="title" value={form.title} onChange={handleChange} sx={{ mt: 1 }} />
                <TextField fullWidth label="Genre" name="genre" value={form.genre} onChange={handleChange} sx={{ mt: 2 }} />

                <FormControl fullWidth sx={{ mt: 2 }}>
                    <InputLabel>Type</InputLabel>
                    <Select name="type" value={form.type} onChange={handleChange}>
                        <MenuItem value="movie">Movie</MenuItem>
                        <MenuItem value="series">Series</MenuItem>
                    </Select>
                </FormControl>

                <TextField fullWidth label="Image URL" name="image" value={form.image} onChange={handleChange} sx={{ mt: 2 }} />
                <TextField fullWidth label="Description" name="description" value={form.description} onChange={handleChange} sx={{ mt: 2 }} multiline rows={3} />
                <TextField fullWidth label="Age" name="age" value={form.age} onChange={handleChange} sx={{ mt: 2 }} />

                <FormControlLabel
                    control={<Checkbox checked={form.watched} onChange={toggleWatched} />}
                    label="Просмотрено"
                    sx={{ mt: 2 }}
                />
            </DialogContent>

            <DialogActions sx={{ justifyContent: "space-between" }}>
                <Button variant="outlined" color="error" onClick={handleDelete}>
                    Удалить
                </Button>
                <Button variant="outlined" onClick={onClose}>Закрыть</Button>
                <Button variant="contained" onClick={handleSave}>Сохранить</Button>
            </DialogActions>
        </Dialog>
    );
}