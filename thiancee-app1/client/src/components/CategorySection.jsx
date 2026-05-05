import FoodCard from "./FoodCard";

function CategorySection({ category }) {
  return (
    <div className="category-section">
      <h2>{category.category}</h2>

      <div className="food-row">
        {category.items.map((item) => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default CategorySection;