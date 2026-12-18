import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import RegisterPage from './pages/register/index.tsx'
import Products from './pages/products/index.tsx';
import State from './pages/state/index.tsx'
import RefPage from './pages/ref/index.tsx';
import SideEffectPage from './pages/side-effect/index.tsx';
import { createBrowserRouter, RouterProvider } from 'react-router'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />
  },
  {
    path: '/register',
    element: <RegisterPage />
  },
  {
    path: '/products',
    element: <Products />
  },
  {
    path: '/state',
    element: <State />
  },
  {
    path: '/ref',
    element: <RefPage />
  },
  {
    path: '/side-effect',
    element: <SideEffectPage />
  }
])

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router}/>
)
