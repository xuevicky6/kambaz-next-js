import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type KambazModule = {
  _id: string;
  name: string;
  course: string;
  editing?: boolean;
  lessons?: { _id: string; name: string; module: string }[];
};

const initialState: { modules: KambazModule[] } = {
  modules: [],
};

const modulesSlice = createSlice({
  name: "modules",
  initialState,
  reducers: {
    setModules: (state, { payload: modules }: PayloadAction<KambazModule[]>) => {
      state.modules = modules;
    },
    addModule: (state, { payload: module }: PayloadAction<KambazModule>) => {
      state.modules = [...state.modules, module];
    },
    deleteModule: (state, { payload: moduleId }: PayloadAction<string>) => {
      state.modules = state.modules.filter((m) => m._id !== moduleId);
    },
    updateModule: (state, { payload: module }: PayloadAction<KambazModule>) => {
      state.modules = state.modules.map((m) =>
        m._id === module._id ? module : m,
      );
    },
    editModule: (state, { payload: moduleId }: PayloadAction<string>) => {
      state.modules = state.modules.map((m) =>
        m._id === moduleId ? { ...m, editing: true } : m,
      );
    },
  },
});

export const { setModules, addModule, deleteModule, updateModule, editModule } =
  modulesSlice.actions;
export default modulesSlice.reducer;
