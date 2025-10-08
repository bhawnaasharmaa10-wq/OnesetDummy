import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    likes: [],
    comments: [],
    posts: [],
};

const profileSlice = createSlice({
    name: 'offlineActions',
    initialState,
    reducers: {
        addOfflineLike: (state, action) => {
            state.likes.push(action.payload);
        },
        addOfflineComment: (state, action) => {
            state.comments.push(action.payload);
        },
        addOfflinePost: (state, action) => {
            state.posts.push(action.payload);
        },
        clearOfflineActions: (state) => {
            state.likes = [];
            state.comments = [];
            state.posts = [];
        },
    },
});

export const {
    addOfflineLike,
    addOfflineComment,
    addOfflinePost,
    clearOfflineActions,
} = profileSlice.actions;

export default profileSlice.reducer;



