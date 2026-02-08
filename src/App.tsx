// Screenshot reference: /mnt/data/23963bc6-aad0-4f2e-902b-5ec2d28094a6.png
// Student-style compact React e-commerce single-file app
// Drop this file into src/App.jsx of a Vite or CRA project.

import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'

// Small, compact, redundancy-free components like a student would write
function Header() {
  return (
    <header className="p-4 border-b flex justify-between items-center">
      <h1 className="text-xl font-semibold">UniShop</h1>
      <nav className="space-x-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/products" className="hover:underline">Products</Link>
        <Link to="/about" className="hover:underline">About</Link>
        <Link to="/contact" className="hover:underline">Contact</Link>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer className="p-4 border-t text-sm text-center">Made by a CS student • Demo project</footer>
  )
}

function Home() {
  return (
    <main className="p-6">
      <h2 className="text-2xl mb-3">Welcome to UniShop</h2>
      <p className="mb-4">A compact demo e-commerce site that fetches product data from dummyjson.</p>
      <Link to="/products" className="inline-block p-2 border rounded">Browse Products</Link>
    </main>
  )
}

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    fetch('https://dummyjson.com/products')
      .then(r => r.json())
      .then(data => {
        setProducts(data.products || [])
      })
      .catch(err => setError(err.message || 'Failed to load'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="p-6">Loading products...</div>
  if (error) return <div className="p-6 text-red-600">Error: {error}</div>

  return (
    <main className="p-6">
      <h2 className="text-2xl mb-4">Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map(p => (
          <article key={p.id} className="p-3 border rounded">
            <img src={p.thumbnail || p.images?.[0]} alt={p.title} className="h-40 w-full object-cover mb-2" />
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-sm">${p.price} • {p.brand}</p>
            <div className="mt-2 flex justify-between items-center">
              <Link to={`/products/${p.id}`} className="text-sm underline">Details</Link>
              <AddToCartButton product={p} />
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}

function AddToCartButton({ product }) {
  const [adding, setAdding] = useState(false)
  function add() {
    setAdding(true)
    // Simulate a POST to an API (dummyjson supports POST endpoints for demo)
    fetch('https://dummyjson.com/carts/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: 1, products: [{ id: product.id, quantity: 1 }] })
    }).finally(() => setAdding(false))
  }
  return (
    <button onClick={add} className="px-2 py-1 border rounded text-sm" disabled={adding}>
      {adding ? 'Adding...' : 'Add'}
    </button>
  )
}

function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    fetch(`https://dummyjson.com/products/${id}`)
      .then(r => {
        if (!r.ok) throw new Error('Not found')
        return r.json()
      })
      .then(setProduct)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="p-6">Loading...</div>
  if (error) return <div className="p-6 text-red-600">{error}</div>
  if (!product) return <div className="p-6">No product found</div>

  return (
    <main className="p-6">
      <div className="md:flex gap-6">
        <img src={product.thumbnail || product.images?.[0]} alt={product.title} className="w-full md:w-1/3 h-72 object-cover rounded" />
        <div>
          <h2 className="text-2xl">{product.title}</h2>
          <p className="text-sm text-gray-600 mb-2">{product.brand} • {product.category}</p>
          <p className="mb-4">{product.description}</p>
          <p className="font-semibold text-lg mb-4">${product.price}</p>
          <AddToCartButton product={product} />
        </div>
      </div>
    </main>
  )
}

function About() {
  return (
    <main className="p-6">
      <h2 className="text-2xl mb-2">About</h2>
      <p>This is a simple student project demonstrating React, hooks, router and API calls.</p>
    </main>
  )
}

function Contact() {
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  const [sending, setSending] = useState(false)
  const navigate = useNavigate()

  function submit(e) {
    e.preventDefault()
    setSending(true)
    // Demo POST request — we just simulate contact submission
    fetch('https://dummyjson.com/comments/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ body: msg, user: name })
    })
      .then(r => r.json())
      .then(() => navigate('/'))
      .finally(() => setSending(false))
  }

  return (
    <main className="p-6">
      <h2 className="text-2xl mb-4">Contact Us</h2>
      <form onSubmit={submit} className="max-w-md">
        <label className="block mb-2">Name
          <input value={name} onChange={e => setName(e.target.value)} className="block w-full border p-2 mt-1" required /></label>
        <label className="block mb-2">Message
          <textarea value={msg} onChange={e => setMsg(e.target.value)} className="block w-full border p-2 mt-1" required /></label>
        <button className="px-4 py-2 border rounded" disabled={sending}>{sending ? 'Sending...' : 'Send'}</button>
      </form>
    </main>
  )
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<main className="p-6">Page not found</main>} />
        </Routes>
        <div className="mt-auto">
          <Footer />
        </div>
      </div>
    </Router>
  )
}
