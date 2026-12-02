// A small number box for choosing how much each tap changes the count.
export default function StepInput({ label, help, value, onChange }) {
  return (
    <label className="flex items-center justify-between gap-md">
      <span className="flex flex-col">
        <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">
          {label}
        </span>
        <span className="font-body text-body-md text-light-on-surface-variant">{help}</span>
      </span>
      <input
        type="number"
        min="1"
        step="1"
        inputMode="numeric"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-24 px-md py-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-display text-title-md tabular-nums text-right hover:border-light-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
      />
    </label>
  )
}
