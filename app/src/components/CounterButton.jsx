// One button with an icon. "variant" picks the look: primary, secondary or tertiary.
const base =
  'w-full inline-flex items-center justify-center gap-sm rounded border font-label text-label-lg transition-colors duration-100 ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:scale-[0.98] cursor-pointer'

const variants = {
  primary:
    'px-lg py-lg bg-light-primary text-light-on-primary border-light-primary hover:bg-light-primary-container',
  secondary:
    'px-lg py-lg bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container hover:border-light-outline',
  tertiary:
    'px-md py-md bg-transparent text-light-on-surface-variant border-transparent hover:bg-light-surface-container hover:text-light-on-surface',
}

export default function CounterButton({ icon, label, variant = 'primary', onClick }) {
  return (
    <button type="button" onClick={onClick} className={`${base} ${variants[variant]}`}>
      <span className="material-symbols-outlined" aria-hidden="true">{icon}</span>
      <span>{label}</span>
    </button>
  )
}
