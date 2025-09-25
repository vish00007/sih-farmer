import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Landingpage from './assets/Landingpage';
import Signup from './assets/signup';
import Login from './assets/Login';
import { Otp } from './assets/Otp';
import CompleteProfile from './assets/complete_profile';
import Dashboard from './assets/dashboard';

function App() {
  return (
   
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landingpage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/otp" element={<Otp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/complete-profile" element={<CompleteProfile />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </BrowserRouter>

  );
}

export default App;
