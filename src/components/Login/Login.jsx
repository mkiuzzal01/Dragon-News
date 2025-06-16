import { Link, useLocation, useNavigate } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import { useContext } from "react";
import { AuthContext } from "../Provider/AuthContextProvider";

const Login = () => {
    const {logInUser} = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogIn = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = form.get('email');
    const pass = form.get('password');

    logInUser(email,pass)
    .then(()=>{
        navigate(location?.state? location.state: '/');
    })
    .catch(error =>{
        console.error(error);
    })
  };

  return <div></div>;
};

export default Login;