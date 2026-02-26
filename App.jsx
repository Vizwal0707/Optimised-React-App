
import React, { Suspense, lazy } from 'react'
import { Routes, Route, Link } from 'react-router-dom'

const Home = lazy(() => import('./pages/Home'))
const Products = lazy(() => import('./pages/Products'))

export default function App() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> | <Link to="/products">Products</Link>
      </nav>

      <Suspense fallback={<p>Loading...</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
        </Routes>
      </Suspense>
    </div>
  )
}
