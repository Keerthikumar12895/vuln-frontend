import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Search from "./pages/Search";
import Details from "./pages/Details";
import { AuthProvider } from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";
import Layout from "./components/layout/Layout";
import { ThemeProvider } from "./components/context/ThemeContext";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ThemeProvider>

          <Routes>

            <Route path="/" element={<Login />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Dashboard />
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* ✅ FIXED SEARCH ROUTE */}
            <Route
              path="/search"
              element={
                <ProtectedRoute>
                  <Layout>
                      <Search/>
                  </Layout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/details/:cveId"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Details />
                  </Layout>
                </ProtectedRoute>
              }
            />

          </Routes>

        </ThemeProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;