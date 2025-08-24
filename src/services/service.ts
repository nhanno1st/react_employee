import axios from "axios";


import type { ApiResponse, Employee, EmployeeRequest, EmployeeUpdate } from "../types/type";



const API_URL = '/api/employees';

export const getEmployees = async (): Promise<Employee[]> => {
  const response = await axios.get<ApiResponse<Employee[]>>(API_URL);
  return response.data.data;
};

export const createEmployee = async (Employee: EmployeeRequest): Promise<Employee> => {
  const response = await axios.post<ApiResponse<Employee>>(API_URL, Employee);
  return response.data.data;
};

export const updateEmployee = async (id: number, Employee: EmployeeUpdate): Promise<Employee> => {
  const response = await axios.put<ApiResponse<Employee>>(`${API_URL}/${id}`, Employee);
  return response.data.data;
};

export const deleteEmployee = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};

