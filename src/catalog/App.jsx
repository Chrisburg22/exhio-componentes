import { useState } from 'react'
import { items } from './registry'

const categorias = [...new Set(items.map((i) => i.categoria))]

function Codigo({ archivos }) {
  const [abierto, setAbierto] = useState(0)
  const [copiado, setCopiado] = useState(false)
  const actual = archivos[abierto]
  const copiar = async () => {
    await navigator.clipboard.writeText(actual.codigo)
    setCopiado(true)
    setTimeout(() => setCopiado(false), 1500)
  }
  return (
    <div className="codigo">
      <div className="tabs">
        {archivos.map((a, i) => (
          <button key={a.nombre} className={i === abierto ? 'on' : ''} onClick={() => setAbierto(i)}>
            {a.nombre}
          </button>
        ))}
        <button className="copiar" onClick={copiar}>{copiado ? 'Copiado' : 'Copiar'}</button>
      </div>
      <pre><code>{actual.codigo}</code></pre>
    </div>
  )
}

function Demo({ demo }) {
  const [estado, setEstado] = useState(demo.estados[2] ?? 0)
  const { Component } = demo
  return (
    <section className="demo">
      <div className="stage"><Component current={estado} /></div>
      <div className="controles">
        {demo.estados.map((e) => (
          <button key={e} className={e === estado ? 'on' : ''} onClick={() => setEstado(e)}>
            Estado {e}
          </button>
        ))}
      </div>
    </section>
  )
}

export function App() {
  const [id, setId] = useState(items[0].id)
  const [filtro, setFiltro] = useState('Todos')
  const lista = items.filter((i) => filtro === 'Todos' || i.categoria === filtro)
  const item = items.find((i) => i.id === id)

  return (
    <div className="app">
      <aside>
        <h1>EXHIO <span>Componentes</span></h1>
        <div className="filtros">
          {['Todos', ...categorias].map((c) => (
            <button key={c} className={c === filtro ? 'on' : ''} onClick={() => setFiltro(c)}>{c}</button>
          ))}
        </div>
        <nav>
          {lista.map((i) => (
            <button key={i.id} className={i.id === id ? 'on' : ''} onClick={() => setId(i.id)}>
              <strong>{i.nombre}</strong>
              <small>{i.parte} · {i.categoria}</small>
            </button>
          ))}
        </nav>
      </aside>
      <main>
        <header>
          <div className="parte">{item.parte}</div>
          <h2>{item.nombre}</h2>
          <p>{item.resumen}</p>
          <div className="techs">{item.tecnologias.map((t) => <span key={t}>{t}</span>)}</div>
        </header>
        {item.demo && <Demo key={item.id} demo={item.demo} />}
        <Codigo key={item.id + 'c'} archivos={item.archivos} />
      </main>
    </div>
  )
}
