import { createSlice } from '@reduxjs/toolkit';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, signOut } from 'firebase/auth';

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    clearUser: (state) => {
      state.user = null;
    },
  },
});

export const { setUser, clearUser } = authSlice.actions;

export const loginWithGoogle = () => {
  return async (dispatch) => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log('Google Login Success:', result.user);
      dispatch(setUser(result.user)); // Store user in Redux
    } catch (error) {
      console.error('Google Sign-in Error:', error);
    }
  };
};

// Logout Function
export const logout = () => {
  return async (dispatch) => {
    try {
      await signOut(auth);
      dispatch(clearUser()); // Clear user from Redux
    } catch (error) {
      console.error('Logout Error:', error);
    }
  };
};

export default authSlice.reducer;
