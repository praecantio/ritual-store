export default function CartItem({
  item,
  increase,
  decrease,
}) {
  return (
    <div className="border border-zinc-800 bg-zinc-950 rounded-3xl p-4">
      <div className="flex gap-4">
        <img
          src={item.image}
          alt={item.name}
          className="h-24 w-24 rounded-2xl object-cover"
        />

        <div className="flex-1">
          <h3 className="text-lg font-medium">
            {item.name}
          </h3>

          <p className="text-zinc-500 text-sm mt-1">
            Размер: {item.selectedSize}
          </p>

          <p className="text-zinc-500 text-sm">
            Цвет: {item.selectedColor}
          </p>

          <p className="text-yellow-500 text-lg mt-2">
            {item.price * item.quantity} ₽
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 mt-5">
        <button
          onClick={decrease}
          className="h-10 w-10 rounded-xl border border-zinc-700"
        >
          −
        </button>

        <span>{item.quantity}</span>

        <button
          onClick={increase}
          className="h-10 w-10 rounded-xl border border-zinc-700"
        >
          +
        </button>
      </div>
    </div>
  )
}