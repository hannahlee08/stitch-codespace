export default function Header({ title, tag }) {
  return (
    <header className="flex items-center justify-between border-b border-light-outline-variant pb-md">
      <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
        {title}
      </h1>
      <span className="font-label text-label-md text-light-secondary uppercase tracking-wider">
        {tag}
      </span>
    </header>
  )
}
