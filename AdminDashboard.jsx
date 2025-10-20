
/*
FILE: src/pages/AdminDashboard.jsx
Note: Basic admin page (requires backend role checks). This file implements listing + create simple form.
*/
import React, { useEffect, useState } from 'react'
import api from '../api/api'

export default function AdminDashboard(){
  const [formations, setFormations] = useState([])
  const [titre, setTitre] = useState('')

  useEffect(()=>{
    api.get('/formations').then(r=>setFormations(r.data)).catch(()=>{})
  },[])

  const create = async (e)=>{
    e.preventDefault()
    try{
      const res = await api.post('/formations', { titre, categorie: 'Général' })
      setFormations(prev=>[res.data, ...prev])
      setTitre('')
    }catch(err){ alert('Erreur création') }
  }

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <form onSubmit={create} style={{display:'flex',gap:8, marginBottom:12}}>
        <input className="input" placeholder="Titre formation" value={titre} onChange={e=>setTitre(e.target.value)} />
        <button className="button">Créer</button>
      </form>

      <div style={{display:'grid', gap:8}}>
        {formations.map(f=> (
          <div key={f.id} className="card">
            <h4>{f.titre}</h4>
            <p>{f.categorie}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

