'use client'

import { useEffect, useState } from 'react'

export default function Contador() {
  const [valor, setValor] = useState(0)
  const [historico, setHistorico] = useState<number[]>([0])

  useEffect(() => {
    const valorGuardado = localStorage.getItem('valor')
    const historicoGuardado = localStorage.getItem('historico')

    if (valorGuardado && historicoGuardado) {
      setValor(Number(valorGuardado))
      setHistorico(JSON.parse(historicoGuardado))
    }
  }, [])

  function atualizar(novoValor: number) {
    if (novoValor < 0 || novoValor > 10 || novoValor === valor) return

    const novoHistorico = [...historico, novoValor]
    setValor(novoValor)
    setHistorico(novoHistorico)
    localStorage.setItem('valor', String(novoValor))
    localStorage.setItem('historico', JSON.stringify(novoHistorico))
  }

  function limpar() {
    setHistorico([])
    localStorage.setItem('historico', JSON.stringify([]))
  }

  const cor = valor <= 3 ? 'text-red-500' : valor <= 7 ? 'text-yellow-500' : 'text-green-500'

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <p className={`text-5xl font-bold ${cor}`}>{valor}</p>

      <div className="flex gap-2">
        <button className="border rounded px-3 py-1" onClick={() => atualizar(valor - 1)}>-1</button>
        <button className="border rounded px-3 py-1" onClick={() => atualizar(0)}>Reset</button>
        <button className="border rounded px-3 py-1" onClick={() => atualizar(valor + 1)}>+1</button>
        <button className="border rounded px-3 py-1" onClick={limpar}>Limpar</button>
      </div>

      <ul>
        {historico.map((v, i) => <li key={i}>{v}</li>)}
      </ul>
    </div>
  )
}