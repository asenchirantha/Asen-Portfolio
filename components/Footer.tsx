import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#080d18] py-8 text-slate-500">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Asen Chirantha</p>
        <div className="flex gap-5">
          <Link href="/about" className="transition hover:text-white">About</Link>
          <Link href="/portfolio" className="transition hover:text-white">Portfolio</Link>
          <Link href="/writing" className="transition hover:text-white">Writing</Link>
          <Link href="/admin" className="transition hover:text-white">Admin</Link>
        </div>
      </div>
    </footer>
  )
}
