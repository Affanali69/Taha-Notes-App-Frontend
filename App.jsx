import React from "react";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import NotesDashboard from "./pages/NotesDashboard.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

export default function App() {
  return (
    <AuthProvider>
      <div className="App">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/notes" element={<NotesDashboard />} />
            <Route path="/" element={<NotesDashboard />} />
          </Route>
          <Route path="*" element={<h2>404 Not Found</h2>} />
        </Routes>
      </div>
    </AuthProvider>
  );
}
