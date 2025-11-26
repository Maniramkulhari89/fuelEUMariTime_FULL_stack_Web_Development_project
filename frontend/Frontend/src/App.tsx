import React, { useState } from "react";
import RoutesTable from "./components/RoutesTable";
import CompareTab from "./components/CompareTab";
import BankingTab from "./components/BankingTab";
import PoolingTab from "./components/PoolingTab";

export default function App(){
  const [tab,setTab] = useState("routes");
  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">Fuel EU Compliance Dashboard (Demo)</h1>
        <nav className="mt-4 space-x-3">
          {["routes","compare","banking","pooling"].map(t=>(
            <button key={t} onClick={()=>setTab(t)} className={`px-3 py-1 rounded ${tab===t? "bg-blue-600 text-white":"bg-white"}`}>{t}</button>
          ))}
        </nav>
      </header>
      <main>
        {tab==="routes" && <RoutesTable/>}
        {tab==="compare" && <CompareTab/>}
        {tab==="banking" && <BankingTab/>}
        {tab==="pooling" && <PoolingTab/>}
      </main>
    </div>
  );
}
