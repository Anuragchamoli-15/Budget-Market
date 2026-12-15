import { createBrowserRouter } from "react-router-dom";

import Ragistretion from "./Component/Ragistretion-Login/Ragistretion.jsx";
import Login from "./Component/Ragistretion-Login/Login.jsx";
import App from "./App.jsx";
import Home from "./Component/Pages/Home.jsx";
import Basket from "./Component/Pages/Basket.jsx";
import WishList from "./Component/Pages/WishList.jsx"
import Profile from "./Component/Pages/Profile.jsx";
import CartHomePage from "./Component/cart/CartHomePage.jsx"
import OrderSummry from "./Component/Pages/OrderSummery.jsx";

const router = createBrowserRouter([
    {path:"/", element: <App/> ,children:[
        {index:true, element:<Home/>},
        {path:"/basket", element:<Basket/>},
        {path:"/profile", element:<Profile/>},
        {path:"/wishlist", element:<WishList/>},
        {path:"/cartHomePage/:id", element:<CartHomePage/>},
        {path:"/BudgetMarket/loginPage", element: <Login/>},
        {path:"/BudgetMarket/registerPage", element: <Ragistretion/>},
        {path:"/orderSummery", element: <OrderSummry/>}
    ]},
]) 

export default router