import { config } from "../config";

export const register = async (userData) => {
  try {
    const res = await fetch(`${config.BASE_URL}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });
    const data = await res.json();
    if (!res.ok) throw { status: res.status, statusText: res.statusText };
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const login = async ({ email, password }) => {
  try {
    const res = await fetch(`${config.BASE_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw { status: res.status, statusText: res.statusText };
    return data;
  } catch (error) {
    console.log(error);
  }
};
