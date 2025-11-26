export class BankingService {
  constructor(private bankRepo:any, private routesRepo:any) {}

  async bankPositiveCB(shipId:string, year:number, amount:number) {
    // Basic validation: amount > 0
    if(amount <= 0) throw new Error("invalid amount");
    await this.bankRepo.bankSurplus(shipId, year, amount);
  }

  async applyBankedSurplus(shipId:string, year:number, amount:number) {
    // Check available total banked
    const records = await this.bankRepo.getRecords(shipId, year);
    const available = records.reduce((s:any,r:any)=>s + Number(r.amount_gco2eq), 0);
    if(amount > available) throw new Error("insufficient banked");
    await this.bankRepo.applyBank(shipId, year, amount);
  }
}
