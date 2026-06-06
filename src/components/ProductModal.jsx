export default function ProductModal({
  product,
  selectedSize,
  setSelectedSize,
  selectedColor,
  setSelectedColor,
  addToCart,
  close,
  getPriceForSelection, // новая пропса
}) {
  const price = getPriceForSelection(product);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-zinc-950 border border-zinc-800 w-full max-w-2xl rounded-3xl overflow-hidden">
        <button
          onClick={close}
          className="absolute right-4 top-4 z-10 h-10 w-10 rounded-full bg-black/60 text-white"
        >
          ✕
        </button>

        <div className="grid md:grid-cols-2">
          {/* Картинка */}
          <div className="bg-black">
            <img
              src={product.image}
              alt={product.name}
              onError={e => { e.target.src = '/placeholder.jpg' }}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Информация */}
          <div className="p-6">
            <h2 className="text-3xl font-semibold">{product.name}</h2>

            {/* Динамическая цена */}
            <p className="text-yellow-500 text-2xl mt-3">
              {new Intl.NumberFormat('ru-RU').format(price)} ₽
            </p>

            <p className="text-zinc-400 mt-4 leading-relaxed">
              Премиальное ритуальное изделие
            </p>

            {/* Выбор размера */}
            <div className="mt-6">
              <p className="text-sm text-zinc-500 mb-2">Размер</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes?.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-xl border transition ${
                      selectedSize === size
                        ? 'bg-yellow-500 text-black border-yellow-500'
                        : 'border-zinc-700'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Выбор цвета */}
            <div className="mt-6">
              <p className="text-sm text-zinc-500 mb-2">Цвет</p>
              <div className="flex flex-wrap gap-2">
                {product.colors?.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-xl border transition ${
                      selectedColor === color
                        ? 'bg-white text-black border-white'
                        : 'border-zinc-700'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Предупреждение */}
            {(!selectedSize || !selectedColor) && (
              <p className="text-red-500 text-sm mt-4">
                Выберите размер и цвет
              </p>
            )}

            {/* Добавить в корзину */}
            <button
              disabled={!selectedSize || !selectedColor}
              onClick={() => addToCart(product)}
              className={`w-full mt-8 py-4 rounded-2xl font-semibold transition ${
                selectedSize && selectedColor
                  ? 'bg-yellow-500 text-black'
                  : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
              }`}
            >
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}