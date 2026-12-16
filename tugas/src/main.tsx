import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import AboutUs from './pages/about-us/about-us.tsx'
import Products from './pages/products/products.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />
  },
  {
    path: 'about-us',
    element: <AboutUs />
  },
  {
    path: 'products',
    element: <Products />
  }
])

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router}/>
)