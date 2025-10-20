
/*
FILE: src/pages/ProfilePage.jsx
*/
import React, { useEffect, useState } from 'react'
import api from '../api/api'
import { useAuth } from '../context/AuthContext'

export default function ProfilePage(){
  const { user } = useAuth()
  const [inscriptions, setInscriptions] = useState([])

  useEffect(()=>{
    if(!user) return
    api.get(`/inscriptions/user/${user.id}`).then(r=>setInscriptions(r.data)).catch(()=>{})
  },[user])

  if(!user) return <div>Connectez-vous</div>

  return (
    <div>
      <h2>Profil</h2>
      <div className="card">
        <p><strong>Nom:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>

      <h3 style={{marginTop:20}}>Mes inscriptions</h3>
      <div style={{display:'grid', gap:8}}>
        {inscriptions.map(i=> (
          <div key={i.id} className="card">
            <p>{i.formation?.titre || '—'}</p>
            <p><small>{i.statut}</small></p>
          </div>
        ))}
      </div>
    </div>
  )
}
