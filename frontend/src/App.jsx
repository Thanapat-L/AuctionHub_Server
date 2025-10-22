import { Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Home from './components/pages/Home';
import Contact from './components/pages/Contact';
import About from './components/pages/About';
import SignUp from './components/pages/SignUp';
import Login from './components/pages/Login';
import ProfileBuyer from './components/pages/ProfileBuyer';
import ProfileSeller from './components/pages/ProfileSeller';
import ProfileAdmin from './components/pages/ProfileAdmin';
import UserDashboard from './components/pages/UserDashboard';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header /> {/* Always visible */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile/buyer" element={<ProfileBuyer />} />
          <Route path="/profile/seller" element={<ProfileSeller />} />
          <Route path="/profile/admin" element={<ProfileAdmin />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
        </Routes>
      </main>
      <Footer /> {/* Always visible */}
    </div>
  );
}

export default App;
