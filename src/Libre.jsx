const recetas = [
  { nombre: 'Galletas de jengibre', detalle: 'Mezcla harina, jengibre, canela y miel. Hornea 10 minutos a 180 °C.' },
  { nombre: 'Chocolate caliente', detalle: 'Calienta leche con chocolate en barra y una pizca de canela.' },
  { nombre: 'Ponche navideño', detalle: 'Hierve frutas de temporada con canela, clavo y azúcar morena.' },
]

export default function Libre() {
  return (
    <>
      <h2>Recetas navideñas</h2>
      <div className="accordion" id="recetas">
        {recetas.map((r, i) => (
          <div className="accordion-item" key={r.nombre}>
            <h3 className="accordion-header">
              <button
                className={'accordion-button ' + (i ? 'collapsed' : '')}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={'#receta' + i}
              >
                {r.nombre}
              </button>
            </h3>
            <div
                id={'receta' + i}
                className={'accordion-collapse collapse' +(i ? '' : 'show')}
                data-bs-parent="#recetas"
            >
              <div className="accordion-body">{r.detalle}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}