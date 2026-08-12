import { Link } from 'react-router-dom';
import { coverPalette } from '../../utils/format';

export default function PlayZoneCard({ game }) {
  const [c1, c2] = coverPalette(game.title);

  return (
    <Link to={game.path} className="playzone-card">
      <div className="playzone-media" style={{ '--c1': c1, '--c2': c2 }}>
        {game.emoji}
      </div>
      <div className="playzone-body">
        <h3>{game.title}</h3>
        <p>{game.description}</p>
        <span className="btn btn-secondary" style={{ alignSelf: 'flex-start' }}>Play Now</span>
      </div>
    </Link>
  );
}
