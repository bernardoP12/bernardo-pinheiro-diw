'use client'

import { useEffect, useState } from 'react'

export default function ContadorPersonalizado({ title }: { title: string }) {
  const [likes, setLikes] = useState(0)

  useEffect(() => {
    setLikes(Number(localStorage.getItem(`likes-${title}`)))
  }, [title])

  function guardar(novo: number) {
    setLikes(novo)
    localStorage.setItem(`likes-${title}`, String(novo))
  }

  return (
    <div className="flex gap-2 mt-2">
      <button className="border rounded px-3 py-1" onClick={() => guardar(likes + 1)}>
        ❤️ {likes}
      </button>
      <button className="border rounded px-3 py-1 disabled:opacity-50" onClick={() => guardar(likes - 1)} disabled={likes === 0}>
        💔
      </button>
    </div>
  )
}