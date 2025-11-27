import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";

import HomePage from "./pages/HomePage";
import MoodPage from "./pages/MoodPage";
import ChatPage from "./pages/ChatPage";
import AntiStressPage from "./pages/AntiStressPage";
import StatsPage from "./pages/StatsPage";

export default function App() {
  return (
    <div>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/mood" element={<MoodPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/antistress" element={<AntiStressPage />} />
        <Route path="/stats" element={<StatsPage />} />
      </Routes>
    </div>
  );
}
