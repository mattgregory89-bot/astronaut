/* InfoCard component: displays a small reusable card with a title and text. */
type InfoCardProps = {
  title: string;
  text: string;
  icon: string;
};

function InfoCard({ title, text, icon }: InfoCardProps) {
  return (
    <div className="card h-100 info-card">
      <div className="card-body">
        <div className="fs-1">{icon}</div>
        <h3 className="h5 fw-bold">{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}

export default InfoCard;
