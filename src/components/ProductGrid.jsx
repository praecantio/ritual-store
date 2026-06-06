import { useRef } from "react"

export default function ProductGrid({
  products,
  loading,
  setSelectedProduct,
}) {
  if (loading) {
    return (
      <div className="text-center py-20 text-white/70">
        Загрузка...
      </div>
    )
  }

  const handleMouseMove = (e, ref) => {
    const card = ref.current
    const rect = card.getBoundingClientRect()

    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = ((y - centerY) / centerY) * -10
    const rotateY = ((x - centerX) / centerX) * 10

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-6px)
    `
  }

  const resetTransform = (ref) => {
    ref.current.style.transform = `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      translateY(0px)
    `
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {products.map(product => {
        const cardRef = useRef(null)

        return (
          <div
            key={product.id}
            ref={cardRef}
            onMouseMove={(e) => handleMouseMove(e, cardRef)}
            onMouseLeave={() => resetTransform(cardRef)}
            className="
              group
              rounded-2xl
              overflow-hidden

              bg-white/5
              backdrop-blur-xl
              border border-white/10

              shadow-[0_10px_40px_rgba(0,0,0,0.4)]

              transition-transform
              duration-200
              ease-out

              will-change-transform
            "
          >
            {/* IMAGE */}
            <div className="h-64 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="
                  w-full
                  h-full
                  object-cover

                  transition-transform
                  duration-700

                  group-hover:scale-110
                "
              />
            </div>

            {/* CONTENT */}
            <div className="p-5">
              <h2 className="text-xl font-semibold text-white mb-2">
                {product.name}
              </h2>

              <p className="text-white/60 mb-5">
                {product.price} ₽
              </p>

              <button
                onClick={() => setSelectedProduct(product)}
                className="
                  w-full
                  py-3
                  rounded-xl

                  bg-white/10
                  text-white

                  backdrop-blur-md
                  border border-white/10

                  transition-all
                  duration-300

                  hover:bg-white/20
                  hover:scale-[1.02]

                  active:scale-95
                "
              >
                Купить
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}