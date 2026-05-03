/* NavigationBar component: creates links to each page using React Router. */
import { Link, NavLink } from 'react-router-dom';

function NavigationBar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-info sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">🚀 Astronaut Dream</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navMenu">
          <div className="navbar-nav ms-auto">
            <NavLink className="nav-link" to="/">Home</NavLink>
            <NavLink className="nav-link" to="/training">Training</NavLink>
            <NavLink className="nav-link" to="/missions">Missions</NavLink>
            <NavLink className="nav-link" to="/crew">Crew Table</NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavigationBar;
