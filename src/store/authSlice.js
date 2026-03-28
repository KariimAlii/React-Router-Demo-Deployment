import {createSlice} from "@reduxjs/toolkit";
import {jwtDecode} from "jwt-decode";

const initialToken = localStorage.getItem('token');
const initialExpiration = localStorage.getItem('expiration');
let initialClaims = null;
if(initialToken) {
    try {
        initialClaims = jwtDecode(initialToken);
    } catch {
        localStorage.removeItem('token');
        localStorage.removeItem('expiration');
    }
}

const initialState = {
    token: initialToken,
    expiration: initialExpiration,
    claims: initialClaims,
    isAuthenticated: !!initialToken,
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action) => {
            const { token, expiration } = action.payload;
            localStorage.setItem('token', token);
            localStorage.setItem('expiration', expiration);
            return {
                ...state,
                token,
                expiration,
                claims: jwtDecode(token),
                isAuthenticated: true
            }
        },
        logout: (state) => {
            localStorage.removeItem('token');
            localStorage.removeItem('expiration');
            return {
                ...state,
                token: null,
                expiration: null,
                claims: null,
                isAuthenticated: false
            }
        }
    }
})

export const {login, logout} = authSlice.actions;
export default authSlice.reducer;