export default function Header({
  cart,
  total,
  setCartOpen,
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-900 bg-black/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-yellow-500 tracking-wide">
            MEMORIAL
          </h1>

          <p className="text-zinc-500 text-sm">
            Премиальные ритуальные
            изделия
          </p>
        </div>

        <button
          onClick={() =>
            setCartOpen(true)
          }
          className="relative border border-zinc-800 bg-zinc-950 px-6 py-3 rounded-2xl hover:border-yellow-500 transition"
        >
          🛒 {cart.length}

          <span className="ml-3 text-yellow-500">
            {new Intl.NumberFormat(
              'ru-RU'
            ).format(total)}{' '}
            ₽
          </span>
        </button>
      </div>
    </header>
  )
}