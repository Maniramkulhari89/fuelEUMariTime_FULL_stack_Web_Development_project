import React, { useState } from "react";
import { createPool } from "../services/api";

export default function PoolingTab(){
  const [year,setYear] = useState(2025);
  const [membersText,setMembersText] = useState(`R001,100\nR002,-50\nR003,-20`);
  const [response,setResponse] = useState<any>(null);

  const submit = async () => {
    const members = membersText.split("\n").map(line=>{
      const [shipId, cb] = line.split(",").map(s=>s.trim());
      return { shipId, cb_before: Number(cb) };
    });
    const r = await createPool({ year, members });
    setResponse(r);
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-3">Pooling</h2>
      <div className="mb-3">
        <label className="block">Year</label>
        <input type="number" value={year} onChange={e=>setYear(Number(e.target.value))} className="border p-1"/>
      </div>
      <div className="mb-3">
        <label className="block">Members (one per line: shipId, cb_before)</label>
        <textarea rows={6} className="w-full border p-2" value={membersText} onChange={e=>setMembersText(e.target.value)} />
      </div>
      <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={submit}>Create Pool</button>
      {response && <pre className="mt-3">{JSON.stringify(response, null, 2)}</pre>}
    </div>
  );
}
