export default function Badges({ score }) {
  return (
    <div>
      <h3>Badges</h3>
      {score >= 20 && <p>Segregation Star</p>}
      {score >= 50 && <p>Compost Champion</p>}
    </div>
  );
}