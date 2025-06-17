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
  return (
    <div>
      <nav>
        <Navbar></Navbar>
      </nav>
      <div className="w-full m-auto max-w-md p-8 space-y-3 rounded-xl bg-gray-900 dark:bg-gray-50 text-gray-100 dark:text-gray-800">
        <h1 className="text-2xl font-bold text-center">Login your account</h1>
        <form onSubmit={handleLogIn} className="space-y-6">
          <div className="space-y-1 text-sm">
            <label htmlFor="email" className="block font-semibold">
              Email address
            </label>
            <input
              type="email"
              name="email"
              id="username"
              placeholder="Email"
              className="w-full px-4 py-3 rounded-md border-gray-700 dark:border-gray-300 bg-[#F3F3F3] text-gray-100 dark:text-gray-800 focus:border-violet-400 focus:dark:border-violet-600"
              required
            />
          </div>
          <div className="space-y-1 text-sm">
            <label htmlFor="password" className="block font-semibold">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Password"
              className="w-full px-4 py-3 rounded-md border-gray-700 dark:border-gray-300 bg-[#F3F3F3] text-gray-100 dark:text-gray-800 focus:border-violet-400 focus:dark:border-violet-600"
              required
            />
            <div className="flex justify-end text-xs text-gray-400 dark:text-gray-600">
              <a rel="noopener noreferrer" href="#">
                Forgot Password?
              </a>
            </div>
          </div>
          <button className="block w-full p-3 text-center rounded-sm text-gray-900 dark:text-gray-50 bg-[#403F3F]">
            LogIn
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;