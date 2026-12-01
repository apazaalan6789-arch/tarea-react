const imagenes = ['images.jpg', 'nav4.jpg', 'nav3.jpg', 'nav6.jpg', 'nav7.jpg', 'nav8.jpg']

export default function Galeria() {
  return (
    <>
      <h2>Galería</h2>
      <div className="galeria-columnas">
        {imagenes.map((nombre) => (
            <img key={nombre} src={'/'+ nombre} alt={'imagen navideña' + nombre}/>
        ))}
      </div>
    </>
  )
}