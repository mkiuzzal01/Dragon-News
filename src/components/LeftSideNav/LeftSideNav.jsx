import { useContext, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import NewsCard from "../NewsCard/NewsCard";
import { newContext } from "../Home/Home";

const LeftSideNav = () => {
    const news = useContext(newContext);
    const [catagories,setCatagories] = useState([]);
    

    useEffect(()=>{
        fetch('categories.json')
        .then(res=> res.json())
        .then(data=> setCatagories(data))
    },[])


    return <div></div>;
};

export default LeftSideNav;