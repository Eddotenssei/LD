import BaseInstance from "./base-instance";

export const GetTodos = async (token) => {
  const response = await BaseInstance.get("/todos", {
    headers: {
      Authorization: token,
    },
  });

  return response.data;
};

export const GetTodo = async (id) => {
  const response = await BaseInstance.get(`/todos/${id}`);

  return response.data;
};

export const UpdateTodo = async (id, updatedData, token) => {
  const response = await BaseInstance.put(`/todos/${id}`, updatedData, {
    headers: {
      "Authorization": token
    },
  });

  return response.data;
};
