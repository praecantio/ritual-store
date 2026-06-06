import CartItem from './CartItem'

export default function CartSidebar({
  cartOpen,
  setCartOpen,
  cart,
  increase,
  decrease,
  total,
  name,
  setName,
  phone,
  setPhone,
  sending,
  sendOrder,
}) {
  return (
    <div
      className={`fixed inset-0 z-50 transition ${
        cartOpen
          ? 'pointer-events-auto'
          : 'pointer-events-none'
      }`}
    >
      <div
        onClick={() =>
          setCartOpen(false)
        }
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition duration-300 ${
          cartOpen
            ? 'opacity-100'
            : 'opacity-0'
        }`}
      />

      <div
        className={`absolute right-0 top-0 h-full w-full max-w-md bg-black border-l border-zinc-800 transform transition duration-300 overflow-y-auto ${
          cartOpen
            ? 'translate-x-0'
            : 'translate-x-full'
        }`}
      >
        <div className="sticky top-0 bg-black border-b border-zinc-800 p-6 flex justify-between items-center">
          <h2 className="text-2xl text-yellow-500 font-semibold">
            Корзина
          </h2>

          <button
            onClick={() =>
              setCartOpen(false)
            }
            className="h-10 w-10 rounded-full bg-zinc-900 hover:bg-zinc-800 transition"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-4">
          {cart.length === 0 && (
            <div className="text-zinc-500">
              Корзина пуста
            </div>
          )}

          {cart.map((item, index) => (
            <CartItem
              key={item.id}
              item={item}
              increase={() =>
                increase(index)
              }
              decrease={() =>
                decrease(index)
              }
            />
          ))}
        </div>

        <div className="border-t border-zinc-800 p-6">
          <div className="flex justify-between text-xl mb-5">
            <span className="text-zinc-400">
              Итого
            </span>

            <span className="text-yellow-500 font-semibold">
              {new Intl.NumberFormat(
                'ru-RU'
              ).format(total)} ₽
            </span>
          </div>

          <div className="space-y-3">
            <input
              value={name}
              onChange={e =>
                setName(
                  e.target.value
                )
              }
              placeholder="Ваше имя"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl p-4 outline-none focus:border-yellow-500"
            />

            <input
              value={phone}
              onChange={e =>
                setPhone(
                  e.target.value
                )
              }
              placeholder="Телефон"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl p-4 outline-none focus:border-yellow-500"
            />
          </div>

          <button
            disabled={sending}
            onClick={sendOrder}
            className={`w-full mt-5 py-4 rounded-2xl font-semibold transition ${
              sending
                ? 'bg-zinc-800 text-zinc-500'
                : 'bg-yellow-500 text-black'
            }`}
          >
            {sending
              ? 'Отправка...'
              : 'Оформить заказ'}
          </button>
        </div>
      </div>
    </div>
  )
}