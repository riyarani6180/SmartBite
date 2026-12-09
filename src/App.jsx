
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import FoodDiscovery from "./pages/FoodDiscovery";
import GroupFeast from "./pages/GroupFeast";
import BudgetPlanner from "./pages/BudgetPlanner";
import Chatbot from "./components/Chatbot";
import Login from "./pages/Login";
import Recommendations from "./pages/Recommendations";
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Chatbot />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/discover" element={<FoodDiscovery />} />
        <Route path="/group-feast" element={<GroupFeast />} />
        <Route path="/budget" element={<BudgetPlanner />} />
        <Route path="/login" element={<Login />} />
        <Route path="/recommendations" element={<Recommendations />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
