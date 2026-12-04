import Homepage  from './auth/homepage'
import Login from './auth/Login'
import Register from './auth/register'
import Dashboard from './auth/dashboard'
import { createHashRouter, RouterProvider } from 'react-router-dom'

const router = createHashRouter(
    [
      
      {
        path: '/login',
        element: <Login
        onSubmit={(login) =>{
          console.log("Logs In as: ", login.email, login.role)
        }}/>
      },
      {
        path:'/',
        element: <Homepage/>
      },
      {
        path: '/dashboard',
        element: <Dashboard/>
      },
      {
        path:'/register',
        element:<Register
        onSubmit={(Register)=>{
          console.log("User Registered: ", Register.email, Register.role)
        }}/>
      }
    ]
  )
export default function App() {
    return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}