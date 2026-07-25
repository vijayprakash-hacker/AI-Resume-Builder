import { createBrowserRouter } from "react-router";
import Layout from "./pages/Layout";
import Landing from "./pages/Landing";
import SignInPage from "./pages/SignInPage";
import DashboardPage from "./pages/Dashboard";



const router = createBrowserRouter([
    {
        path:"/",
        element:<Layout />,
        children:[
            {
                path:"",
                index:true,
                element:<Landing />
            },
            {
                path:"/login",
                element:<SignInPage />
            },
            {
                path:"/profile",
                element:<DashboardPage />
            }
        ]
    }
])


export default router