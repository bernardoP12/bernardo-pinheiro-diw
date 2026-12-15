'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', nome: 'Intro' },
  { href: '/sobre', nome: 'Sobre' },
  { href: '/caracteristicas', nome: 'Caracteristicas' },
  { href: '/contador', nome: 'Contador' },
  { href: '/tecnologias', nome: 'Tecnologias' },
  { href: '/input', nome: 'Input' },
  { href: '/produtos', nome: 'Produtos' },
]

export default function Navegacao() {
  const pathname = usePathname()

  return (
    <nav className="flex flex-wrap justify-center gap-3">
      {links.map((link) => {
        const ativo = pathname === link.href || pathname.startsWith(`${link.href}/`)

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`rounded-full px-4 py-2 transition-colors ${ativo ? 'bg-blue-600 text-white' : 'bg-blue-100 text-black hover:bg-blue-300'}`}
          >
            {link.nome}
          </Link>
        )
      })}
    </nav>
  )
}