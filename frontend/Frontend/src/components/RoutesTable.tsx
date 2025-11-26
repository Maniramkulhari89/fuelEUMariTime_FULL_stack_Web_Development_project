import React, { useEffect, useState } from "react";
import { fetchRoutes, postBaseline } from "../services/api";

export default function RoutesTable(){
  const [rows,setRows] = useState<any[]>([]);
  useEffect(()=>{ fetchRoutes().then(setRows); },[]);
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-3">Routes</h2>
      <table className="w-full table-auto">
        <thead><tr>
          <th>Route</th><th>Vessel</th><th>Fuel</th><th>Year</th><th>GhgIntensity</th><th>FuelConsumption</th><th>Baseline</th><th>Actions</th>
        </tr></thead>
        <tbody>
          {rows.map(r=>(
            <tr key={r.route_id} className="odd:bg-gray-50">
              <td>{r.route_id}</td>
              <td>{r.vessel_type}</td>
              <td>{r.fuel_type}</td>
              <td>{r.year}</td>
              <td>{r.ghg_intensity}</td>
              <td>{r.fuel_consumption}</td>
              <td>{r.is_baseline? "Yes":"No"}</td>
              <td>
                <button onClick={()=>postBaseline(r.route_id).then(()=>fetchRoutes().then(setRows))} className="px-2 py-1 bg-green-600 text-white rounded">Set Baseline</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
