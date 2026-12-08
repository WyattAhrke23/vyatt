const promises = [
  'Individually authenticated',
  'One pair. One of a kind.',
  'Carefully restored, never disguised',
  'Nationwide Philippine delivery',
]

export default function PromiseStrip() {
  return (
    <div className="flex justify-between gap-5 overflow-x-auto whitespace-nowrap border-y border-line px-6 py-[18px] text-[11px] text-olive md:px-12 md:py-6 lg:px-20">
      {promises.map((text) => (
        <span key={text}>✦ {text}</span>
      ))}
    </div>
  )
}