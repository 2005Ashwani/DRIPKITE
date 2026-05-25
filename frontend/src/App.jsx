import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { checkAuth } from "./slice/authSimpleSlice";
import { fetchCartItems } from "./slice/CartSlice";
import Payment from "./Pages/PegionBoy/Payment";

// Pages
import TailerRegister from "./Pages/Tailer/TailerRegister";
import PigeonBoyRegister from "./Pages/PegionBoy/PegionBoy";
import SimpleRegister from "./Pages/SimpleRegister";
import CustomerDashboard from "./Pages/Customer/DashboardCustomer";
import PegionBoyDashboard from "./Pages/PegionBoy/pegionBoyDashboard";
import TailerDashboard from "./Pages/Tailer/DashboardTailer";
import SimpleLogin from "./login";
import PegionBoyNotification from "./Pages/PegionBoy/PegionBoyNotification";
import PegionBoyEdit from "./Pages/PegionBoy/PegionBoyEdit";
import TailerEdit from "./Pages/Tailer/tailerEdit";
import TailerNotification from "./Pages/Tailer/tailerNotification";
import TailerPayment from "./Pages/Tailer/tailerPayment";
import GetCustomerLocation from "./Pages/Customer/GetCustomerLocation";
import Orders from "./Pages/Customer/Orders";
import CustomerNotification from "./Pages/Customer/customerNotification";
import DressDashBoard from "./Pages/Customer/DressDashBoard";
import TailorView from "./Pages/Customer/TailorView";
import CustomerAdminDashboard from "./Pages/Admin/AdminDashboard";
import AddClothDetail from "./Pages/Admin/AdminCustomer/addCloth";

// ---------- Customer----------
import CustomerRazorpay from "./Pages/Customer/customerRazorpay";
import OrderDetails from "./Pages/Customer/OrdersDetail"

