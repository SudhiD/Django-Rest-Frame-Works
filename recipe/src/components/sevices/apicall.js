import api from "./axiosInstance"

export async function fetchRecipe(){
    return await api.get('http://127.0.0.1:8000/api/recipe/')
}

export async function postRecipe(data){
    let h = {'Content-type':'multipart/form-data'}
    return await api.post('http://127.0.0.1:8000/api/recipe/',data, {headers: h})
}

export async function detailsRecipe(id){
    return await api.get(`http://127.0.0.1:8000/api/recipe/${id}/`)
}

export async function editRecipe(id, data){
    let h = {'Content-type':'multipart/form-data'}
    return await api.patch(`http://127.0.0.1:8000/api/recipe/${id}/`, data, {headers: h})
}

export async function deleteRecipe(id){
    let t = localStorage.getItem("Token")
    let h = {"Authorization":`Bearer ${t}`}
    return await api.delete(`http://127.0.0.1:8000/api/recipe/${id}/`, {headers: h})
}

export async function registerUser(data){
    return await api.post('http://127.0.0.1:8000/user/register/', data)
}

export async function login(data){
    return await api.post('http://127.0.0.1:8000/user/login/', data)
}

export async function search(word){
    let p ={"q":word}
    return await api.get('http://127.0.0.1:8000/api/search/',{params:p})
}

export async function getReviews(id){
    let t = localStorage.getItem("Token")
    let h = {"Authorization":`Bearer ${t}`}
    return await api.get(`http://127.0.0.1:8000/api/readreviews/${id}/`, {headers: h})
}

export async function postReviews(review){
    let t = localStorage.getItem("Token")
    let h = {"Authorization":`Bearer ${t}`}
    return await api.post(`http://127.0.0.1:8000/api/review/`,review, {headers: h})
}

// export async function userLogout(){
//     return await api.get('http://127.0.0.1:8000/user/logout/')
// }