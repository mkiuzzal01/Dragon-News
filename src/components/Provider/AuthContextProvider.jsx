import { createContext, useEffect, useState } from "react";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import auth from "../../firebase/firebase.config";
import PropTypes from 'prop-types';

export const AuthContext = createContext(null);

const AuthContextProvider = ({children}) => {
    const [user,setUser] = useState(null);
    const [loading,setLoading] = useState(true);

    const createUser = (email,pass,name,accept)=>{
        setLoading(true);
        return createUserWithEmailAndPassword(auth,email,pass,name,accept);
    }
    const logInUser = (email,pass)=>{
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, pass)
    }
    const logOutUser = ()=>{
        setLoading(true);
        return signOut(auth);
    }

    return <AuthContext.Provider value={{ user, createUser, logInUser, logOutUser, loading }}>{children}</AuthContext.Provider>;
};

export default AuthContextProvider;