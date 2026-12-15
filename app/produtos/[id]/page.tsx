'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import useSWR from 'swr'
import ProdutoDetalhe from '@/components/ProdutoDetalhe/ProdutoDetalhe'
import { Product } from '@/models/interfaces'

const API_URL = 'https://deisishop.pw.deisi.ulusofona.pt'

async function fetcher(url: string) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`)
  }
  return response.json()
}

export default function ProdutoPage() {
  const { id } = useParams<{ id: string }>()
  const { data: product, error, isLoading } = useSWR<Product>(`${API_URL}/products/${id}`, fetcher)

  return (
    <div className="flex flex-col items-center gap-4">
      {isLoading && <p>A carregar...</p>}
      {error && <p>Erro ao carregar o produto: {error.message}</p>}
      {product && <ProdutoDetalhe product={product} />}
      <Link href="/produtos" className="border rounded px-3 py-1 bg-white text-black">Voltar aos produtos</Link>
    </div>
  )
}