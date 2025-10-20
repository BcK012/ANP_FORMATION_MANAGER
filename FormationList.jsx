/*
FILE: src/pages/FormationList.jsx
*/
import React, { useEffect, useState } from 'react'
import api from '../api/api'
import { Link } from 'react-router-dom'

export default function FormationList(){
  const [formations, setFormations] = useState([])
  const [q, setQ] = useState('')

  useEffect(()=>{
    api.get('/formations').then(r=>setFormations(r.data)).catch(()=>{})
  },[])

  const filtered = formations.filter(f=> f.titre.toLowerCase().includes(q.toLowerCase()) || (f.categorie||'').toLowerCase().includes(q.toLowerCase()))

  return (
    <div>
      <div style={{display:'flex', gap:8, marginBottom:12}}>
        <input className="input" placeholder="Rechercher" value={q} onChange={e=>setQ(e.target.value)} />
      </div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:12}}>
        {filtered.map(f=> (
          <div key={f.id} className="card">
            <h3>{f.titre}</h3>
            <p>{f.categorie}</p>
            <Link to={`/formations/${f.id}`} className="button">Voir</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
