import api from "./apiClient";

export const getAllValeras = () => api.get("/valera").then(r => r.data);

export const getMyValeras = () => api.get("/valera/my").then(r => r.data);

export const getValera = (id) => api.get(`/valera/${id}`).then(r => r.data);

export const createValera = (valera) => api.post("/valera", valera).then(r => r.data);

export const doAction = (id, action) => api.post(`/valera/${id}/${action}`).then(r => r.data);

export const deleteValera = async (id) => {
    const res = await api.delete(`/valera/${id}`);
    return res.data;
};