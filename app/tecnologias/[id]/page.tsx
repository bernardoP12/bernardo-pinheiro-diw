import tecnologias from '@/app/data/tecnologias.json'
import TecnologiaDetailsCard from '@/components/TecnologiaDetailsCard/TecnologiaDetailsCard'

export function generateStaticParams() {
  return tecnologias.map((tec) => ({ id: tec.image.replace('.svg', '') }))
}

export default async function DetalhesPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const tec = tecnologias.find((t) => t.image === `${id}.svg`)

  if (!tec) return <p>Tecnologia não encontrada.</p>

  return <TecnologiaDetailsCard {...tec} />
}