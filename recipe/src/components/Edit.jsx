import React, { useEffect, useState } from 'react'
import { detailsRecipe, editRecipe } from './sevices/apicall';
import { useLocation, useNavigate } from 'react-router-dom';

function Edit() {
    const navigate = useNavigate();
    const [imagePreview, setImagePreview] = useState(null)
    const [data, setData] = useState({
        name: "",
        cuisine: "",
        meal_type: "",
        ingredients: "",
        image: "",
        instructions: "",
    });

    const { search } = useLocation()
    const queryParams = new URLSearchParams(search)
    const id = queryParams.get('id')    

    async function fetchDetails(){
        try {
            let res = await detailsRecipe(id)
            setData(res.data)   
            if (res.data.image) {
                setImagePreview(res.data.image)
            }
        } catch (error) {
            console.error("Error fetching recipe details:", error)
        }
    }

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setData({ ...data, image: file });
            setImagePreview(URL.createObjectURL(file));
        }
    };

    async function handleUpdate(event){
        event.preventDefault()

        const updateData = { ...data };
        if (typeof updateData.image === 'string') {
            delete updateData.image;
        }

        try {
            let res = await editRecipe(id, updateData)
            console.log(res.data)
            if(res.status === 200 || res.status === "200"){
                alert('Recipe updated successfully')
                navigate('/')
            }else{
                alert('Failed to update recipe details')
            }
        } catch (error) {
            console.error("Error updating recipe:", error)
            alert('Error updating recipe details')
        }
    }

    useEffect(()=>{
        if (id) {
            fetchDetails()
        }
    }, [id])

    return (
        <div className="container py-5 d-flex justify-content-center align-items-center" style={{ minHeight: 'calc(100vh - 90px)' }}>
            <div className="card border-0 shadow-lg p-5" style={{ width: "100%", maxWidth: "550px", borderRadius: "20px" }}>
                <div className="text-center mb-4">
                    <h2 className="fw-extrabold mb-1">Edit Recipe</h2>
                    <p className="text-muted">Modify the details of your culinary creation</p>
                </div>

                <form onSubmit={handleUpdate}>
                    <div className="mb-3">
                        <label className="form-label">Recipe Title</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Recipe Name"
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
                                placeholder="Cuisine"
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
                                placeholder="Meal Type"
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
                            placeholder="Ingredients"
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
                            placeholder="Instructions"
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
                        />
                        {imagePreview && (
                            <div className="mt-3 text-center border rounded p-2 bg-light" style={{ borderRadius: "10px" }}>
                                <img
                                    src={imagePreview}
                                    alt="Preview"
                                    className="img-fluid rounded"
                                    style={{ maxHeight: "200px", objectFit: "cover" }}
                                />
                                <div className="text-muted small mt-1">
                                    {typeof data.image === 'string' ? 'Current Recipe Image' : 'New Image Preview'}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="d-flex gap-2 mt-4">
                        <button type="button" className="btn btn-secondary flex-grow-1" onClick={() => navigate('/')}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary flex-grow-1">
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Edit
