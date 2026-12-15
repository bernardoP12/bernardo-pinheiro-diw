import Image from 'next/image'
import { Product } from '@/models/interfaces'

const API_URL = 'https://deisishop.pw.deisi.ulusofona.pt'

export default function ProdutoDetalhe({ product }: { product: Product }) {
  return (
    <article className="m-2 p-6 bg-white text-black rounded-2xl flex flex-col items-center text-center">
      {product.image && (
        <Image src={`${API_URL}${product.image}`} alt={product.title} width={250} height={250} className="h-64 w-64 object-contain" />
      )}
      <h2 className="text-2xl font-bold mt-4">{product.title}</h2>
      <p>{product.category}</p>
      <p>{product.description}</p>
      <p className="text-xl font-bold">{product.price} €</p>
      <p>Rating: {product.rating.rate}/5 ({product.rating.count} avaliações)</p>
    </article>
  )
}