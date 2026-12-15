'use client'

import { useEffect, useState } from 'react'
import useSWR from 'swr'
import ProdutoCard from '@/components/ProdutoCard/ProdutoCard'
import { BuyResponse, Product } from '@/models/interfaces'

const API_URL = 'https://deisishop.pw.deisi.ulusofona.pt'

async function fetcher(url: string) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`)
  }
  return response.json()
}

export default function ProdutosPage() {
  const { data: products, error, isLoading } = useSWR<Product[]>(`${API_URL}/products`, fetcher)

  const [search, setSearch] = useState('')
  const [ordem, setOrdem] = useState('')
  const [filteredData, setFilteredData] = useState<Product[]>([])
  const [cart, setCart] = useState<Product[]>([])
  const [student, setStudent] = useState(false)
  const [coupon, setCoupon] = useState('')
  const [compra, setCompra] = useState<BuyResponse | null>(null)
  const [erroCompra, setErroCompra] = useState('')

  useEffect(() => {
    const guardado = localStorage.getItem('cart')
    if (guardado) setCart(JSON.parse(guardado))
  }, [])

  useEffect(() => {
    if (!products) return

    const resultado = products.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))

    if (ordem === 'nome-asc') resultado.sort((a, b) => a.title.localeCompare(b.title))
    if (ordem === 'nome-desc') resultado.sort((a, b) => b.title.localeCompare(a.title))
    if (ordem === 'preco-asc') resultado.sort((a, b) => Number(a.price) - Number(b.price))
    if (ordem === 'preco-desc') resultado.sort((a, b) => Number(b.price) - Number(a.price))

    setFilteredData(resultado)
  }, [products, search, ordem])

  function atualizarCarrinho(novoCarrinho: Product[]) {
    setCart(novoCarrinho)
    localStorage.setItem('cart', JSON.stringify(novoCarrinho))
  }

  function adicionar(product: Product) {
    atualizarCarrinho([...cart, product])
  }

  function remover(indice: number) {
    atualizarCarrinho(cart.filter((_, i) => i !== indice))
  }

  function comprar() {
    setCompra(null)
    setErroCompra('')

    fetch(`${API_URL}/buy`, {
      method: 'POST',
      body: JSON.stringify({
        products: cart.map((product) => product.id),
        name: '',
        student: student,
        coupon: coupon,
      }),
      headers: {
        'Content-Type': 'application/json',
      },
    })
      .then(async (response) => {
        const resposta = await response.json()
        if (!response.ok) {
          throw new Error(resposta.error)
        }
        return resposta
      })
      .then((resposta: BuyResponse) => {
        setCompra(resposta)
        atualizarCarrinho([])
      })
      .catch((erro: Error) => {
        setErroCompra(erro.message)
      })
  }

  const total = cart.reduce((soma, product) => soma + Number(product.price), 0)

  if (isLoading) return <p>A carregar...</p>
  if (error) return <p>Erro ao carregar os produtos: {error.message}</p>

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-2xl">Produtos</h2>

      <div className="flex gap-2">
        <input
          className="border rounded px-2 py-1 bg-white text-black"
          placeholder="Pesquisar por nome"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="border rounded px-2 py-1 bg-white text-black" value={ordem} onChange={(e) => setOrdem(e.target.value)}>
          <option value="">Sem ordenação</option>
          <option value="nome-asc">Nome (A-Z)</option>
          <option value="nome-desc">Nome (Z-A)</option>
          <option value="preco-asc">Preço crescente</option>
          <option value="preco-desc">Preço decrescente</option>
        </select>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        {filteredData.map((product) => (
          <ProdutoCard key={product.id} product={product} textoBotao="Adicionar" onClick={() => adicionar(product)} />
        ))}
      </div>

      <section className="w-full border-t pt-4 flex flex-col items-center gap-3">
        <h2 className="text-2xl">Carrinho</h2>

        {cart.length === 0 && <p>O carrinho está vazio.</p>}

        <div className="flex flex-wrap justify-center gap-4">
          {cart.map((product, i) => (
            <ProdutoCard key={i} product={product} textoBotao="Remover" onClick={() => remover(i)} />
          ))}
        </div>

        <p className="font-bold">Total: {total.toFixed(2)} €</p>

        <label className="flex gap-2">
          <input type="checkbox" checked={student} onChange={(e) => setStudent(e.target.checked)} />
          Estudante DEISI
        </label>

        <input
          className="border rounded px-2 py-1 bg-white text-black"
          placeholder="Cupão de desconto"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
        />

        <button className="border rounded px-4 py-1 bg-white text-black disabled:opacity-50" onClick={comprar} disabled={cart.length === 0}>
          Comprar
        </button>

        {erroCompra && <p>Erro ao comprar: {erroCompra}</p>}

        {compra && (
          <div className="p-4 bg-white text-black rounded-xl text-center">
            <p>{compra.message}</p>
            <p>Referência: {compra.reference}</p>
            <p>Total a pagar: {compra.totalCost} €</p>
            {compra.error && <p>{compra.error}</p>}
          </div>
        )}
      </section>
    </div>
  )
}