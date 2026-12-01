import { useState } from 'react'

export default function ListaDeseos() {
  const [texto, setTexto] = useState('')
  const [deseos, setDeseos] = useState(['Una bufanda', 'Un libro'])
  const agregar = (e) => {
    e.preventDefault()
    const limpio = texto.trim()
    if (!limpio) return
    setDeseos([...deseos, limpio])
    setTexto('')
  }
  const quitar = (indice) => setDeseos(deseos.filter((_, i) => i !== indice))
  return (
    <div>
      <form onSubmit={agregar} className="d-flex gap-2 mb-3">
        <input
          className="form-control"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escribe un regalo"
        />
        <button className="btn btn-navidad">Agregar</button>
      </form>
      {deseos.length === 0 && <p>Tu lista está vacía. Agrega tu primer deseo.</p>}
      <ul className="list-group">
        {deseos.map((d, i) => (
          <li key={i} className="list-group-item d-flex justify-content-between align-items-center">
            {d}
            <button className="btn btn-sm btn-outline-danger" onClick={() => quitar(i)}>
              Quitar
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-muted">Regalos en tu lista: {deseos.length}</p>
    </div>
  )
}