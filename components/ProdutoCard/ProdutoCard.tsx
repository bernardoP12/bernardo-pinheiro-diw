import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/models/interfaces'

const API_URL = 'https://deisishop.pw.deisi.ulusofona.pt'

type Props = {
  product: Product
  textoBotao: string
  onClick: () => void
}

export default function ProdutoCard({ product, textoBotao, onClick }: Props) {
  return (
    <article className="w-44 p-3 bg-white text-black rounded-xl flex flex-col items-center text-center">
      {product.image && (
        <Image src={`${API_URL}${product.image}`} alt={product.title} width={140} height={140} className="h-36 w-36 object-contain" />
      )}
      <h3 className="font-bold mt-2">{product.title}</h3>
      <p>{product.price} €</p>
      <div className="flex gap-2 mt-auto">
        <Link href={`/produtos/${product.id}`} className="border rounded px-2 py-1">+info</Link>
        <button className="border rounded px-2 py-1" onClick={onClick}>{textoBotao}</button>
      </div>
    </article>
  )
}