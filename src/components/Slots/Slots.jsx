import './Slots.css'

export function Slots({ slots, taken, picked, onPick }) {
  return (
    <div className="slots">
      {slots.map((s) => (
        <button
          key={s}
          disabled={taken.includes(s)}
          aria-pressed={s === picked}
          onClick={() => onPick(s)}
        >
          {s}
        </button>
      ))}
    </div>
  )
}
