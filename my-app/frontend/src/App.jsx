import { Routes, Route } from "react-router-dom";
import Verify from "./Verify";
import AdminLogin from "./AdminLogin";
import AdminDashboard from "./AdminDashboard";
import Login from "./Login";
import Signup from "./Signup";

function App() {
  return (
    <Routes>
      
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/verify" element={<Verify />} />
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;
