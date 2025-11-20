import Link from "next/link";

export default function Header() {

  return (
    <header className="flex px-2 py-4 bg-zinc-800">
        <div className="flex items-center justify-between w-full mx-auto max-w-7xl">App</div>
        <nav>
          <ul className="flex items-center justify-center gap-2">
            <li>
              <Link href="/">
              Home
              </Link>
            </li>
            <li>
              <Link href="/teste">
              Testes
              </Link>
            </li>
            <li>
              <Link href="/dados">
              Dados
              </Link>
            </li>
          </ul>
        </nav>
    </header>

  )
}