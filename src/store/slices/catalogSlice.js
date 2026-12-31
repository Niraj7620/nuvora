import { createSlice } from "@reduxjs/toolkit";
import {
    INITIAL_CATEGORIES,
    INITIAL_INSTRUCTORS,
    INITIAL_COURSES,
    INITIAL_COURSE_CONTENT,
} from "@/data/mockData";

const catalogSlice = createSlice({
    name: "catalog",
    initialState: {
        categories: INITIAL_CATEGORIES,
        instructors: INITIAL_INSTRUCTORS,
        courses: INITIAL_COURSES,
        content: INITIAL_COURSE_CONTENT,
    },
    reducers: {
        // Categories
        addCategory: (state, action) => {
            state.categories.push(action.payload);
        },
        updateCategory: (state, action) => {
            const i = state.categories.findIndex((c) => c.id === action.payload.id);
            if (i !== -1) state.categories[i] = { ...state.categories[i], ...action.payload };
        },
        deleteCategory: (state, action) => {
            state.categories = state.categories.filter((c) => c.id !== action.payload);
        },

        // Instructors
        addInstructor: (state, action) => {
            state.instructors.push(action.payload);
        },
        updateInstructor: (state, action) => {
            const i = state.instructors.findIndex((ins) => ins.id === action.payload.id);
            if (i !== -1) state.instructors[i] = { ...state.instructors[i], ...action.payload };
        },
        deleteInstructor: (state, action) => {
            state.instructors = state.instructors.filter((ins) => ins.id !== action.payload);
        },

        // Courses
        addCourse: (state, action) => {
            state.courses.unshift(action.payload);
        },
        updateCourse: (state, action) => {
            const i = state.courses.findIndex((c) => c.id === action.payload.id);
            if (i !== -1) state.courses[i] = { ...state.courses[i], ...action.payload };
        },
        deleteCourse: (state, action) => {
            state.courses = state.courses.filter((c) => c.id !== action.payload);
        },

        // Course Content (Lessons)
        addContent: (state, action) => {
            state.content.push(action.payload);
        },
        updateContent: (state, action) => {
            const i = state.content.findIndex((cnt) => cnt.id === action.payload.id);
            if (i !== -1) state.content[i] = { ...state.content[i], ...action.payload };
        },
        deleteContent: (state, action) => {
            state.content = state.content.filter((cnt) => cnt.id !== action.payload);
        },
    },
});

export const {
    addCategory,
    updateCategory,
    deleteCategory,
    addInstructor,
    updateInstructor,
    deleteInstructor,
    addCourse,
    updateCourse,
    deleteCourse,
    addContent,
    updateContent,
    deleteContent,
} = catalogSlice.actions;

export default catalogSlice.reducer;