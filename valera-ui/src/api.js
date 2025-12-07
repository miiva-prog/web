import axios from "axios";

const api = axios.create({
  baseURL: "/api/Valera"   // через proxy пойдет на http://localhost:5064/api/Valera
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
    console.log("Отправляю токен:", token);
  } else {
    console.log("Токен отсутствует!");
  }
  return config;
});

export async function fetchAllValeras() {
  const r = await api.get("/my");
  return r.data;
}

export async function fetchValera(id) {
  const r = await api.get(`/${id}`);
  return r.data;
}

export async function createValera(payload) {
  const r = await api.post("/", payload);
  return r.data;
}

export async function deleteValera(id) {
  await api.delete(`/${id}`);
}

export async function actionValera(id, action) {
  const r = await api.post(`/${id}/${action}`);
  return r.data;
}

export async function updateValera(id, payload) {
  const r = await api.put(`/${id}`, payload);
  return r.data;
}