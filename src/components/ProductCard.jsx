export default function ProductCard({
  item,
  setSelectedProduct,
}) {
  return (
    <div>
      <h2>{item.name}</h2>

      <button
        onClick={() =>
          setSelectedProduct(item)
        }
      >
        Купить
      </button>
    </div>
  )
}