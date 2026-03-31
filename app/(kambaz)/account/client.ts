import axios from "axios";
const REMOTE_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const axiosWithCredentials = axios.create({
  baseURL: REMOTE_SERVER,
  withCredentials: true,
});

export const signin = async (credentials: { username: string; password: string }) => {
  const { data } = await axiosWithCredentials.post("/api/users/signin", credentials);
  return data;
};

export const signup = async (user: any) => {
  const { data } = await axiosWithCredentials.post("/api/users/signup", user);
  return data;
};

export const signout = async () => {
  await axiosWithCredentials.post("/api/users/signout");
};

export const profile = async () => {
  const { data } = await axiosWithCredentials.post("/api/users/profile");
  return data;
};

export const updateUser = async (user: any) => {
  const { data } = await axiosWithCredentials.put(`/api/users/${user._id}`, user);
  return data;
};
