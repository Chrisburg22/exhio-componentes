import './ShimmerButton.css'

export function ShimmerButton({ children, ...props }) {
  return (
    <button className="shimmer" {...props}>
      {children}
    </button>
  )
}
