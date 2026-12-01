export default function Card({ imagen, titulo, texto }) {
  return (
    <div className="tarjeta">
      <img src={imagen} alt={titulo} />
      <div className="cuerpo">
        <h3>{titulo}</h3>
        <p className="mb-0">{texto}</p>
      </div>
    </div>
  )
}