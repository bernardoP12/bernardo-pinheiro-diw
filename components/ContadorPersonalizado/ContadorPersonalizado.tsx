'use client'

import { useEffect, useState } from 'react'

export default function ContadorPersonalizado({ title }: { title: string }) {
  const [likes, setLikes] = useState(0)

  useEffect(() => {
    setLikes(Number(localStorage.getItem(`likes-${title}`)))
  }, [title])

  function gostar() {
    const novo = likes + 1
    setLikes(novo)
    localStorage.setItem(`likes-${title}`, String(novo))
  }

  return (
    <button className="border rounded px-3 py-1 mt-2" onClick={gostar}>
      ❤️ {likes}
    </button>
  )
}