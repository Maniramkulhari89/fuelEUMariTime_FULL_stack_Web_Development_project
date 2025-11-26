import { Pool } from "pg";
import { RouteRow } from "../../../core/domain/types";

export function createPostgresRepositories(client: Pool) {
  return {
    routesRepo: new RoutesRepository(client),
    bankRepo: new BankingRepository(client),
    poolRepo: new PoolsRepository(client)
  };
}

export class RoutesRepository {
  constructor(private client: Pool) {}

  async getAllRoutes(): Promise<RouteRow[]> {
    const res = await this.client.query(`SELECT * FROM routes ORDER BY route_id`);
    return res.rows;
  }

  async setBaseline(routeId: string) {
    // set all routes is_baseline false then set given true
    await this.client.query(`UPDATE routes SET is_baseline = false`);
    await this.client.query(`UPDATE routes SET is_baseline = true WHERE route_id = $1`, [routeId]);
  }

  async getBaseline(): Promise<RouteRow | null> {
    const res = await this.client.query(`SELECT * FROM routes WHERE is_baseline = true LIMIT 1`);
    return res.rows[0] ?? null;
  }

  async getComparisonData(): Promise<RouteRow[]> {
    const res = await this.client.query(`SELECT * FROM routes`);
    return res.rows;
  }

  async getRouteByShipId(shipId: string, year: number) {
    const res = await this.client.query(`SELECT * FROM ship_compliance WHERE ship_id=$1 AND year=$2 LIMIT 1`, [shipId, year]);
    return res.rows[0];
  }

  async getAdjustedCB(year:number, shipId?:string) {
    // simplified: return ship_compliance adjusted values after bank applied
    const q = shipId ? `SELECT * FROM ship_compliance WHERE ship_id=$1 AND year=$2` : `SELECT * FROM ship_compliance WHERE year=$1`;
    const res = shipId ? await this.client.query(q, [shipId, year]) : await this.client.query(q, [year]);
    return res.rows;
  }
}

export class BankingRepository {
  constructor(private client: Pool) {}
  async bankSurplus(shipId:string, year:number, amount:number) {
    await this.client.query(`INSERT INTO bank_entries (ship_id, year, amount_gco2eq) VALUES ($1,$2,$3)`, [shipId, year, amount]);
  }
  async getRecords(shipId:string, year:number){
    const res = await this.client.query(`SELECT * FROM bank_entries WHERE ship_id=$1 AND year=$2`, [shipId, year]);
    return res.rows;
  }
  async applyBank(shipId:string, year:number, amount:number){
    // Simplified: record a negative bank apply
    await this.client.query(`INSERT INTO bank_entries (ship_id, year, amount_gco2eq) VALUES ($1,$2,$3)`, [shipId, year, -Math.abs(amount)]);
  }
}

export class PoolsRepository {
  constructor(private client: Pool) {}
  async createPool(year:number, members:any[]) {
    const res = await this.client.query(`INSERT INTO pools (year, created_at) VALUES ($1, NOW()) RETURNING id`, [year]);
    const poolId = res.rows[0].id;
    for(const m of members) {
      await this.client.query(`INSERT INTO pool_members (pool_id, ship_id, cb_before, cb_after) VALUES ($1,$2,$3,$4)`, [poolId, m.shipId, m.cb_before, m.cb_after ?? m.cb_before]);
    }
    return { poolId };
  }
}
