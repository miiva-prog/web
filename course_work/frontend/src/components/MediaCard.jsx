import { useState } from "react";
import {
    Card,
    CardActionArea,
    CardMedia,
    CardContent,
    Typography,
} from "@mui/material";
import EditForm from "./EditForm";

export default function MediaCard({ item, onUpdate, onDelete }) {
    const [openEdit, setOpenEdit] = useState(false);

    if (!item) return null;

    return (
        <>
            <Card
                sx={{
                    width: 260,
                    borderRadius: 6,
                    boxShadow: item.watched
                        ? "0 0 10px rgba(0,255,8,8.8)"
                        : "0 4px 15px rgba(0,0,0,0.2)",
                    opacity: item.watched ? 0.6 : 1,
                    position: "relative",
                }}
            >
                <CardActionArea onClick={() => setOpenEdit(true)}>
                    <CardMedia
                        component="img"
                        height="350"
                        image={item.image || "https://via.placeholder.com/260x350"}
                        alt={item.title}
                        sx={{ objectFit: "cover" }}
                    />
                    <CardContent>
                        <Typography variant="h6" noWrap>
                            {item.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {item.genre}
                        </Typography>
                    </CardContent>
                </CardActionArea>
            </Card>

            {openEdit && (
                <EditForm
                    item={item}
                    onClose={() => setOpenEdit(false)}
                    onUpdate={onUpdate}
                    onDelete={onDelete}
                />
            )}
        </>
    );
}