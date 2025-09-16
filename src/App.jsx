import React from 'react'
import Home from './components/Home'
import { Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'

const App = () => {
  return (
    
<>
<Routes>
  <Route path='/' element={<Home/>}/>
  </Routes>
   <ToastContainer/>
   </>
 
  )
}

export default App