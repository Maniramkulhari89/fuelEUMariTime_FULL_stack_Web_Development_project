import { Router } from "express";
import { createPostgresRepositories } from "../outbound/postgres/routesRepository";
import { ComputeComparison } from "../../../core/application/computeComparison";
import { ComputeCB } from "../../../core/application/computeCB";
import { BankingService } from "../../../core/application/banking";
import { PoolingService } from "../../../core/application/pooling";
import { createPgClient } from "../outbound/postgres/client";

export async function createRoutes() {
  const router = Router();
  const client = createPgClient();
  const repos = createPostgresRepositories(client);

  const computeComparison = new ComputeComparison(repos.routesRepo);
  const computeCB = new ComputeCB(repos.routesRepo);
  const bankingService = new BankingService(repos.bankRepo, repos.routesRepo);
  const poolingService = new PoolingService(repos.poolRepo, repos.routesRepo);

  // GET /routes
  router.get("/routes", async (req, res) => {
    const rows = await repos.routesRepo.getAllRoutes();
    return res.json(rows);
  });

  // POST /routes/:id/baseline
  router.post("/routes/:id/baseline", async (req, res) => {
    const id = req.params.id;
    await repos.routesRepo.setBaseline(id);
    return res.json({ ok: true });
  });

  // GET /routes/comparison
  router.get("/routes/comparison", async (req, res) => {
    const data = await computeComparison.execute();
    return res.json(data);
  });

  // GET /compliance/cb
  router.get("/compliance/cb", async (req, res) => {
    const { shipId, year } = req.query as any;
    if(!shipId || !year) return res.status(400).json({error:"shipId & year required"});
    const cb = await computeCB.computeForShip(String(shipId), Number(year));
    return res.json(cb);
  });

  // GET /compliance/adjusted-cb
  router.get("/compliance/adjusted-cb", async (req, res) => {
    const { shipId, year } = req.query as any;
    if(!shipId || !year) return res.status(400).json({error:"shipId & year required"});
    const adjusted = await repos.routesRepo.getAdjustedCB(Number(year), String(shipId));
    return res.json(adjusted);
  });

  // Banking endpoints
  router.get("/banking/records", async (req,res) => {
    const { shipId, year } = req.query as any;
    return res.json(await repos.bankRepo.getRecords(String(shipId), Number(year)));
  });

  router.post("/banking/bank", async (req,res) => {
    const { shipId, year, amount } = req.body;
    if(!shipId || !year || typeof amount !== "number") return res.status(400).json({error:"invalid"});
    await bankingService.bankPositiveCB(String(shipId), Number(year), amount);
    return res.json({ok:true});
  });

  router.post("/banking/apply", async (req,res) => {
    const { shipId, year, amount } = req.body;
    if(!shipId || !year || typeof amount !== "number") return res.status(400).json({error:"invalid"});
    await bankingService.applyBankedSurplus(String(shipId), Number(year), amount);
    return res.json({ok:true});
  });

  // Pools
  router.post("/pools", async (req,res) => {
    const { year, members } = req.body;
    // members: [{ shipId, cb_before }]
    if(!year || !Array.isArray(members)) return res.status(400).json({error:"invalid"});
    const pool = await poolingService.createPool(Number(year), members);
    return res.json(pool);
  });

  return router;
}
