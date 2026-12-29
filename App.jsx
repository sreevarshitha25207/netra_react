import React, { useEffect, useState } from "react";
import "./index.css";

export default function App() {
  const [page,setPage]=useState("Dashboard");
  const [open,setOpen]=useState(false);
  const [time,setTime]=useState("");
  useEffect(()=>{const tick=()=>setTime(new Date().toLocaleTimeString("en-GB"));tick();const id=setInterval(tick,1000);return()=>clearInterval(id)},[]);
  return <div className="app">
    <header className="topbar">
      <div className="brand"><div className="logo">N</div><div><div className="brand-name">NETRA</div><div className="tagline">ROBOT MISSION<br/>CONTROL</div></div></div>
      <nav>{["Dashboard","Fleet","Telemetry","Alerts"].map(item=><button key={item} className={page===item?"active":""} onClick={()=>setPage(item)}>{item}</button>)}</nav>
      <div className="status"><span className="dot"/> <span>SYSTEM<br/>ONLINE</span></div>
      <div className="clock">{time}</div>
      <button className="dispatch" onClick={()=>setOpen(true)}><span>+</span>Dispatch<br/>Mission</button>
    </header>
    {page!=="Dashboard"&&<main><h1>{page}</h1></main>}
    {open&&<div className="overlay" onClick={()=>setOpen(false)}><div className="dialog" onClick={e=>e.stopPropagation()}><h2>Dispatch Mission</h2><input placeholder="Mission name"/><div className="actions"><button onClick={()=>setOpen(false)}>Cancel</button><button onClick={()=>setOpen(false)}>Dispatch</button></div></div></div>}
  </div>;
}
