import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { search as searchApi} from './sevices/apicall'

function Search() {
  const [recipes, setRecipes] = useState([])
  const navigate = useNavigate()
 
  const { search: queryString } = useLocation()
  const queryParams = new URLSearchParams(queryString)  
  const word = queryParams.get('word')
  
  async function searchRecipes(){
    try {
      let res = await searchApi(word)
      console.log(res.data)
      setRecipes(res.data)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    if (word) {
      searchRecipes()
    }
  }, [word])

  const getImageUrl = (imagePath) => {
    if (!imagePath) return '';
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath;
    }
    return `http://127.0.0.1:8000${imagePath}`;
  }

  return (
    <div className="container py-5">
      <div className="mb-5 d-flex align-items-center justify-content-between">
        <div>
          <span className="text-uppercase tracking-wider fw-bold text-primary mb-2 d-inline-block" style={{ fontSize: '0.85rem', letterSpacing: '2px' }}>
            Search Results
          </span>
          <h1 className="fw-extrabold mb-1" style={{ fontSize: '2.5rem' }}>Showing results for "{word}"</h1>
        </div>
        <button className="btn btn-secondary shadow-sm" onClick={() => navigate('/')}>
          ← Back to Home
        </button>
      </div>

      {recipes.length > 0 ? (
        <div className="row">
          {recipes.map((recipe) => (
            <div className="col-md-4 mb-4" key={recipe.id}>
              <div className="card h-100 border-0 shadow-sm">
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                  <img
                    src={getImageUrl(recipe.image)}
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
                    <button className="btn btn-primary flex-grow-1" onClick={() => navigate(`/details?id=${recipe.id}`)}>
                      View Details
                    </button>
                    <button className="btn btn-secondary px-3" onClick={() => navigate(`/edit-recipe?id=${recipe.id}`)} title="Edit Recipe">
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-5">
          <h3 className="text-muted mb-2">No Recipes Found</h3>
          <p className="text-muted">Try searching for other ingredients or cuisines.</p>
        </div>
      )}
    </div>
  )
}

export default Search