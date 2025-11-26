import React, { useEffect, useState } from "react";
import { fetchComparison } from "../services/api";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function CompareTab(){
  const [data,setData] = useState<any>({});
  useEffect(()=>{ fetchComparison().then(setData); },[]);
  const rows = data.rows || [];
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Compare</h2>
      <div className="bg-white p-4 rounded shadow mb-4">
        <p>Baseline: {data.baseline} ({data.baselineIntensity})</p>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={rows}>
            <XAxis dataKey="routeId" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="ghgIntensity" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
