/* HeroCard component: reusable banner section for page titles and descriptions. */
type HeroCardProps = {
  title: string;
  subtitle: string;
  emoji: string;
};

function HeroCard({ title, subtitle, emoji }: HeroCardProps) {
  return (
    <section className="hero-card text-center p-5 rounded-4 shadow-lg mb-4">
      <div className="display-1 mb-2">{emoji}</div>
      <h1 className="fw-bold">{title}</h1>
      <p className="lead mx-auto">{subtitle}</p>
    </section>
  );
}

export default HeroCard;
