/*
  Name: Matthew Gregory
  Date: 2026
  Assignment: Final React TypeScript Project - Astronaut Dream
  Purpose: Uses React Router to navigate between four pages about wanting to become an astronaut.
*/
import { Routes, Route } from 'react-router-dom';
import NavigationBar from './components/NavigationBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Training from './pages/Training';
import Missions from './pages/Missions';
import CrewTable from './pages/CrewTable';

function App() {
  return (
    <div className="app-shell">
      <NavigationBar />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/training" element={<Training />} />
          <Route path="/missions" element={<Missions />} />
          <Route path="/crew" element={<CrewTable />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
