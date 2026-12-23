// import React from 'react'
// import { Navigate } from 'react-router-dom'
import useAuthStore from '../../store/authStore'
// import Button from '../../components/ui/Button'
// import { useGetUsers } from '../../hook/api/useUser'

const DashboardPage = () => {
      const { user} = useAuthStore()
      // const {data: userList} = useGetUsers()
    // const isLoggedIn  = false

    // if (!isLoggedIn){
    //     return <Navigate to={"/login"} />
    // }

  return (
    <div>

        <div className='text-2xl text-blue-600'>Hi {user?.name} Welcome !!</div>

        
        
        DashboardPage </div>
  )
}

export default DashboardPage