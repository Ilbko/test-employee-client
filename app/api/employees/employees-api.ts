import { axiosInstance } from "~/api/axios";
import type { Employee } from "~/types/Employee";

export const getEmployeeById = async (id: number): Promise<Employee> => {
  const response = await axiosInstance.get<Employee>("/GetEmployeeById", {
    params: { id },
  });
  return response.data;
};

export const toggleEmployee = async (
  id: number,
  enabled: boolean,
): Promise<void> => {
  await axiosInstance.put("/ToggleEmployee", { enabled }, { params: { id } });
};
