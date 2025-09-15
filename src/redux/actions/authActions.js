import axios from 'axios';
import { LOGIN_FAILURE, LOGIN_REQUEST, LOGIN_SUCCESS, LOGOUT, SAVE_PROFILE } from "./actionTypes";
import { toast } from "react-toastify";

const HARD_CODED_URL = "https://todo-list-service-oh3x.onrender.com";

// Login action
export const postLoginData = (email, password) => async (dispatch) => {
  try {
    dispatch({ type: LOGIN_REQUEST });
    const response = await axios.post(`${HARD_CODED_URL}/api/auth/login`, { email, password });
    dispatch({
      type: LOGIN_SUCCESS,
      payload: response.data,
    });
    localStorage.setItem('token', response.data.token);
    toast.success(response.data.msg);
  } catch (error) {
    const msg = error.response?.data?.msg || error.message;
    dispatch({
      type: LOGIN_FAILURE,
      payload: { msg },
    });
    toast.error(msg);
  }
};

export const saveProfile = (token) => async (dispatch) => {
  try {
    const { data } = await axios.get(`${HARD_CODED_URL}/profile`, {
      headers: { Authorization: token },
    });
    dispatch({
      type: SAVE_PROFILE,
      payload: { user: data.user, token },
    });
  } catch (error) {
    // Handle error
  }
};

export const logout = () => (dispatch) => {
  localStorage.removeItem('token');
  dispatch({ type: LOGOUT });
  document.location.href = '/';
};

// Signup action
export const signup = (userData) => async (dispatch) => {
  try {
    const response = await axios.post(`${HARD_CODED_URL}/auth/signup`, userData);
    // Handle success (e.g., dispatch an action or redirect)
  } catch (error) {
    // Handle error
  }
};