import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type KambazCourse = {
  _id: string;
  name: string;
  number?: string;
  startDate?: string;
  endDate?: string;
  department?: string;
  credits?: number;
  description?: string;
  image?: string;
};

const initialState: { courses: KambazCourse[] } = {
  courses: [],
};

const coursesSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {
    addNewCourse: (state, { payload: course }: PayloadAction<KambazCourse>) => {
      state.courses = [...state.courses, course];
    },
    deleteCourse: (state, { payload: courseId }: PayloadAction<string>) => {
      state.courses = state.courses.filter((c) => c._id !== courseId);
    },
    updateCourse: (state, { payload: course }: PayloadAction<KambazCourse>) => {
      state.courses = state.courses.map((c) =>
        c._id === course._id ? course : c,
      );
    },
    setCourses: (state, { payload: courses }: PayloadAction<KambazCourse[]>) => {
      state.courses = courses;
    },
  },
});

export const { addNewCourse, deleteCourse, updateCourse, setCourses } =
  coursesSlice.actions;
export default coursesSlice.reducer;
