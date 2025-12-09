import { Navigate } from "react-router-dom";

export default function RoleRoute({children,role}){
    const auth=JSON.parse(localStorage.getItem('auth'))
    if(!auth || auth.role!==role){
        return <Navigate to='/dashboard' replace/>
    }
    return children
}