
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createHashRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout/Layout'
import Home from './Home/Home'
import About from './About/About'
import Contact from './Contact/Contact'
import ErrorPage from './ErrorPage/ErrorPage'
import Portfolio from './Portfolio/Portfolio'


function App() {
  


  const router = createHashRouter( [
    {path:'/',element:<Layout/>, children:[
      {index : true , element:<Home/>},
      {path:'about',element:<About/>},
      {path:'portfolio',element:<Portfolio/>},
      {path:'contact',element:<Contact/>},
      {path:'*',element:<ErrorPage/>},
    ]}
  ])

  return (
    <>
      <RouterProvider router={router}></RouterProvider>
   
    </>
  )
}

export default App
