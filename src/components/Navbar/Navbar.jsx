import { Link } from "react-router-dom";
import DefaultImg from '../../assets/images/user.png'
import { useContext } from "react";
import { AuthContext } from "../Provider/AuthContextProvider";

const Navbar = () => {
  const {user,logOutUser} = useContext(AuthContext);
  // console.log(user.email)

    const logOut = ()=>{
      logOutUser();
    }
    const navLink = <>
    <Link to='/'>Home</Link>
    <Link to='/About'>About</Link>
    <Link to='/Career'>Career</Link>
    </>

  return <div className="navbar bg-base-100"></div>;
};

export default Navbar;