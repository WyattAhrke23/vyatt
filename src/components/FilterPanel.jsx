const categories = [
  { id: 'all', label: 'All shoes' },
  { id: 'oxfords', label: 'Oxfords & Derbies' },
  { id: 'loafers', label: 'Loafers' },
  { id: 'brogues', label: 'Brogues & Boots' },
]
const eras = ['1970s', '1980s', '1990s']
const conditions = ['A', 'B', 'C', 'D']

export default function FilterPanel({
  category,
  selectedEras,
  selectedConditions,
  onCategory,
  onToggleEra,
  onToggleCondition,
  onClear,
}) {
  const box = 'h-3 w-3 shrink-0 cursor-pointer appearance-none border border-line bg-parchment checked:bg-olive checked:shadow-[inset_0_0_0_2px_#efe3ce]'

  return (
    <aside className="flex flex-col gap-6">
      <div className="flex items-start justify-between">
        <h3 className="text-xl">Refine</h3>
        <button type="button" onClick={onClear} className="cursor-pointer text-[10px] underline">
          Clear all
        </button>
      </div>

      <fieldset className="flex flex-col gap-3 border-t border-line pt-3.5">
        <legend className="text-[10px] uppercase text-olive">Category</legend>
        {categories.map(({ id, label }) => (
          <label key={id} className="flex cursor-pointer gap-2.5 text-[11px]">
            <input
              type="radio"
              name="category"
              checked={category === id}
              onChange={() => onCategory(id)}
              className={`${box} rounded-full`}
            />
            {label}
          </label>
        ))}
      </fieldset>

      <fieldset className="flex flex-col gap-3 border-t border-line pt-3.5">
        <legend className="text-[10px] uppercase text-olive">Era</legend>
        {eras.map((era) => (
          <label key={era} className="flex cursor-pointer gap-2.5 text-[11px]">
            <input
              type="checkbox"
              checked={selectedEras.includes(era)}
              onChange={() => onToggleEra(era)}
              className={box}
            />
            {era}
          </label>
        ))}
      </fieldset>

      <fieldset className="flex flex-col gap-3 border-t border-line pt-3.5">
        <legend className="text-[10px] uppercase text-olive">Condition</legend>
        {conditions.map((c) => (
          <label key={c} className="flex cursor-pointer gap-2.5 text-[11px]">
            <input
              type="checkbox"
              checked={selectedConditions.includes(c)}
              onChange={() => onToggleCondition(c)}
              className={box}
            />
            Grade {c}
          </label>
        ))}
      </fieldset>
    </aside>
  )
}