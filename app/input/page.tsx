'use client'

import { useState } from 'react'

export default function InputPage() {
  const [texto, setTexto] = useState('')
  const [tecnologia, setTecnologia] = useState('HTML')
  const [tarefa, setTarefa] = useState('')
  const [tarefas, setTarefas] = useState<string[]>([])

  function inserir() {
    if (tarefa.trim() === '') return
    setTarefas([...tarefas, tarefa])
    setTarefa('')
  }

  function editar(i: number) {
    const nova = prompt('Editar tarefa', tarefas[i])
    if (nova && nova.trim() !== '') {
      setTarefas(tarefas.map((t, j) => (j === i ? nova : t)))
    }
  }

  function apagar(i: number) {
    setTarefas(tarefas.filter((_, j) => j !== i))
  }

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <input className="border rounded px-2" placeholder="Texto" value={texto} onChange={(e) => setTexto(e.target.value)} />
      <p>{texto}</p>

      <select className="border rounded px-2" value={tecnologia} onChange={(e) => setTecnologia(e.target.value)}>
        <option>HTML</option>
        <option>CSS</option>
        <option>JavaScript</option>
        <option>React.js</option>
        <option>Next.js</option>
      </select>
      <p>Escolheste: {tecnologia}</p>

      <div className="flex gap-2">
        <input className="border rounded px-2" placeholder="Nova tarefa" value={tarefa} onChange={(e) => setTarefa(e.target.value)} />
        <button className="border rounded px-3" onClick={inserir}>Inserir</button>
      </div>

      <ul>
        {tarefas.map((t, i) => (
          <li key={i} className="flex gap-2 mt-2">
            <span>{t}</span>
            <button className="border rounded px-2" onClick={() => editar(i)}>Editar</button>
            <button className="border rounded px-2" onClick={() => apagar(i)}>Apagar</button>
          </li>
        ))}
      </ul>
    </div>
  )
}