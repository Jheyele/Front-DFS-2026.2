import { createContext, useContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({children}) => {

    const [data, setData] = useState({
        userId: localStorage.getItem("userId"),
        token: localStorage.getItem("token")
    })

    const login = (data) => {
        setData({
            userId: data.id,
            token: data.token
        })

        localStorage.setItem("userId", data.id);
        localStorage.setItem("token", data.token);
    }

    const logout = () => {
        localStorage.removeItem("userId");
        localStorage.removeItem("token");
        setData({});
    }

    return(
        <AuthContext.Provider value={{data, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext);