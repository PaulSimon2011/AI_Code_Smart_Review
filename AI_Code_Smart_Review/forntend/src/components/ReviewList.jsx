import React, {useEffect, useState} from 'react'
import api from '../services/api'


export default function ReviewList(){
const [items, setItems] = useState([])


useEffect(()=>{
api.get('/reviews/').then(r=>setItems(r.data)).catch(()=>{})
},[])


return (
<div>
<h3>Past Reviews</h3>
<ul>
{items.map(it => (
<li key={it.id} style={{marginBottom: 12}}>
<strong>{it.filename}</strong><br/>
<small>{it.language}</small>
<div style={{whiteSpace:'pre-wrap'}}>{it.review}</div>
</li>
))}
</ul>
</div>
)
}