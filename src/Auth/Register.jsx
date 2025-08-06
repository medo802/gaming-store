import React, { useState } from 'react'
import './Register.css'
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import axios  from "axios"
import { Navigate, useNavigate } from 'react-router-dom'


export default function Register() {
   
  const navigate = useNavigate()
  const registerValidation = z.object({
    username: z.string().min(2, { message: "Enter a valid username (min 2 characters)" }),
    email: z.string().email({ message: "Enter a valid email" }),
    password: z.string().min(6, { message: "Password must be at least 6 characters" }),
    confirmPassword: z.string().min(6, { message: "Confirm Password must be at least 6 characters" }),
  }).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ['confirmPassword'],
  })

  const { register, handleSubmit, formState: { errors , isDirty , isValid } } = useForm({
    resolver: zodResolver(registerValidation)
  })
   

     if(localStorage.getItem('auth')){
      <Navigate to={"/"} />
     }


  const [errorMessage , setErrorMessage] = useState(null)
 async function submitHandler(data) {
      
   try{
      

     let res = await axios.post("http://localhost:3000/register" , data)
     navigate("/login?message=compleate your register ... )")
     

   }

   catch(error){
       setErrorMessage(error.response.data)
   }
    
  }

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="row border rounded-4 p-4 bg-white shadow box-area w-100" style={{ maxWidth: '500px' }}>
        <h2 className="text-center mb-4">Create an Account</h2>

        <form onSubmit={handleSubmit(submitHandler)} noValidate>
          <div className="mb-3">
            <label htmlFor="username" className="form-label">Username</label>
            <input type="text" className="form-control" id="username" {...register("username")} />
            {errors.username && <p className="text-danger mt-1">{errors.username.message}</p>}
          </div>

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

          <div className="mb-3">
            <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
            <input type="password" className="form-control" id="confirmPassword" {...register("confirmPassword")} />
            {errors.confirmPassword && <p className="text-danger mt-1">{errors.confirmPassword.message}</p>}
          </div>
           
           {errorMessage  && <div className='alert alert-danger'> {errorMessage} </div>}
          <button type="submit" className="btn btn-primary w-100 mt-2" disabled = {!isDirty && !isValid}>Register</button>

          <p className="text-center mt-3">
            Already have an account? <a href="/login">Login</a>
          </p>
        </form>
      </div>
    </div>
  )
}
