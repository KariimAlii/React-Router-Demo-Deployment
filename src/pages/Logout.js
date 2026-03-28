import {redirect} from "react-router-dom";
import store from "../store/index.js";
import {logout} from "../store/authSlice.js";

export default function logoutAction() {
    store.dispatch(logout());
    return redirect('/');
}