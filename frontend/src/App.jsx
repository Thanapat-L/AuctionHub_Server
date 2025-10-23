// frontend/src/App.jsx
import { Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Home from './components/pages/Home';
import Contact from './components/pages/Contact';
import About from './components/pages/About';
import SignUp from './components/pages/SignUp';
import ProfileBuyer from './components/pages/ProfileBuyer';
import ProfileSeller from './components/ProfileSeller/ProfileSeller';
import ProfileAdmin from './components/ProfileAdmin/ProfileAdmin';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/profile/buyer" element={<ProfileBuyer />} />
          <Route path="/profile/seller" element={<ProfileSeller />} />
          <Route path="/profile/admin" element={<ProfileAdmin />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;