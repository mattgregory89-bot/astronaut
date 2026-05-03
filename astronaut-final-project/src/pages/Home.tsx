/* Home page: introduces the childhood interest and uses reusable card components. */
import HeroCard from '../components/HeroCard';
import InfoCard from '../components/InfoCard';

function Home() {
  return (
    <>
      <HeroCard
        emoji="🧑‍🚀"
        title="When I Grow Up: Astronaut"
        subtitle="When I was younger, the thing I wanted to be when I grew up was an astronaut. Space felt exciting because it involved adventure, technology, teamwork, and discovering places people had never seen before."
      />

      <div className="row g-4">
        <div className="col-md-4">
          <InfoCard title="Explore Space" icon="🌌" text="Astronauts explore planets, moons, and space stations while learning more about the universe." />
        </div>
        <div className="col-md-4">
          <InfoCard title="Use Technology" icon="🛰️" text="The job includes spacecraft, satellites, space suits, computers, and advanced tools." />
        </div>
        <div className="col-md-4">
          <InfoCard title="Work as a Crew" icon="🤝" text="Astronauts depend on teamwork, communication, and trust to complete missions safely." />
        </div>
      </div>
    </>
  );
}

export default Home;
