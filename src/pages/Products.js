import { useSearchParams } from "react-router-dom";

function Products() {
  const [params] = useSearchParams();

  const category = params.get("category");

  return (
    <div className="container">
      <h2>
        Products:
        {category}
      </h2>
    </div>
  );
}

export default Products;
