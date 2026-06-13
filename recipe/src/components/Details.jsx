import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { detailsRecipe, getReviews, deleteRecipe } from './sevices/apicall'

function Details() {
  const [recipe, setRecipe] = useState()
  const [reviews, setReviews] = useState([])
  const navigation = useNavigate()

  const { search } = useLocation()
  const queryParams = new URLSearchParams(search)
  const id = queryParams.get('id')

  async function fetchDetails() {
    try {
      let res = await detailsRecipe(id)
      setRecipe(res.data)
    } catch (error) {
      console.error("Error fetching details:", error)
    }
  }

  async function readReviews(recipeId) {
    try {
      let res = await getReviews(recipeId)
      console.log(res.data)
      setReviews(res.data)
    } catch (error) {
      console.error("Error fetching reviews:", error)
    }
  }

  async function addReview(recipeId) {
    navigation(`/add-review?id=${recipeId}`)
  }  

  async function handleDelete(recipeId) {
    if (window.confirm("Are you sure you want to delete this recipe?")) {
      try {
        await deleteRecipe(recipeId)
        navigation('/')
      } catch (error) {
        console.error("Error deleting recipe:", error)
        alert("Failed to delete recipe. Please try again.")
      }
    }
  }

  useEffect(() => {
    fetchDetails()
    if (id) {
      readReviews(id)
    }
  }, [id])

  return (
    <div className="container py-5">
      {recipe && (
        <div>
          {/* Breadcrumb Navigation / Back Button */}
          <div className="mb-4">
            <button className="btn btn-secondary shadow-sm" onClick={() => navigation('/')}>
              ← Back to Recipes
            </button>
          </div>

          <div className="row g-4">
            {/* Left Column: Image, Ingredients, Instructions */}
            <div className="col-lg-8">
              <div className="card border-0 shadow-sm mb-4">
                <div style={{ position: 'relative', overflow: 'hidden', height: "450px" }}>
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="w-100 h-100"
                    style={{ objectFit: "cover" }}
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)',
                    padding: '30px',
                    color: 'white'
                  }}>
                    <div className="mb-2 d-flex gap-2">
                      <span className="badge-pill" style={{ backgroundColor: 'rgba(255,255,255,0.25)', color: '#fff' }}>
                        {recipe.cuisine}
                      </span>
                      <span className="badge-pill badge-pill-secondary" style={{ backgroundColor: 'rgba(253, 184, 19, 0.3)', color: '#fff' }}>
                        {recipe.meal_type}
                      </span>
                    </div>
                    <h1 className="text-white fw-extrabold mb-0" style={{ fontSize: '2.5rem' }}>{recipe.name}</h1>
                  </div>
                </div>
              </div>

              {/* Ingredients Card */}
              <div className="card border-0 shadow-sm mb-4 p-4">
                <h3 className="border-bottom pb-2 mb-3 fw-bold">Ingredients</h3>
                <div style={{ whiteSpace: 'pre-line', lineHeight: '1.7', color: '#4A5568' }}>
                  {recipe.ingredients}
                </div>
              </div>

              {/* Instructions Card */}
              <div className="card border-0 shadow-sm p-4">
                <h3 className="border-bottom pb-2 mb-3 fw-bold">Instructions</h3>
                <div style={{ whiteSpace: 'pre-line', lineHeight: '1.7', color: '#4A5568' }}>
                  {recipe.instructions}
                </div>
              </div>
            </div>

            {/* Right Column: Actions and Reviews */}
            <div className="col-lg-4">
              {/* Actions Card */}
              <div className="card border-0 shadow-sm p-4 mb-4">
                <h4 className="fw-bold mb-3">Recipe Actions</h4>
                <div className="d-grid gap-2">
                  <button className="btn btn-primary" onClick={() => addReview(recipe.id)}>
                    Add Review
                  </button>
                  <button className="btn btn-secondary" onClick={() => navigation(`/edit-recipe?id=${recipe.id}`)}>
                    Edit Recipe details
                  </button>
                  <button className="btn btn-danger" onClick={() => handleDelete(recipe.id)}>
                    Delete Recipe
                  </button>
                </div>
              </div>

              {/* Reviews Card */}
              <div className="card border-0 shadow-sm p-4">
                <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
                  <h4 className="fw-bold mb-0">Community Reviews</h4>
                  <span className="badge bg-primary rounded-pill">{reviews.length}</span>
                </div>

                {reviews && reviews.length > 0 ? (
                  <div style={{ maxHeight: '400px', overflowY: 'auto', paddingRight: '5px' }}>
                    {reviews.map((review) => (
                      <div className="p-3 mb-3 bg-light rounded shadow-sm border" key={review.id} style={{ borderRadius: '12px' }}>
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <strong className="text-dark">{review.user}</strong>
                          <span className="text-warning">
                            {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                          </span>
                        </div>
                        <p className="mb-0 text-muted small" style={{ fontStyle: 'italic' }}>
                          "{review.comment}"
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 text-muted">
                    <p className="mb-0">No reviews yet.</p>
                    <small>Be the first to review this recipe!</small>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Details