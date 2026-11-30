import { createSlice } from "@reduxjs/toolkit";

export const postSlice = createSlice({
  name: "posts",
  initialState: {
    posts: [
      {
        postId: "P001",
        caption: "Hello, Gaurav!",
        likes: 21,
        user: {
          userId: "u123",
          name: "john Doe",
        },
      },
      {
        postId: "P002",
        caption: "Hey, Gaurav!",
        likes: 27,
        user: {
          userId: "u123",
          name: "john Doe",
        },
      },
    ],
  },
  reducers: {
    likeButtonPress: (state, action) => {
        const postIndex = state.posts.findIndex((post) => post.postId === action.payload);
        state.posts[postIndex].likes = state.posts[postIndex].likes + 1
    }
  }
});
export const {likeButtonPress} = postSlice.actions
export default postSlice.reducer; 
