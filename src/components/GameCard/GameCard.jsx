import { Link } from 'react-router-dom';
import WishlistButton from '../WishlistButton/WishlistButton';
import { platformTags } from '../../utils/format';
import styles from './GameCard.module.css';

export default function GameCard({ game }) {
  const tags = platformTags(game.platform);

  return (
    <article className={styles.gameCard}>
      <Link to={`/game/${game.id}`} style={{ display: 'contents' }}>
        <div className={styles.gameCover}>
          {game.thumbnail && (
            <img src={game.thumbnail} alt={game.title} loading="lazy" />
          )}
          <WishlistButton game={game} />
          {tags.length > 0 && (
            <div className={styles.platformTags}>
              {tags.map((tag) => (
                <span className={styles.tag} key={tag}>{tag}</span>
              ))}
            </div>
          )}
        </div>
        <div className={styles.gameMeta}>
          <div className={styles.gameGenreRow}>
            <span className={styles.genre}>{game.genre}</span>
          </div>
          <span className={styles.gameTitle}>{game.title}</span>
        </div>
      </Link>
    </article>
  );
}