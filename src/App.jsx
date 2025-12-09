
import './App.css'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Login from './Login'
import ProtectedRoute from './Protected'
import Dashboard from './Dashboard'
import RoleRoute from './RoleRoute'
import Admin from './Admin'
import { Navigate } from 'react-router-dom'
function App() {
 

  return (
    <>
   <BrowserRouter>
     <Routes>
       <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path='/login' element={<Login/>}/>
      <Route path='/dashboard' element={
        <ProtectedRoute>
          <Dashboard/>
        </ProtectedRoute>
      }/>
      <Route path='/admin' element={
        <RoleRoute role='admin'>
          <Admin/>
        </RoleRoute>
      }/>
     </Routes>
   
   
   </BrowserRouter>
    </>
  )
}

export default App
