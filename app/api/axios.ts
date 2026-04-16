import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "http://localhost:64014/EmployeeService.svc",
  headers: {
    "Content-Type": "application/json",
  },
});
