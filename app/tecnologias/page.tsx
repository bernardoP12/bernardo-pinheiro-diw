import Image from 'next/image'
import tecnologias from '@/app/data/tecnologias.json'

export default function Tecnologias() {
  const lista: typeof tecnologias = JSON.parse(JSON.stringify(tecnologias))

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold text-center">Tecnologias Exploradas</h2>
      <div className="flex flex-wrap justify-center gap-4 mt-4">
        {lista.map((tec, i) => (
          <div key={i} className="w-60 p-4 border rounded-xl shadow flex flex-col items-center text-center">
            <Image src={`/tecnologias/${tec.image}`} alt={`Logotipo de ${tec.title}`} width={80} height={80} />
            <h3 className="text-xl font-bold mt-2">{tec.title}</h3>
            <p>{tec.description}</p>
            <p>Rating: {tec.rating}/5</p>
          </div>
        ))}
      </div>
    </div>
  )
}