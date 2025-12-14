import client from "./client";

export const getSweets = () => client.get("/sweets");
export const searchSweets = (params) => client.get("/sweets/search", { params });
export const addSweet = (data) => client.post("/sweets", data);
export const updateSweet = (id, data) => client.put(`/sweets/${id}`, data);
export const deleteSweet = (id) => client.delete(`/sweets/${id}`);