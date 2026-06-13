import React, { useState } from 'react'
import { postRecipe } from './sevices/apicall';
import { useNavigate } from 'react-router-dom';

function AddRecipe() {
    const navigate = useNavigate()
    const [imagePreview, setImagePreview] = useState(null)
    const [data, setData] = useState({
        name: "",
        cuisine: "",
        meal_type: "",
        ingredients: "",
        image: "",
        instructions: "",
    });

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setData({ ...data, image: file });
            setImagePreview(URL.createObjectURL(file));
        }
    };

    async function handleSubmit(event){
        event.preventDefault()

        try {
            let res = await postRecipe(data)
            if(res.status === 201 || res.status === "201"){
                navigate('/')
            } else {
                alert('Failed to add recipe details')
            }
        } catch (error) {
            console.error(error)
            alert('Failed to add recipe details')
        }
    }

    return (
        <div className="container py-5 d-flex justify-content-center align-items-center" style={{ minHeight: 'calc(100vh - 90px)' }}>
            <div className="card border-0 shadow-lg p-5" style={{ width: "100%", maxWidth: "550px", borderRadius: "20px" }}>
                <div className="text-center mb-4">
                    <h2 className="fw-extrabold mb-1">Add New Recipe</h2>
                    <p className="text-muted">Share your culinary masterpiece with the community</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Recipe Title</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="e.g. Garlic Herb Roasted Chicken"
                            value={data.name}
                            onChange={(e) => setData({ ...data, name: e.target.value })}
                            required
                        />
                    </div>

                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Cuisine Type</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="e.g. Italian, Mexican"
                                value={data.cuisine}
                                onChange={(e) => setData({ ...data, cuisine: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Meal Type</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="e.g. Dinner, Breakfast"
                                value={data.meal_type}
                                onChange={(e) => setData({ ...data, meal_type: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Ingredients</label>
                        <textarea
                            className="form-control"
                            rows="4"
                            placeholder="List ingredients (one per line or separated by commas)..."
                            value={data.ingredients}
                            onChange={(e) => setData({ ...data, ingredients: e.target.value })}
                            required
                        ></textarea>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Instructions</label>
                        <textarea
                            className="form-control"
                            rows="4"
                            placeholder="Step by step preparation instructions..."
                            value={data.instructions}
                            onChange={(e) => setData({ ...data, instructions: e.target.value })}
                            required
                        ></textarea>
                    </div>

                    <div className="mb-4">
                        <label className="form-label">Recipe Image</label>
                        <input
                            type="file"
                            className="form-control"
                            accept="image/*"
                            onChange={handleFileChange}
                            required
                        />
                        {imagePreview && (
                            <div className="mt-3 text-center border rounded p-2 bg-light" style={{ borderRadius: "10px" }}>
                                <img
                                    src={imagePreview}
                                    alt="Preview"
                                    className="img-fluid rounded"
                                    style={{ maxHeight: "200px", objectFit: "cover" }}
                                />
                                <div className="text-muted small mt-1">Image Preview</div>
                            </div>
                        )}
                    </div>

                    <div className="d-flex gap-2 mt-4">
                        <button type="button" className="btn btn-secondary flex-grow-1" onClick={() => navigate('/')}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary flex-grow-1">
                            Create Recipe
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddRecipe
