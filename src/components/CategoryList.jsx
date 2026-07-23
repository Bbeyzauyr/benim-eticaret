import React from 'react';
import { ArrowRight } from 'lucide-react';

const CATEGORIES = [
  { id: 'elbise', name: 'Elbiseler', image: '/images/linen_dress.png' },
  { id: 'dis-giyim', name: 'Dış Giyim', image: '/images/trench_coat.png' },
  { id: 'triko', name: 'Triko & Örme', image: '/images/knit_sweater.png' },
  { id: 'aksesuar', name: 'Aksesuarlar', image: '/images/leather_bag.png' }
];

export default function CategoryList({ onCategorySelect }) {
  return (
    <section className="container" style={{ padding: '80px 0 20px' }}>
      <h2 className="section-title">Kategorileri Keşfet</h2>
      <div className="categories-grid fade-in">
        {CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            className="category-card"
            onClick={() => onCategorySelect(cat.id)}
          >
            <img src={cat.image} alt={cat.name} className="category-img" />
            <div className="category-overlay">
              <h3 className="category-name">{cat.name}</h3>
              <span className="category-btn">
                Keşfet <ArrowRight size={14} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
