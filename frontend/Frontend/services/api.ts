import axios from "axios";
const API = axios.create({ baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:3000" });

export async function fetchRoutes(){
  const r = await API.get("/routes");
  return r.data;
}
export async function fetchComparison(){
  const r = await API.get("/routes/comparison");
  return r.data;
}
export async function postBaseline(routeId:string){
  return API.post(`/routes/${routeId}/baseline`);
}
export async function getCB(shipId:string, year:number){
  const r = await API.get("/compliance/cb", { params:{ shipId, year }});
  return r.data;
}
export async function createPool(payload:any){
  const r = await API.post("/pools", payload);
  return r.data;
}
// banking methods
export async function getBankRecords(shipId:string, year:number){
  const r = await API.get("/banking/records", { params:{ shipId, year }});
  return r.data;
}
export async function bank(shipId:string, year:number, amount:number){
  return API.post("/banking/bank", { shipId, year, amount });
}
export async function applyBank(shipId:string, year:number, amount:number){
  return API.post("/banking/apply", { shipId, year, amount });
}
