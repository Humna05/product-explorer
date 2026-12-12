export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      placeholder="Search products..."
      aria-label="Search products"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}