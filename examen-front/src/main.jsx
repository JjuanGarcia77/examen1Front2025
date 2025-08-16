import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ComponenteUno from './components/Componente_uno/componente_uno'
import ComponenteTres from './components/Componente_tres/componente_tres'
import ComponenteDos from './components/Componente_dos/componente_dos'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <header>
      <ComponenteUno />
    </header>
    <ComponenteTres />
    <section className='seccion-cards'>
        <ComponenteDos />
        <ComponenteDos />
    </section>
  </StrictMode>,
)
