import { createContext, useContext, useMemo } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';

export const AuthContext = createContext(null);
export const useAuthContext = () => useContext(AuthContext);

const RequireAuth = ({ children }) => {
  const { isAuthed } = useAuthContext();
  if (!isAuthed) return <Navigate to="/login" replace />;
  return children;
};

function App() {
  const auth = useAuth();
  const value = useMemo(
    () => ({
      ...auth,
    }),
    [auth.token, auth.user, auth.loading, auth.error]
  );

  return (
    <AuthContext.Provider value={value}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/admin"
          element={
            <RequireAuth>
              <AdminPage />
            </RequireAuth>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthContext.Provider>
  );
}

export default App;
