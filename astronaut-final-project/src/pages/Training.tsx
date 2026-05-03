/* Training page: displays stored array data in list form. */
import HeroCard from '../components/HeroCard';
import { trainingSteps } from '../data';

function Training() {
  return (
    <>
      <HeroCard emoji="🏋️" title="Astronaut Training" subtitle="Astronauts train for years so they are ready for the physical, mental, and technical challenges of space travel." />

      <div className="list-group shadow-sm">
        {trainingSteps.map((step) => (
          <div className="list-group-item list-group-item-action" key={step.id}>
            <h2 className="h5 fw-bold">{step.title}</h2>
            <p className="mb-0">{step.description}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Training;
