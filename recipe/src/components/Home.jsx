import { useEffect, useState } from "react"
import { fetchRecipe } from "./sevices/apicall"
import { useNavigate } from "react-router-dom"

function Home() {
  const navigate = useNavigate()
  const [recipes, setRecipes] = useState([]);

  async function fetchall() {
    let res = await fetchRecipe();
    console.log(res.data);
    setRecipes(res.data);
  }
  function rootDetails(id){
    navigate(`/details?id=${id}`)
  }
  function details(id){
    navigate(`/edit-recipe?id=${id}`)
  }



  useEffect(() => {
    fetchall()
  }, []);

  return (
    <div className="container py-5">
      {/* Hero Banner Section */}
      <div className="row mb-5 align-items-center">
        <div className="col-md-8 text-start">
          <span className="text-uppercase tracking-wider fw-bold text-primary mb-2 d-inline-block" style={{ fontSize: '0.85rem', letterSpacing: '2px' }}>
            Handcrafted Flavors
          </span>
          <h1 className="display-4 fw-extrabold mb-3" style={{ fontSize: '2.8rem', lineHeight: '1.2' }}>
            Discover Our Delicious Recipes
          </h1>
          <p className="text-muted fs-5 mb-0" style={{ maxWidth: '600px' }}>
            Explore a curated selection of gourmet recipes, review your favorite meals, and share your culinary creations with the world.
          </p>
        </div>
        <div className="col-md-4 text-md-end mt-4 mt-md-0">
          <button className="btn btn-primary shadow-sm" onClick={() => navigate('/add-recipe')}>
            + Add New Recipe
          </button>
        </div>
      </div>

      <div className="row">
        {recipes.map((recipe) => (
          <div className="col-md-4 mb-4" key={recipe.id}>
            <div className="card h-100 border-0 shadow-sm">
              <div style={{ position: 'relative', overflow: 'hidden' }}>
                <img
                  src={recipe.image}
                  className="card-img-top"
                  alt={recipe.name}
                  style={{ height: "250px", objectFit: "cover", transition: "transform 0.5s ease" }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
              </div>

              <div className="card-body d-flex flex-column p-4">
                <h5 className="card-title mb-2" style={{ fontSize: '1.25rem' }}>{recipe.name}</h5>

                <div className="mb-3 d-flex flex-wrap gap-1">
                  <span className="badge-pill">{recipe.cuisine}</span>
                  <span className="badge-pill badge-pill-secondary">{recipe.meal_type}</span>
                </div>

                <p className="text-muted small mb-4 flex-grow-1" style={{ display: '-webkit-box', WebkitLineClamp: '3', WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis', height: '4.5em', lineHeight: '1.5' }}>
                  <strong>Ingredients:</strong> {recipe.ingredients}
                </p>

                <div className="d-flex gap-2 mt-auto">
                  <button className="btn btn-primary flex-grow-1" onClick={() => rootDetails(recipe.id)}>
                    View Details
                  </button>
                  <button className="btn btn-secondary px-3" onClick={() => details(recipe.id)} title="Edit Recipe">
                    Edit
                  </button>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;