import React, { useState } from "react";
import { bank, applyBank, getBankRecords } from "../services/api";

export default function BankingTab(){
  const [shipId,setShipId] = useState("");
  const [year,setYear] = useState(2025);
  const [amount,setAmount] = useState(0);
  const [records,setRecords] = useState<any[]>([]);

  const load = ()=> getBankRecords(shipId, year).then(r=>setRecords(r));
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Banking</h2>
      <div className="flex gap-2 items-end mb-4">
        <input value={shipId} onChange={e=>setShipId(e.target.value)} placeholder="shipId" className="border p-1"/>
        <input type="number" value={year} onChange={e=>setYear(Number(e.target.value))} className="border p-1" />
        <input type="number" value={amount} onChange={e=>setAmount(Number(e.target.value))} className="border p-1"/>
        <button onClick={()=>bank(shipId,year,amount).then(load)} className="bg-green-600 text-white px-2 py-1 rounded">Bank</button>
        <button onClick={()=>applyBank(shipId,year,amount).then(load)} className="bg-blue-600 text-white px-2 py-1 rounded">Apply</button>
        <button onClick={load} className="bg-gray-200 px-2 py-1 rounded">Load</button>
      </div>

      <table className="w-full">
        <thead><tr><th>id</th><th>amount</th><th>created_at</th></tr></thead>
        <tbody>
          {records.map(r=>(
            <tr key={r.id}><td>{r.id}</td><td>{r.amount_gco2eq}</td><td>{r.created_at}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
