import Image from 'next/image'
import Link from 'next/link'
import ContadorPersonalizado from '@/components/ContadorPersonalizado/ContadorPersonalizado'

type Props = {
  title: string
  image: string
  description: string
  rating: number
}

export default function TecnologiaCard({ title, image, description, rating }: Props) {
  return (
    <div className="w-60 p-4 border rounded-xl flex flex-col items-center text-center">
      <Image src={`/tecnologias/${image}`} alt={`Logotipo de ${title}`} width={80} height={80} />
      <h3 className="text-xl font-bold mt-2">{title}</h3>
      <p>{description}</p>
      <p>Rating: {rating}/5</p>
      <Link className="underline" href={`/tecnologias/${image.replace('.svg', '')}`}>Ver detalhes</Link>
      <ContadorPersonalizado title={title} />
    </div>
  )
}