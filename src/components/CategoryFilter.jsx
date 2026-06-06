export default function CategoryFilter({
  categories,
  category,
  setCategory,
}) {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-10">
      <div className="flex flex-wrap gap-3">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() =>
              setCategory(cat)
            }
            className={`px-5 py-2 rounded-full border transition ${
              category === cat
                ? 'bg-yellow-500 text-black border-yellow-500'
                : 'border-zinc-800 hover:border-zinc-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </section>
  )
}