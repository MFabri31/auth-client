import { config } from "../config";

export const getProducts = async ({ token }) => {
  try {
    const res = await fetch(`${config.BASE_URL}/products`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();
    if (!res.ok) throw { status: res.status, statusText: res.statusText };
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const addProduct = async ({ newProduct, token }) => {
  try {
    const res = await fetch(`${config.BASE_URL}/products`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newProduct),
    });
    const data = await res.json();
    if (!res.ok) throw { status: res.status, statusText: res.statusText };
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const deleteProduct = async ({ id, token }) => {
  console.log(id);
  try {
    const res = await fetch(`${config.BASE_URL}/products/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();
    if (!res.ok) throw { status: res.status, statusText: res.statusText };
    return data;
  } catch (error) {
    console.log(error);
  }
};
