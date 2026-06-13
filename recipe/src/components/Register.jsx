import React, { useState } from 'react'
import { registerUser } from './sevices/apicall';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
    const navigate = useNavigate()
    const [user, setUser] = useState({
        username: "",
        email: "",
        first_name: "",
        last_name: "",
        password: ""
    });

    async function handleSubmit(event){
        event.preventDefault()

        try{
            let res = await registerUser(user)
            console.log(res.data)

            if(res.status === 201 || res.status === "201"){
                navigate('/login')
                alert('Registration successful! Please login.')
            }else{
                alert('Registration failed')
            }
        }catch(error){
            console.log(error)
            alert('Registration failed')
        }
    }

    return (
        <div className="auth-container py-5">
            <div className="card border-0 shadow-lg auth-card" style={{ maxWidth: '450px' }}>
                <div className="text-center mb-4">
                    <h2 className="fw-extrabold mb-1">Create Account</h2>
                    <p className="text-muted">Join the Cookbook community today</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Username</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Choose a username"
                            value={user.username}
                            onChange={(e) =>
                                setUser({ ...user, username: e.target.value })
                            }
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            className="form-control"
                            placeholder="name@example.com"
                            value={user.email}
                            onChange={(e) =>
                                setUser({ ...user, email: e.target.value })
                            }
                            required
                        />
                    </div>

                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">First Name</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="First Name"
                                value={user.first_name}
                                onChange={(e) =>
                                    setUser({ ...user, first_name: e.target.value })
                                }
                                required
                            />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Last Name</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Last Name"
                                value={user.last_name}
                                onChange={(e) =>
                                    setUser({ ...user, last_name: e.target.value })
                                }
                                required
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Choose a password"
                            value={user.password}
                            onChange={(e) =>
                                setUser({ ...user, password: e.target.value })
                            }
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary w-100">
                        Register
                    </button>
                </form>

                <div className="text-center mt-4">
                    <span className="text-muted small">Already have an account? </span>
                    <Link to="/login" className="text-primary fw-bold text-decoration-none small">
                        Sign In
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Register
