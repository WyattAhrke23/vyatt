const grades = [
  'A — Excellent · minimal wear',
  'B — Very good · gentle patina',
  'C — Good · visible wear',
  'D — Fair · character & repair',
]

export default function ConditionGuide() {
  return (
    <div className="mt-14 border border-line p-6">
      <small>Our condition scale</small>
      <div className="mt-3.5 grid gap-6 text-[11px] text-muted md:grid-cols-4">
        {grades.map((g) => (
          <span key={g}>{g}</span>
        ))}
      </div>
    </div>
  )
}