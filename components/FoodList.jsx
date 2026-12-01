import plates from "../data/plates.json";
import Plate from "./Plate";

export default function FoodList() {
  return (
    <section
      aria-label="Menu items"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {plates.map((plate, index) => (
        <Plate
          key={`${plate.title}-${index}`}
          title={plate.title}
          description={plate.description}
          category={plate.category}
          image={plate.image}
        />
      ))}
    </section>
  );
}