import axios from 'axios';

// const API_URL = 'http://localhost:8000';
const API_URL = 'https://recorders-webcams-tags-wifi.trycloudflare.com/';

const api = axios.create({
  baseURL: API_URL,
});

export const getMe = () => api.get('/api/me');
export const regenerateApiKey = () => api.post('/api/me/regenerate-key');
export const getAbout = () => api.get('/api/about');
export const updateAbout = (data: any) => api.post('/api/about', data);
export const uploadFile = (data: FormData) => api.post('/api/upload', data, {
  headers: {
    'Content-Type': 'multipart/form-data'
  }
});

export const getSkills = () => api.get('/api/skills');
export const createSkill = (data: any) => api.post('/api/skills', data);
export const updateSkill = (id: number, data: any) => api.put(`/api/skills/${id}`, data);
export const deleteSkill = (id: number) => api.delete(`/api/skills/${id}`);

export const getProjects = () => api.get('/api/projects');
export const createProject = (data: any) => api.post('/api/projects', data);
export const updateProject = (id: number, data: any) => api.put(`/api/projects/${id}`, data);
export const deleteProject = (id: number) => api.delete(`/api/projects/${id}`);

export const getExperience = () => api.get('/api/experience');
export const createExperience = (data: any) => api.post('/api/experience', data);
export const updateExperience = (id: number, data: any) => api.put(`/api/experience/${id}`, data);
export const deleteExperience = (id: number) => api.delete(`/api/experience/${id}`);

export const getBlogPosts = () => api.get('/api/blog');
export const createBlogPost = (data: any) => api.post('/api/blog', data);
export const updateBlogPost = (id: number, data: any) => api.put(`/api/blog/${id}`, data);
export const deleteBlogPost = (id: number) => api.delete(`/api/blog/${id}`);

export const getModules = () => api.get('/api/modules');
export const createModule = (data: any) => api.post('/api/modules', data);
export const deleteModule = (id: number) => api.delete(`/api/modules/${id}`);

export default api;
