import { RoutesRepository } from "../../adapters/outbound/postgres/routesRepository";

export class ComputeComparison {
  constructor(private routesRepo: any) {}

  async execute() {
    const baseline = await this.routesRepo.getBaseline();
    const all = await this.routesRepo.getComparisonData();
    const baselineIntensity = baseline?.ghg_intensity ?? 0;

    const rows = all.map((r:any) => {
      const percentDiff = ((r.ghg_intensity / baselineIntensity) - 1) * 100;
      const compliant = r.ghg_intensity <= baselineIntensity * 1.02; // as spec uses 2% margin
      return {
        routeId: r.route_id,
        ghgIntensity: r.ghg_intensity,
        percentDiff,
        compliant
      };
    });
    return { baseline: baseline?.route_id, baselineIntensity, rows };
  }
}
