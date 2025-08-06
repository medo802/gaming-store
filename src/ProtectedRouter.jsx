import React from 'react'
import { Navigate } from 'react-router-dom'

function ProtectedRouter({ children }) {
  if (localStorage.getItem('auth') == null) {
    return <Navigate to="/login" />
  }

  return children
}

export default ProtectedRouter
  