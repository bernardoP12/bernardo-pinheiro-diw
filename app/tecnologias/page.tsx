import tecnologias from '@/app/data/tecnologias.json'
import TecnologiaCard from '@/components/TecnologiaCard/TecnologiaCard'

export default function Tecnologias() {
  const lista: typeof tecnologias = JSON.parse(JSON.stringify(tecnologias))

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold text-center">Tecnologias Exploradas</h2>
      <div className="flex flex-wrap justify-center gap-4 mt-4">
        {lista.map((tec, i) => (
          <TecnologiaCard key={i} {...tec} />
        ))}
      </div>
    </div>
  )
}