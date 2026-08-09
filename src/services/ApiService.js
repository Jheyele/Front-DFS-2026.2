import axios from "axios";
import { jwtDecode } from "jwt-decode";


const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL
})

export const getAllUsers = () => api.get(`/v1/users`);
export const deleteUser = (id) => api.delete(`/v1/user/${id}`);
export const getUserById = (id) => api.get(`/v1/user/${id}`);
export const saveUser = (data) => api.post(`/v1/user`, data);
export const updateUser = (data, id) => api.put(`/v1/user/${id}`, data);

export const sign = (data) => api.post(`/v1/login`, data);

export function isTokenValid(token){

    try {
        const { exp, id } = jwtDecode(token);

        const now = Date.now() / 1000;

        return exp > now && !!id;

    } catch(error){
        return false;
    }
}


export function isTokenValidAndIsAdmin(token){

    try {
        const { exp, isAdmin } = jwtDecode(token);

        const now = Date.now() / 1000;

        return exp > now && isAdmin;

    } catch(error){
        return false;
    }
}
