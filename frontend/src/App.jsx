import { Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Home from './components/pages/Home';
import Contact from './components/pages/Contact';
import About from './components/pages/About';
import SignUp from './components/pages/SignUp';
import Login from './components/pages/Login';
import ForgetPassword from './components/pages/ForgetPassword';
import ResetPassword from './components/pages/ResetPassword';
import ProfileBuyer from './components/pages/ProfileBuyer';
import ProfileSeller from './components/ProfileSeller/ProfileSeller';
import ProfileAdmin from './components/pages/ProfileAdmin';
import Payment from './components/product/payment';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header /> 
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgetpassword" element={<ForgetPassword />} />
          <Route path="/resetpassword" element={<ResetPassword />} />
          <Route path="/profile/buyer" element={<ProfileBuyer />} />
          <Route path="/profile/seller" element={<ProfileSeller />} />
          <Route path="/profile/admin" element={<ProfileAdmin />} />
          <Route path="/cart" element={<Payment />} />
        </Routes>
      </main>
      <Footer /> 
    </div>
  );
}

export default App;
