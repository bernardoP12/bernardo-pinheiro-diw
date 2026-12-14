import Image from 'next/image'
import ContadorPersonalizado from '@/components/ContadorPersonalizado/ContadorPersonalizado'

type Props = {
  title: string
  image: string
  description: string
  rating: number
}

export default function TecnologiaDetailsCard({ title, image, description, rating }: Props) {
  return (
    <div className="flex flex-col items-center text-center gap-2">
      <Image src={`/tecnologias/${image}`} alt={`Logotipo de ${title}`} width={150} height={150} />
      <h2 className="text-2xl font-bold">{title}</h2>
      <p>{description}</p>
      <p>Rating: {rating}/5</p>
      <ContadorPersonalizado title={title} />
    </div>
  )
}