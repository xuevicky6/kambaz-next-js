import axios from "axios";
const REMOTE_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const axiosWithCredentials = axios.create({
  baseURL: REMOTE_SERVER,
  withCredentials: true,
});
export const fetchAllCourses = async () => {
  const { data } = await axiosWithCredentials.get("/api/courses");
  return data;
};
export const findMyCourses = async () => {
  const { data } = await axiosWithCredentials.get("/api/courses?uid=current");
  return data;
};
export const createCourse = async (course: any) => {
  const { data } = await axiosWithCredentials.post("/api/courses", course);
  return data;
};
export const deleteCourse = async (courseId: string) => {
  const { data } = await axiosWithCredentials.delete(`/api/courses/${courseId}`);
  return data;
};
export const updateCourse = async (course: any) => {
  const { data } = await axiosWithCredentials.put(`/api/courses/${course._id}`, course);
  return data;
};
export const findModulesForCourse = async (courseId: string) => {
  const { data } = await axiosWithCredentials.get(`/api/courses/${courseId}/modules`);
  return data;
};
export const createModuleForCourse = async (courseId: string, module: any) => {
  const { data } = await axiosWithCredentials.post(`/api/courses/${courseId}/modules`, module);
  return data;
};
export const deleteModule = async (moduleId: string) => {
  const { data } = await axiosWithCredentials.delete(`/api/modules/${moduleId}`);
  return data;
};
export const updateModule = async (module: any) => {
  const { data } = await axiosWithCredentials.put(`/api/modules/${module._id}`, module);
  return data;
};

export const enrollInCourse = async (courseId: string) => {
  const { data } = await axiosWithCredentials.post(`/api/courses/${courseId}/enroll`);
  return data;
};

export const unenrollFromCourse = async (courseId: string) => {
  await axiosWithCredentials.delete(`/api/courses/${courseId}/enroll`);
};
