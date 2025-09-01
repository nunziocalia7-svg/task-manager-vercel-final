import React, { useState, useEffect } from 'react';

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25*60);

  const valid = { username: 'nunzio', password: '1234' };

  useEffect(() => {
    let t;
    if (isRunning && timeLeft>0) t = setInterval(()=>setTimeLeft(s=>s-1),1000);
    return ()=> clearInterval(t);
  }, [isRunning, timeLeft]);

  const fmt = (s)=> `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;

  const login = ()=> (u===valid.username && p===valid.password) ? setAuthed(true) : alert('Credenziali errate');
  const addTask = ()=> { if(!text.trim()) return; setTasks([{id:Date.now(),title:text,done:false},...tasks]); setText(''); };
  const toggle = (id)=> setTasks(tasks.map(t=>t.id===id?{...t,done:!t.done}:t));

  if(!authed){
    return (<div style={{minHeight:'100vh',display:'grid',placeItems:'center'}}>
      <div style={{background:'#fff',padding:24,borderRadius:12,boxShadow:'0 10px 30px rgba(0,0,0,.08)',width:320}}>
        <h1 style={{marginTop:0,textAlign:'center'}}>🔒 Login</h1>
        <input placeholder="Username" value={u} onChange={e=>setU(e.target.value)} style={{width:'100%',padding:10,border:'1px solid #d1d5db',borderRadius:8,marginBottom:8}}/>
        <input type="password" placeholder="Password" value={p} onChange={e=>setP(e.target.value)} style={{width:'100%',padding:10,border:'1px solid #d1d5db',borderRadius:8,marginBottom:12}}/>
        <button onClick={login} style={{width:'100%',padding:10,background:'#3b82f6',color:'#fff',border:'none',borderRadius:8}}>Accedi</button>
      </div>
    </div>);
  }

  return (<div style={{maxWidth:800,margin:'40px auto',padding:'0 16px'}}>
    <h1 style={{textAlign:'center'}}>📋 Task Manager</h1>

    <div style={{background:'#fff',padding:16,borderRadius:12,boxShadow:'0 10px 30px rgba(0,0,0,.08)',marginBottom:16}}>
      <input placeholder="Scrivi una nuova attività..." value={text} onChange={e=>setText(e.target.value)} style={{width:'100%',padding:10,border:'1px solid #d1d5db',borderRadius:8,marginBottom:8}}/>
      <button onClick={addTask} style={{padding:'10px 14px',background:'#10b981',color:'#fff',border:'none',borderRadius:8}}>Aggiungi</button>
    </div>

    <div style={{background:'#fff',padding:16,borderRadius:12,boxShadow:'0 10px 30px rgba(0,0,0,.08)',marginBottom:16,textAlign:'center'}}>
      <h2>⏱ Timer Pomodoro</h2>
      <p style={{fontSize:28,margin:'8px 0'}}>{fmt(timeLeft)}</p>
      <div>
        <button onClick={()=>setIsRunning(r=>!r)} style={{padding:'10px 14px',background:'#3b82f6',color:'#fff',border:'none',borderRadius:8,marginRight:8}}>{isRunning?'Pausa':'Start'}</button>
        <button onClick={()=>{setIsRunning(false);setTimeLeft(25*60);}} style={{padding:'10px 14px',background:'#6b7280',color:'#fff',border:'none',borderRadius:8}}>Reset</button>
      </div>
    </div>

    <div style={{display:'grid',gap:8}}>
      {tasks.map(t=> (
        <div key={t.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',background:'#fff',padding:12,borderRadius:10,boxShadow:'0 10px 30px rgba(0,0,0,.06)'}}>
          <span style={{textDecoration: t.done?'line-through':'none', color: t.done?'#9ca3af':'#111827'}}>{t.title}</span>
          <input type="checkbox" checked={t.done} onChange={()=>toggle(t.id)}/>
        </div>
      ))}
    </div>
  </div>);
}
