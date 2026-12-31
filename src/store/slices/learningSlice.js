import { createSlice } from "@reduxjs/toolkit";
import { INITIAL_ENROLLMENTS, INITIAL_PAYMENTS } from "@/data/mockData";

const learningSlice = createSlice({
    name: "learning",
    initialState: {
        enrollments: INITIAL_ENROLLMENTS,
        payments: INITIAL_PAYMENTS,
        cart: [], // array of course IDs
    },
    reducers: {
        addToCart: (state, action) => {
            if (!state.cart.includes(action.payload)) {
                state.cart.push(action.payload);
            }
        },
        removeFromCart: (state, action) => {
            state.cart = state.cart.filter((id) => id !== action.payload);
        },
        clearCart: (state) => {
            state.cart = [];
        },
        addEnrollment: (state, action) => {
            const exists = state.enrollments.some(
                (e) => e.userId === action.payload.userId && e.courseId === action.payload.courseId
            );
            if (!exists) state.enrollments.unshift(action.payload);
        },
        updateEnrollmentStatus: (state, action) => {
            const { id, status } = action.payload;
            const enrollment = state.enrollments.find((e) => e.id === id);
            if (enrollment) enrollment.status = status;
        },
        toggleLessonProgress: (state, action) => {
            const { userId, courseId, contentId, totalLessons } = action.payload;
            const enrollment = state.enrollments.find(
                (e) => e.userId === userId && e.courseId === courseId
            );
            if (!enrollment) return;

            const done = enrollment.completedContentIds.includes(contentId);
            enrollment.completedContentIds = done
                ? enrollment.completedContentIds.filter((id) => id !== contentId)
                : [...enrollment.completedContentIds, contentId];

            enrollment.progress = totalLessons
                ? Math.round((enrollment.completedContentIds.length / totalLessons) * 100)
                : 0;
        },
        addPayment: (state, action) => {
            state.payments.unshift(action.payload);
        },
        updatePaymentStatus: (state, action) => {
            const { id, status } = action.payload;
            const payment = state.payments.find((p) => p.id === id);
            if (payment) payment.status = status;
        },
    },
});

export const {
    addToCart,
    removeFromCart,
    clearCart,
    addEnrollment,
    updateEnrollmentStatus,
    toggleLessonProgress,
    addPayment,
    updatePaymentStatus,
} = learningSlice.actions;

export default learningSlice.reducer;