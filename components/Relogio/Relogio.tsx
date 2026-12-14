'use client'

import { useEffect, useState } from 'react'

export default function Relogio() {
  const [horas, setHoras] = useState('')

  useEffect(() => {
    const intervalo = setInterval(() => {
      setHoras(new Date().toLocaleTimeString('pt-PT'))
    }, 1000)

    return () => clearInterval(intervalo)
  }, [])

  return <p>{horas}</p>
}