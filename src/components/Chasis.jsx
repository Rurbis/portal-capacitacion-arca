import { footer } from '../content.js'
import Cinta from './Cinta.jsx'
import logoCoca from '../assets/logos/coca-cola-blanco.svg'
import logoArca from '../assets/logos/arca-continental-blanco.svg'
import './Chasis.css'

function Columna({ id, datos }) {
  return (
    <section className="chasis-col" aria-labelledby={id}>
      <h2 id={id}>{datos.titulo}</h2>
      <ul>
        {datos.lineas.map((linea) => (
          <li key={linea}>{linea}</li>
        ))}
      </ul>
    </section>
  )
}

function Contacto({ datos }) {
  return (
    <section className="chasis-col chasis-contacto" aria-labelledby="pie-contacto">
      <h2 id="pie-contacto">{datos.titulo}</h2>
      <ul className="chasis-personas">
        {datos.personas.map((p) => (
          <li key={p.nombre} className="chasis-persona">
            <span className="chasis-nombre">{p.nombre}</span>
            <span className="chasis-rol">{p.rol}</span>
            {p.correos.map((correo) => (
              <a key={correo} href={`mailto:${correo}`} className="chasis-correo">
                {correo}
              </a>
            ))}
          </li>
        ))}
      </ul>
    </section>
  )
}

// El footer: el chasis negro del camión, con los datos de contacto.
export default function Chasis() {
  const anio = new Date().getFullYear()
  return (
    <footer className="chasis">
      <Cinta className="chasis-cinta" color="var(--rojo)" />
      <div className="chasis-grid">
        <div className="chasis-marca">
          <div className="chasis-logos">
            <img src={logoCoca} alt="Coca-Cola" width="176" height="55" />
            <img src={logoArca} alt="Arca Continental" width="104" height="44" />
          </div>
          <p>{footer.descripcion}</p>
        </div>
        <Contacto datos={footer.contacto} />
        <div className="chasis-datos">
          <Columna id="pie-escuela" datos={footer.escuela} />
          <Columna id="pie-empresa" datos={footer.empresa} />
        </div>
      </div>
      <div className="chasis-base">
        <p>
          © {anio} · {footer.base}
        </p>
        <p>{footer.aviso}</p>
      </div>
    </footer>
  )
}
