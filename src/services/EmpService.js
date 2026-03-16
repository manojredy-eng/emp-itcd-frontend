import axios from "axios";

const API_URL = "http://localhost:8080/api/emp";

// Add Employee (POST)
export const addEmp = (emp) => {
    return axios.post(`${API_URL}/add`, emp);
};

// Get All Employees (GET)
export const getEmps = () => {
    return axios.get(`${API_URL}/getall`);
};

// Get Employee By ID (GET)
export const getEmpById = (id) => {
    return axios.get(`${API_URL}/get/${id}`);
};

// Update Employee (PUT)
export const updateEmp = (id, emp) => {
    return axios.put(`${API_URL}/update/${id}`, emp);
};

// Delete Employee (DELETE)
export const deleteEmp = (id) => {
    return axios.delete(`${API_URL}/delete/${id}`);
};