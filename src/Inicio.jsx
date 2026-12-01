import Card from './Card'

export default function Inicio() {
  return (
    <>
      <h2>¡Bienvenido a nuestra Navidad!</h2>
      <p>Este año preparamos un rincón para compartir fotos, deseos y recetas de la temporada.</p>
      <div className="row g-3">
        <div className="md:col-6">
          <Card
            imagen="/arbol.jpg"
            titulo="El árbol"
            texto="Decorarlo juntos es la tradición favorita de la familia."
          />
        </div>
        <div className="md:col-6">
          <Card
            imagen="/regalos.jpg"
            titulo="Los regalos"
            texto="Armamos la lista y escondemos las sorpresas hasta la noche del 24."
          />
        </div>
      </div>
    </>
  )
}