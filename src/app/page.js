'use client'

import {
  useEffect,
  useMemo,
  useState,
} from 'react'

import { supabase } from '../lib/supabase'

import Header from '../components/Header'
import CategoryFilter from '../components/CategoryFilter'
import ProductGrid from '../components/ProductGrid'
import ProductModal from '../components/ProductModal'
import CartSidebar from '../components/CartSidebar'

export default function Home() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [category, setCategory] =
    useState('Все')

  const [loading, setLoading] =
    useState(true)

  const [selectedProduct, setSelectedProduct] =
    useState(null)

  const [selectedSize, setSelectedSize] =
    useState('')

  const [selectedColor, setSelectedColor] =
    useState('')

  const [cartOpen, setCartOpen] =
    useState(false)

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [sending, setSending] =
    useState(false)

  const categories = [
    'Все',
    'Оградки',
    'Кресты',
    'Столы и лавочки',
    'Цветники',
  ]

  // FILTERED
  const filtered = useMemo(() => {
    if (category === 'Все') {
      return products
    }

    return products.filter(
      p => p.category === category
    )
  }, [products, category])

  // TOTAL
  const total = useMemo(() => {
    return cart.reduce(
      (sum, item) =>
        sum + item.price * item.quantity,
      0
    )
  }, [cart])

  // LOAD
  useEffect(() => {
    loadProducts()

    const savedCart =
      localStorage.getItem('cart')

    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  // SAVE CART
  useEffect(() => {
    localStorage.setItem(
      'cart',
      JSON.stringify(cart)
    )
  }, [cart])

  // BODY LOCK
  useEffect(() => {
    document.body.style.overflow =
      selectedProduct || cartOpen
        ? 'hidden'
        : 'auto'

    return () => {
      document.body.style.overflow =
        'auto'
    }
  }, [selectedProduct, cartOpen])

  async function loadProducts() {
    try {
      const { data, error } =
        await supabase
          .from('products')
          .select('*')

      if (error) {
        console.error(error)
        return
      }

      setProducts(data || [])
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  function addToCart(item) {
    const existing = cart.find(
      p =>
        p.name === item.name &&
        p.selectedSize === selectedSize &&
        p.selectedColor === selectedColor
    )

    if (existing) {
      setCart(
        cart.map(p =>
          p === existing
            ? {
                ...p,
                quantity: p.quantity + 1,
              }
            : p
        )
      )
    } else {
      setCart([
        ...cart,
        {
          id: crypto.randomUUID(),
          name: item.name,
          image: item.image,
          price: Number(item.price),
          selectedSize,
          selectedColor,
          quantity: 1,
        },
      ])
    }

    setSelectedProduct(null)
    setSelectedSize('')
    setSelectedColor('')
    setCartOpen(true)
  }

  function increase(index) {
    const updated = [...cart]

    updated[index].quantity += 1

    setCart(updated)
  }

  function decrease(index) {
    const updated = [...cart]

    if (updated[index].quantity > 1) {
      updated[index].quantity -= 1
    } else {
      updated.splice(index, 1)
    }

    setCart(updated)
  }

  async function sendOrder() {
    if (
      !name ||
      !phone ||
      cart.length === 0
    ) {
      alert('Заполни данные')
      return
    }

    setSending(true)

    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: {
          'Content-Type':
            'application/json',
        },
        body: JSON.stringify({
          name,
          phone,
          cart,
        }),
      })

      if (!res.ok) {
        throw new Error()
      }

      alert('Заказ отправлен')

      setCart([])

      localStorage.removeItem('cart')

      setName('')
      setPhone('')
      setCartOpen(false)
    } catch (e) {
      alert('Ошибка отправки')
    } finally {
      setSending(false)
    }
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <Header
        cart={cart}
        total={total}
        setCartOpen={setCartOpen}
      />

      <CategoryFilter
        categories={categories}
        category={category}
        setCategory={setCategory}
      />

      <ProductGrid
        loading={loading}
        products={filtered}
        setSelectedProduct={
          setSelectedProduct
        }
      />

      <CartSidebar
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
        cart={cart}
        increase={increase}
        decrease={decrease}
        total={total}
        name={name}
        setName={setName}
        phone={phone}
        setPhone={setPhone}
        sending={sending}
        sendOrder={sendOrder}
      />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          selectedSize={selectedSize}
          setSelectedSize={
            setSelectedSize
          }
          selectedColor={selectedColor}
          setSelectedColor={
            setSelectedColor
          }
          addToCart={addToCart}
          close={() => {
            setSelectedProduct(null)

            setSelectedSize('')
            setSelectedColor('')
          }}
        />
      )}
    </main>
  )
}