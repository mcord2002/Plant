import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './componet/Home/Home';
import Register from './componet/Register/Register';
import Login from './componet/Login/Login';
import UserProfile from './componet/UserProfile/UserProfile';
import UpdateProfile from './componet/UpdateProfile/UpdateProfile';
import PlantCatalog from './componet/PlantCatalog/PlantCatalog';
import AdminDashboard from './componet/AdminDashboard/AdminDashboard';
import EnhancedAdminDashboard from './componet/AdminDashboard/EnhancedAdminDashboard';
import AdminLogin from './componet/AdminLogin/AdminLogin';
import AdminRegister from './componet/AdminRegister/AdminRegister';
import SellerDashboard from './componet/SellerDashboard/SellerDashboard';
import SellerLogin from './componet/SellerLogin/SellerLogin';
import AIDiagnosis from './componet/AIDiagnosis/AIDiagnosis';
import AIChatbot from './componet/AIChatbot/AIChatbot';
import SmartRecommendation from './componet/SmartRecommendation/SmartRecommendation';
import VirtualGarden from './componet/VirtualGarden/VirtualGarden';
import WeatherAlerts from './componet/WeatherAlerts/WeatherAlerts';
import UserModule from './componet/UserModule/UserModule';
import LoyaltyProgram from './componet/LoyaltyProgram/LoyaltyProgram';
import ReviewsRatings from './componet/ReviewsRatings/ReviewsRatings';
import PlantDetail from './componet/PlantDetail/PlantDetail';
import Cart from './componet/Cart/Cart';
import Checkout from './componet/Checkout/Checkout';
import OrderConfirmation from './componet/OrderConfirmation/OrderConfirmation';
import OrderTracking from './componet/OrderTracking/OrderTracking';
import BlogList from './componet/BlogList/BlogList';
import BlogDetail from './componet/BlogDetail/BlogDetail';

function App() {
  return (
    <div>
      <Routes>
        {/* Home */}
        <Route path='/' element={<Home/>}/>

        {/* User Authentication */}
        <Route path='register' element={<Register/>}/>
        <Route path='login' element={<Login/>}/>
        <Route path='userProfile' element={<UserProfile/>}/>
        <Route path='updateProfile/:id' element={<UpdateProfile/>}/>

        {/* Plant Catalog & Detail */}
        <Route path='plants' element={<PlantCatalog/>}/>
        <Route path='plants/category/:category' element={<PlantCatalog/>}/>
        <Route path='plants/search/:searchTerm' element={<PlantCatalog/>}/>
        <Route path='plant/:id' element={<PlantDetail/>}/>

        {/* Shopping Cart & Checkout */}
        <Route path='cart' element={<Cart/>}/>
        <Route path='checkout' element={<Checkout/>}/>
        <Route path='order-confirmation' element={<OrderConfirmation/>}/>
        <Route path='order-tracking/:orderId' element={<OrderTracking/>}/>

        {/* Blog */}
        <Route path='blogs' element={<BlogList/>}/>
        <Route path='blog/:id' element={<BlogDetail/>}/>

        {/* Admin Area */}
        <Route path='admin-register' element={<AdminRegister/>}/>
        <Route path='admin-login' element={<AdminLogin/>}/>
        <Route path='admin' element={<AdminDashboard/>}/>
        <Route path='admin-enhanced' element={<EnhancedAdminDashboard/>}/>

        {/* Seller Area */}
        <Route path='seller-login' element={<SellerLogin/>}/>
        <Route path='seller-dashboard' element={<SellerDashboard/>}/>

        {/* AI Disease Detection */}
        <Route path='ai-diagnosis' element={<AIDiagnosis/>}/>
        <Route path='ai-chatbot' element={<AIChatbot/>}/>
        <Route path='smart-recommendation' element={<SmartRecommendation/>}/>
        <Route path='virtual-garden' element={<VirtualGarden/>}/>
        <Route path='weather-alerts' element={<WeatherAlerts/>}/>
        <Route path='user-module' element={<UserModule/>}/>
        <Route path='loyalty-program' element={<LoyaltyProgram/>}/>
        <Route path='reviews-ratings' element={<ReviewsRatings/>}/>
      </Routes>
    </div>
  );
}

export default App;
