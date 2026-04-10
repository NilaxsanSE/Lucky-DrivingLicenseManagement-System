// SessionService.js

// Keys used in localStorage
const TOKEN_KEY = 'jwtToken';
const USER_KEY = 'userData';

// Save JWT token to localStorage
export const saveToken = (token) => {
    localStorage.setItem(TOKEN_KEY, token);
};

// Retrieve JWT token from localStorage
export const getToken = () => {
    return localStorage.getItem(TOKEN_KEY);
};

// Save user JSON (as string) to localStorage
export const saveUser = (user) => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
};

// Retrieve user JSON (parsed) from localStorage
export const getUser = () => {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
};

// Clear localStorage
export const clearSession = () => {
    localStorage.clear();
};

export const setSession = (data) => {
    clearSession();
    const token = data['token'];
    const user = data['user'];
    saveToken(token);
    saveUser(user);
};


// Check if user is signed in
export const isSignedIn = () => {
    const token = getToken();
    return !!token;
};

