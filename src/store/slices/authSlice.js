import { createSlice } from "@reduxjs/toolkit";
import { INITIAL_USERS } from "@/data/mockData";

const authSlice = createSlice({
    name: "auth",
    initialState: {
        users: INITIAL_USERS,
        currentUser: null, // becomes a user object when logged in
    },
    reducers: {
        loginSuccess: (state, action) => {
            state.currentUser = action.payload;
        },
        logout: (state) => {
            state.currentUser = null;
        },
        registerUser: (state, action) => {
            state.users.push(action.payload);
            state.currentUser = action.payload;
        },
        updateProfile: (state, action) => {
            const { id, updates } = action.payload;
            const index = state.users.findIndex((u) => u.id === id);
            if (index !== -1) {
                state.users[index] = { ...state.users[index], ...updates };
                if (state.currentUser?.id === id) {
                    state.currentUser = state.users[index];
                }
            }
        },
        updateUserRole: (state, action) => {
            const { id, role } = action.payload;
            const user = state.users.find((u) => u.id === id);
            if (user) user.role = role;
        },
        deleteUser: (state, action) => {
            state.users = state.users.filter((u) => u.id !== action.payload);
        },
    },
});

export const {
    loginSuccess,
    logout,
    registerUser,
    updateProfile,
    updateUserRole,
    deleteUser,
} = authSlice.actions;

export default authSlice.reducer;