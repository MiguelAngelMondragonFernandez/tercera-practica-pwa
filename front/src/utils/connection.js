import Axios from 'axios';

const api = Axios.create({
    baseURL: 'http://localhost:3000',
    headers: {
        'Content-Type': 'application/json'
    }
});

export const findPosts = async () => {
    const response = await api.get('/');
    return response.data;
};

export const findPost = async (id) => {
    const response = await api.get(`/${id}`);
    return response.data;
};

export const createPost = async (data) => {
    const response = await api.post('/', data);
    return response.data;
};

export const updatePost = async (id, data) => {
    const response = await api.put(`/${id}`, data);
    return response.data;
};

export const killPost = async (id) => {
    const response = await api.delete(`/${id}`);
    return response.status === 200;
};