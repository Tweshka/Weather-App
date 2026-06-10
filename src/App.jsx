import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header/Header';
import HomePage from './pages/HomePage/HomePage';
import ForecastPage from './pages/ForecastPage/ForecastPage';
import AuthPage from './pages/AuthPage/AuthPage';
import ProfilePage from './pages/ProfilePage/ProfilePage';
import { useAuth } from './hooks/useAuth';
import './App.css';

function App() {
  const { user, login, register, logout } = useAuth();

  return (
    <Router>
      <div className="App">
        <Header user={user} />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/forecast" element={<ForecastPage />} />
            <Route
              path="/auth"
              element={user ? <Navigate to="/profile" /> : <AuthPage onLogin={login} onRegister={register} />}
            />
            <Route
              path="/profile"
              element={user ? <ProfilePage user={user} onLogout={logout} /> : <Navigate to="/auth" />}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;