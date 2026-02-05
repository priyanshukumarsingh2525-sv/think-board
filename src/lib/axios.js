import axios from "axios";

const api = axios.create({
    baseURL: "https://think-board-backend.onrender.com/api"
})

export default api;