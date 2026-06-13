import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { postReviews } from './sevices/apicall'

function AddReview() {
  const navigation = useNavigate()
  const [review, setReview] = useState({
    recipe: '',
    rating: '',
    comment: ''
  })

  const { search } = useLocation()
  const queryParams = new URLSearchParams(search)
  const id = queryParams.get('id')  

  async function handleSubmit(e) {
    e.preventDefault()
    
    const reviewData = {
        ...review,
        recipe: parseInt(id)
    }

    console.log(reviewData)

    try {
        let res = await postReviews(reviewData)
        console.log(res.data)
        if (res.status === 200 || res.status === 201 || res.status === "200" || res.status === "201") {
            alert('Review submitted successfully')
            navigation(`/details?id=${id}`)
        } else {
            alert('Failed to submit review')
        }
    } catch (error) {
        console.error("Error submitting review:", error.response?.data)
        console.error(error)
        alert('Failed to submit review. Please try again.')
    }
  }

  return (
    <div className="container py-5 d-flex justify-content-center align-items-center" style={{ minHeight: 'calc(100vh - 90px)' }}>
      <div className="card border-0 shadow-lg p-5" style={{ width: "100%", maxWidth: "500px", borderRadius: "20px" }}>
        <div className="text-center mb-4">
          <h2 className="fw-extrabold mb-1">Add Community Review</h2>
          <p className="text-muted">Share your cooking experience and feedback</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Rating */}
          <div className="mb-3">
            <label className="form-label">Rating</label>
            <select
              className="form-select"
              name="rating"
              value={review.rating}
              onChange={(e) => setReview({ ...review, rating: e.target.value })}
              required
            >
              <option value="">Select Rating</option>
              <option value="1">⭐ 1 Star</option>
              <option value="2">⭐⭐ 2 Stars</option>
              <option value="3">⭐⭐⭐ 3 Stars</option>
              <option value="4">⭐⭐⭐⭐ 4 Stars</option>
              <option value="5">⭐⭐⭐⭐⭐ 5 Stars</option>
            </select>
          </div>

          {/* Comment */}
          <div className="mb-4">
            <label className="form-label">Review Comment</label>
            <textarea
              className="form-control"
              rows="4"
              name="comment"
              value={review.comment}
              onChange={(e) => setReview({ ...review, comment: e.target.value })}
              placeholder="What did you think of the recipe? Did you make any alterations?"
              required
            ></textarea>
          </div>

          <div className="d-flex gap-2">
            <button type="button" className="btn btn-secondary flex-grow-1" onClick={() => navigation(`/details?id=${id}`)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary flex-grow-1">
              Submit Review
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddReview
