import React, {useState} from 'react'
import api from '../services/api'


export default function CodeEditor(){
const [filename, setFilename] = useState('Example.java')
const [language, setLanguage] = useState('java')
const [code, setCode] = useState('// paste your code here')
const [review, setReview] = useState(null)
const [loading, setLoading] = useState(false)


async function handleAnalyze(){
setLoading(true)
try{
const res = await api.post('/reviews/analyze', { filename, language, code })
setReview(res.data)
}catch(err){
alert('Error analyzing code')
}
setLoading(false)
}


return (
<div>
<div style={{marginBottom: 12}}>
<input value={filename} onChange={(e)=>setFilename(e.target.value)} />
<select value={language} onChange={(e)=>setLanguage(e.target.value)}>
<option value="java">Java</option>
<option value="javascript">JavaScript</option>
<option value="python">Python</option>
</select>
<button onClick={handleAnalyze}>{loading?'Analyzing...':'Analyze'}</button>
</div>


<textarea value={code} onChange={(e)=>setCode(e.target.value)} rows={18} cols={80} />


{review && (
<div style={{marginTop: 12, border: '1px solid #ddd', padding: 12, whiteSpace:'pre-wrap'}}>
<h3>Review Output</h3>
{review.review}
</div>
)}
</div>
)
}