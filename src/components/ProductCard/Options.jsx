export function Options({ items, value, onChange, hex }) {
  return (
    <div className="opts">
      {items.map((it) => (
        <button
          key={it}
          aria-pressed={it === value}
          style={hex && { background: hex[it] }}
          onClick={() => onChange(it)}
        >
          {!hex && it}
        </button>
      ))}
    </div>
  )
}
