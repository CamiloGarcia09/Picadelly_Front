import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { User } from '../../../interfaces';

export interface UserState {
    user: User | null;
    token: string | null;
}

const initialState: UserState = {
    user: null,
    token: null,
};

export const userAuthSlice = createSlice({
    name: 'authUser',
    initialState,
    reducers: {
        setAccessToken: (state, action: PayloadAction<string>) => {
            console.log("Setting access token in authSlice");
            state.token = action.payload;
        },
        setUser: (state, action: PayloadAction<User>) => {
            console.log("Setting user in authSlice");
            state.user = action.payload;
        },
        clearSession: (state) => {
            console.log("Clearing session in authSlice");
            state.token = null;
            state.user = null;
        }
    },
});

export const {
    setAccessToken,
    setUser,
    clearSession
} = userAuthSlice.actions;

export default userAuthSlice.reducer;
