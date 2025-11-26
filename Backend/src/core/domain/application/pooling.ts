export class PoolingService {
  constructor(private poolRepo:any, private routesRepo:any) {}

  async createPool(year:number, members:any[]) {
    // validate sum(cb_before) >= 0
    const sum = members.reduce((s:number,m:any) => s + Number(m.cb_before), 0);
    if(sum < 0) throw new Error("Sum(adjustedCB) must be >= 0");
    // greedy allocation: sort desc by cb (surplus) and transfer to deficits
    const sorted = [...members].sort((a,b)=>b.cb_before - a.cb_before);
    // naive allocation: try to zero deficits
    let surplusList = sorted.filter(m=>m.cb_before>0);
    let deficitList = sorted.filter(m=>m.cb_before<0);
    for(const deficit of deficitList){
      let need = Math.abs(deficit.cb_before);
      for(const s of surplusList){
        if(need <= 0) break;
        const take = Math.min(s.cb_before, need);
        s.cb_before -= take;
        need -= take;
      }
      deficit.cb_after = -need === 0 ? 0 : -(need);
    }
    // For simplicity finalize cb_after for all
    const membersWithAfter = sorted.map(m => ({ shipId: m.shipId, cb_before: m.cb_before, cb_after: m.cb_after ?? m.cb_before }));
    const pool = await this.poolRepo.createPool(year, membersWithAfter);
    return pool;
  }
}
