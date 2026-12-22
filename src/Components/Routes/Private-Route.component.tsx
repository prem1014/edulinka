import React from 'react'
import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import ApiConfig from '../../Services/api.config'

const PrivateRoute = (props: any) => {
  const token = ApiConfig.getAuthToken()
  const authState = useSelector((state: any) => state.auth)
  const { roles, children } = props

  if (!token) {
    return <Navigate to="/login" />
  }
  if (roles?.includes(authState.user?.role)) {
    return <>{children}</>
  }
  return authState.user ? <Navigate to="/unauthorized" /> : null
}

export default PrivateRoute
