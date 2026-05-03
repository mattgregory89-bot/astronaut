/* Missions page: displays mission data from a temporary array in paragraph/card form. */
import HeroCard from '../components/HeroCard';
import { missionData } from '../data';

function Missions() {
  return (
    <>
      <HeroCard emoji="🚀" title="Dream Space Missions" subtitle="These are sample missions I created for the project to show stored data being displayed in the application." />

      <div className="row g-4">
        {missionData.map((mission) => (
          <div className="col-md-4" key={mission.id}>
            <div className="card mission-card h-100 shadow-sm">
              <div className="card-body">
                <h2 className="h5 fw-bold">{mission.name}</h2>
                <p><strong>Destination:</strong> {mission.destination}</p>
                <p><strong>Goal:</strong> {mission.goal}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Missions;
