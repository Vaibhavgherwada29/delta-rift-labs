import { Routes, Route } from 'react-router-dom';
import AdminPanel from './pages/AdminPanel';
import Login from './pages/Login';
import SoftwareDetail from './pages/SoftwareDetail';
import UserProfile from './pages/UserProfile';
import SignUp from './pages/SignUp';
import SplashScreen from './pages/SplashScreen';
import Marketplace from './pages/Marketplace';
import News from './pages/News';
import Chat from './pages/Chat';
import Payment from './pages/Payment';

function App() {
  return (
      <Routes>
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/login" element={<Login />} />
        <Route path="/marketplace/:id" element={<SoftwareDetail />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/splash" element={<SplashScreen />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/news" element={<News />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/payment" element={<Payment />} />
      </Routes>
  );
}

export default App;
