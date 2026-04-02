import { createBrowserRouter } from "react-router";
import Home from "../Components/pages/home/Home";
import Root from "../Components/pages/Root/Root";
import Login from "../Components/pages/Login/Login";

 export const router = createBrowserRouter([
  {
    path: "/",
    element:<Root></Root>,
    children:[
      {
        index:true,
        element:<Home></Home>
      },
      {
        path: "/login",
        element:<Login></Login>
      }
      
    ]
  },
]);
