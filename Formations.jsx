import React, { useEffect, useState } from 'react'
import api from '../../React/src/services/api'
import FormationCard from '../components/FormationCard'
export default function Formations(){
const [data,setData] = useState({data:[]});
useEffect(()=>{
api.get('/formations').then(r=> setData(r.data)).catch(console.error)
},[])
return (
<div className="p-6">
<h1 className="text-2xl mb-4">Formations</h1>
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
{data.data?.map(f => (
<FormationCard key={f.id} formation={f} />
))}
</div>
</div>
)
}