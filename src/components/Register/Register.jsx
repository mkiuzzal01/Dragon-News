import { Link } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import { useContext } from "react";
import { AuthContext } from "../Provider/AuthContextProvider";

const Register = () => {
    const {createUser} = useContext(AuthContext);
  const handleRegister = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get('name');
    const email = form.get('email');
    const pass = form.get('password');
    const accept = form.get('accept');

    createUser(email,pass,name,accept)
    .then(result=>{
        console.log(result)
    })
    .catch(error=>{
        console.error(error);
    })
  };

  return <div></div>;
};

export default Register;