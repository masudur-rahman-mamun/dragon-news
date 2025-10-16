import React, { createContext } from 'react';
const AuthContext = createContext()
const AuthProvider = ({children}) => {

  
    return <AuthContext></AuthContext>
};

export default AuthProvider;