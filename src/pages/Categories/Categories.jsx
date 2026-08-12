import { getCategories } from '../../services/categories';
import CategoryCard from '../../components/CategoryCard/CategoryCard';

const categories = getCategories();

export default function Categories() {
  return (
    <main className="wrap">
      <div className="page-head">
        <h1>Categories</h1>
        <p>Browse the full FreeToGame taxonomy — pick a genre to jump straight into a filtered list.</p>
      </div>

      <section className="section">
        <div className="cat-grid">
          {categories.map((cat) => (
            <CategoryCard key={cat.slug} category={cat} />
          ))}
        </div>
      </section>
    </main>
  );
}
