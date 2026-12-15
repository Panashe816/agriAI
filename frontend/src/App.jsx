import React,{useState} from 'react';
import {BrowserRouter,Routes,Route,NavLink} from 'react-router-dom';
import Home from './pages/Home.jsx';
import Results from './pages/Results.jsx';
import History from './pages/History.jsx';
import Database from './pages/Database.jsx';
import './agri-theme.css';
export default function App(){const [result,setResult]=useState(null);return <BrowserRouter><div className="ag-app"><header className="ag-header"><div className="ag-nav-wrap"><NavLink className="ag-brand" to="/"><span className="ag-brand-icon">✳</span><span>Agri<span>AI</span><small>CROP INTELLIGENCE</small></span></NavLink><nav aria-label="Main navigation">{[['/','Home'],['/results','Results'],['/history','History'],['/database','Database']].map(([to,name])=><NavLink end={to==='/'} key={to} to={to}>{name}</NavLink>)}</nav></div></header><main className="ag-main"><Routes><Route path="/" element={<Home onResult={setResult}/>}/><Route path="/results" element={<Results result={result}/>}/><Route path="/history" element={<History/>}/><Route path="/database" element={<Database/>}/></Routes></main><footer className="ag-footer"><strong>AgriAI · Crop intelligence</strong><span>AI-assisted agriculture • © {new Date().getFullYear()} AgriAI</span></footer></div></BrowserRouter>}
