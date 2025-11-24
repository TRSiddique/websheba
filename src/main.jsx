import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
 createBrowserRouter,
 RouterProvider,
} from "react-router-dom";
import Home from './components/Home.jsx';
import Navbar from './components/Navbar.jsx';
import AboutUs from './components/AboutUs.jsx';
import Services from './components/Services.jsx';
import Portfolio from './components/Portfolio.jsx';
import Process from './components/Process.jsx';
import Blog from './components/Blog.jsx';
import ContactUs from './components/ContactUs.jsx';
import Layout from './components/Layout.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout></Layout>,
    children:[

      {
        path: "/",
        element:<Home></Home>
      },
      {
        path:"/about",
        element: <AboutUs></AboutUs>
      },
      {
        path:"/services",
        element: <Services></Services>
      },
      {
        path:"/portfolio",
        element: <Portfolio></Portfolio>
      },
      {
        path:"/process",
        element:<Process></Process>
      },
      {
        path:"/blog",
        element:<Blog></Blog>
      },
      {
        path:"/contact",
        element:<ContactUs></ContactUs>
      }
    ]
  },
]);




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

