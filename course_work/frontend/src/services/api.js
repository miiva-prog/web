const API_URL = "http://localhost:5008/api/media";

export const getAllMedia = () => fetch(API_URL).then(res => {
    if (!res.ok) throw new Error("Failed to fetch all media");
    return res.json();
});

export const getMovies = () => fetch(`${API_URL}/movies`).then(res => {
    if (!res.ok) throw new Error("Failed to fetch movies");
    return res.json();
});

export const getSeries = () => fetch(`${API_URL}/series`).then(res => {
    if (!res.ok) throw new Error("Failed to fetch series");
    return res.json();
});

export const addMedia = (data) =>
    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    }).then(res => {
        if (!res.ok) throw new Error("Failed to add media");
        return res.json();
    });

export const updateMedia = (id, data) =>
    fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    }).then(res => {
        if (!res.ok) throw new Error("Failed to update media");
        return res.json();
    });

export const deleteMedia = (id) =>
    fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
    }).then(res => {
        if (!res.ok) throw new Error("Failed to delete media");
        return res.json();
    });