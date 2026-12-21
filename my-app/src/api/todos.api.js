
import BaseInstance from "./base-instance";

export const GetTodos = async () => {
  const response = await BaseInstance.get("/todos");

  return response.data;
};

export const GetTodo = async (id) => {
  const response = await BaseInstance.get(`/todos/${id}`);

  return response.data;
};

export const UpdateTodo = async (id, updatedData) => {
  const response = await BaseInstance.put(`/todos/${id}`, updatedData);

  return response.data;
};
