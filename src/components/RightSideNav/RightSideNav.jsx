import { FaGoogle } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";
import { CiTwitter } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";

import img_1 from '../../assets/images/qZone1.png'
import img_2 from '../../assets/images/qZone2.png'
import img_3 from '../../assets/images/qZone3.png'
import banner from '../../assets/images/bg.png'
const RightSideNav = () => {
  return (
    <div className="">
      <div className="space-y-2 mb-4">
        <h1 className="text-2xl font-semibold">Login With</h1>
        <div>
          <p className="flex items-center space-x-3 border-2 rounded-lg p-2">
            <span>
              <FaGoogle />
            </span>
            <span>Login with google</span>
          </p>
        </div>
        <div>
          <p className="flex items-center space-x-3 border-2 rounded-lg p-2">
            <span>
              <FaGithub />
            </span>
            <span>Login with GitHub</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RightSideNav;