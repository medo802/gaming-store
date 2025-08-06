import React, { useState } from 'react'
import './Register.css'
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import axios from "axios"
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [searchParam, setSearchParame] = useSearchParams()
  const [errorMessage, setErrorMessage] = useState(null)

  const loginValidation = z.object({
    email: z.string().min(3, { message: "Enter a valid email" }),
    password: z.string().min(6, { message: "Password must be at least 6 characters" }),
  })

  const { register, handleSubmit, formState: { errors, isDirty, isValid } } = useForm({
    resolver: zodResolver(loginValidation)
  })

  // Redirect if already logged in
  if (localStorage.getItem('auth')) {
    return <Navigate to="/" />
  }

  async function submitHandler(data) {
    try {
      let res = await axios.post("http://localhost:3000/login", data)
      localStorage.setItem('auth', JSON.stringify(res.data))
      setSearchParame("")
      navigate("/")
    } catch (error) {
      if (error.response && error.response.data) {
        setErrorMessage(error.response.data)
      } else {
        setErrorMessage("Something went wrong. Please try again later.")
      }
    }
  }

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="row border rounded-4 p-4 bg-white shadow box-area w-100" style={{ maxWidth: '500px' }}>
        <h2 className="text-center mb-4">Login</h2>

        {searchParam.get('message') === "compleate your register ... )" &&
          <div className='alert alert-info'> {searchParam.get('message')} </div>
        }

        <form onSubmit={handleSubmit(submitHandler)} noValidate>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input type="email" className="form-control" id="email" {...register("email")} />
            {errors.email && <p className="text-danger mt-1">{errors.email.message}</p>}
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" className="form-control" id="password" {...register("password")} />
            {errors.password && <p className="text-danger mt-1">{errors.password.message}</p>}
          </div>

          {errorMessage && <div className='alert alert-danger'>{errorMessage}</div>}

          <button type="submit" className="btn btn-primary w-100 mt-2" disabled={!isDirty || !isValid}>
            Login
          </button>

          <p className="text-center mt-3">
            Don't have an account? <a href="/register">Register</a>
          </p>
        </form>
      </div>
    </div>
  )
}
