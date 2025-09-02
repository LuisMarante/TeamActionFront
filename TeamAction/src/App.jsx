import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import LandingPage from './pages/LandingPage';
import CreateClubPage from './pages/CreateClubPage';
import CreateTeamPage from './pages/CreateTeamPage';
import CreateAthletePage from './pages/CreateAthletePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/landingPage" element={<LandingPage />} />
        <Route path="/create-club" element={<CreateClubPage />} />
        <Route path="/create-team" element={<CreateTeamPage />} />
        <Route path="/create-athlete" element={<CreateAthletePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;