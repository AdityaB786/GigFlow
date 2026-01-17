
import {useEffect,useState} from "react";
import api from "../api/api";

export default function App(){
 const [gigs,setGigs]=useState([]);
 const [title,setTitle]=useState("");

 useEffect(()=>{api.get("/gigs").then(r=>setGigs(r.data));},[]);

 const postGig=()=>api.post("/gigs",{title,description:"test",budget:100});

 return (
  <div style={{padding:20}}>
   <h1>GigFlow</h1>
   <input onChange={e=>setTitle(e.target.value)} placeholder="Gig title"/>
   <button onClick={postGig}>Post Gig</button>
   <ul>{gigs.map(g=><li key={g._id}>{g.title}</li>)}</ul>
  </div>
 );
}
