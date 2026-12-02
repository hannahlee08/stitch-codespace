export default function Footer({ status, changes }) {
  return (
    <footer className="border-t border-light-outline-variant pt-md flex items-center justify-between">
      <span className="font-label text-label-md text-light-on-surface-variant">{status}</span>
      <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
        {changes === 1 ? '1 change' : `${changes} changes`}
      </span>
    </footer>
  )
}
