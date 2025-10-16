import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";
import CategoriesNews from "../Components/CategoriesNews/CategoriesNews";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../Pages/Login";
import Register from "../Pages/Register";

const router = createBrowserRouter([

    {
        path:'/', 
        element: <HomeLayout></HomeLayout>,
        children:[
            {
                path: '/',
                 element:<Home></Home>
                },
            {
                path: '/category/:id',
                 element:<CategoriesNews></CategoriesNews>,
                 loader: ()=> fetch('/public/news.json')
                }
        ]
    },
    
    {
        path:'/auth',
         element: <AuthLayout></AuthLayout>,
         children:[
            {
                path:'/auth/login',
                element: <Login></Login>
            },
            {
                path:'/auth/register',
                element: <Register></Register>
            }
         ]
        },
    {path:'/', element: <h2>This is Home</h2>},
    {path:'/', element: <h2>This is Home</h2>},
    {path:'/', element: <h2>This is Home</h2>},
])

export default router;