// Dress
import Formal from "./Pages/Customer/Dress/Formal";
import KidsWear from "./Pages/Customer/Dress/Kids";
import Saree from "./Pages/Customer/Dress/Saree";
import School from "./Pages/Customer/Dress/School";
import Sport from "./Pages/Customer/Dress/Sport";
import WinterWear from "./Pages/Customer/Dress/WinterWear";
import Blouse from "./Pages/Customer/Dress/Blouse";
import Coat_Pant from "./Pages/Customer/Dress/Coat&Pant";
import Tshirts from "./Pages/Customer/Dress/Tshirt";
import EthnicWear from "./Pages/Customer/Dress/EthnicWear";
import Cart from "./Pages/Customer/Dress/AddToCart";
import ChangeLocation from "./Pages/Customer/ChangeLocation";
import SavedLocation from "./Pages/Customer/SaveLocaton";
import EditLocation from "./Pages/Customer/editLocation";

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, loading, user } = useSelector(
    (state) => state.simpleAuth,
  );

  const role = user?.user;

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchCartItems());
    }
  }, [dispatch, isAuthenticated]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-infinity loading-8xl"></span>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Admin  */}
        <Route
          path="/addClothDetail"
          element={
            isAuthenticated && role === "admin" ? (
              <AddClothDetail />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* // Universal Login */}
        <Route
          path="/simplelogin"
          element={
            isAuthenticated && role === "admin" ? (
              <CustomerAdminDashboard />
            ) : isAuthenticated && role === "customer" ? (
              <Navigate to="/customerDashboard" />
            ) : isAuthenticated && role === "tailor" ? (
              <Navigate to="/tailerDashboard" />
            ) : isAuthenticated && role === "pigeonBoy" ? (
              <Navigate to="/pegionBoyDashboard" />
            ) : (
              <SimpleLogin />
            )
          }
        />
        <Route
          path="/"
          element={
            isAuthenticated && role === "customer" ? (
              <Navigate to="/customerDashboard" />
            ) : isAuthenticated && role === "tailor" ? (
              <Navigate to="/tailerDashboard" />
            ) : isAuthenticated && role === "pigeonBoy" ? (
              <Navigate to="/pegionBoyDashboard" />
            ) : (
              <SimpleRegister />
            )
          }
        />
        <Route
          path="/customerDashboard"
          element={
            isAuthenticated && role === "customer" ? (
              <CustomerDashboard />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        <Route
          path="/Orders"
          element={
            isAuthenticated && role === "customer" ? (
              <Orders />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        <Route
          path="/tailorView"
          element={
            isAuthenticated && role === "customer" ? (
              <TailorView />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        <Route
          path="/DressDashBoard"
          element={
            isAuthenticated && role === "customer" ? (
              <DressDashBoard />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* customerRazorpay */}
        <Route
          path="/customerRazorpay"
          element={
            isAuthenticated && role === "customer" ? (
              <CustomerRazorpay />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />

{/* // OrderDetails After payment it added to Orders to see its details  */}
        <Route
          path="/OrderDetails"
          element={
            isAuthenticated && role === "customer" ? (
              <OrderDetails />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />



        <Route
          path="/customerNotification"
          element={
            isAuthenticated && role === "customer" ? (
              <CustomerNotification />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* Gps  */}
        <Route
          path="/customerGPS"
          element={
            isAuthenticated && role === "customer" ? (
              <GetCustomerLocation />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* Tshirt  */}
        <Route
          path="/Tshirt"
          element={
            isAuthenticated && role === "customer" ? (
              <Tshirts />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* Add Cart*/}
        <Route
          path="/Cart"
          element={
            isAuthenticated && role === "customer" ? (
              <Cart />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* change Location  */}
        <Route
          path="/ChangeLocation"
          element={
            isAuthenticated && role === "customer" ? (
              <ChangeLocation />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* Edit Location  */}
        <Route
          path="/editLocation"
          element={
            isAuthenticated && role === "customer" ? (
              <EditLocation />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        \{/* Saved  Location  */}
        <Route
          path="/SavedLocation"
          element={
            isAuthenticated && role === "customer" ? (
              <SavedLocation />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* EthnicWear  */}
        <Route
          path="/EthnicWear"
          element={
            isAuthenticated && role === "customer" ? (
              <EthnicWear />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* EthnicWear  */}
        <Route
          path="/EthnicWear"
          element={
            isAuthenticated && role === "customer" ? (
              <EthnicWear />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* Formal wear  */}
        <Route
          path="/Formal"
          element={
            isAuthenticated && role === "customer" ? (
              <Formal />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* sport wear  */}
        <Route
          path="/Sports"
          element={
            isAuthenticated && role === "customer" ? (
              <Sport />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* Formal wear  */}
        <Route
          path="/Formal"
          element={
            isAuthenticated && role === "customer" ? (
              <Formal />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* Kids wear  */}
        <Route
          path="/Kids"
          element={
            isAuthenticated && role === "customer" ? (
              <KidsWear />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* Saree  */}
        <Route
          path="/Saree"
          element={
            isAuthenticated && role === "customer" ? (
              <Saree />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* School Uniform  */}
        <Route
          path="/School"
          element={
            isAuthenticated && role === "customer" ? (
              <School />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* Sport Wear  */}
        <Route
          path="/Sport"
          element={
            isAuthenticated && role === "customer" ? (
              <Sport />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* Winter Wear  */}
        <Route
          path="/WinterWear"
          element={
            isAuthenticated && role === "customer" ? (
              <WinterWear />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* Blouse  */}
        <Route
          path="/Blouse"
          element={
            isAuthenticated && role === "customer" ? (
              <Blouse />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* Coat & Pant  */}
        <Route
          path="/Coat_Pant"
          element={
            isAuthenticated && role === "customer" ? (
              <Coat_Pant />
            ) : (
              <Navigate to="/simplelogin" />
            )
          }
        />
        {/* --- TAILOR ROUTES --- */}
        <Route
          path="/tailerRegister"
          element={
            isAuthenticated && role === "tailor" ? (
              <TailerDashboard />
            ) : (
              <SimpleLogin />
            )
          }
        />
        <Route
          path="/tailerDashboard"
          element={
            isAuthenticated && role === "tailor" ? (
              <TailerDashboard />
            ) : (
              <SimpleLogin />
            )
          }
        />
        {/* // payment route   */}
        <Route
          path="/tailerPayment"
          element={
            isAuthenticated && role === "tailor" ? (
              <TailerPayment />
            ) : (
              <SimpleLogin />
            )
          }
        />
        <Route
          path="/tailerNotification"
          element={
            isAuthenticated && role === "tailor" ? (
              <TailerNotification />
            ) : (
              <SimpleLogin />
            )
          }
        />
        <Route
          path="/tailerEdit"
          element={
            isAuthenticated && role === "tailor" ? (
              <TailerEdit />
            ) : (
              <SimpleLogin />
            )
          }
        />
        {/* --- PIGEON BOY ROUTES --- */}
        <Route
          path="/pigeonBoyRegister"
          element={
            isAuthenticated && role === "pigeonBoy" ? (
              <PigeonBoyRegister />
            ) : (
              <SimpleLogin />
            )
          }
        />
        <Route
          path="/pegionBoyDashboard"
          element={
            isAuthenticated && role === "pigeonBoy" ? (
              <PegionBoyDashboard />
            ) : (
              <SimpleLogin />
            )
          }
        />
        {/* // payment route   */}
        <Route
          path="/pegionBoyPayment"
          element={
            isAuthenticated && role === "pigeonBoy" ? (
              <Payment />
            ) : (
              <SimpleLogin />
            )
          }
        />
        <Route
          path="/pegionBoyNotification"
          element={
            isAuthenticated && role === "pigeonBoy" ? (
              <PegionBoyNotification />
            ) : (
              <SimpleLogin />
            )
          }
        />
        <Route
          path="/pegionBoyEdit"
          element={
            isAuthenticated && role === "pigeonBoy" ? (
              <PegionBoyEdit />
            ) : (
              <SimpleLogin />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
