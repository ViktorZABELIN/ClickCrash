export class EconomyManager {
  money = 0;
  totalEarned = 0;

  canAfford(cost: number): boolean {
    return this.money >= cost;
  }

  add(amount: number): void {
    this.money += amount;
    this.totalEarned += amount;
  }

  spend(amount: number): boolean {
    if (!this.canAfford(amount)) return false;
    this.money -= amount;
    return true;
  }

  resetRun(): void {
    this.money = 0;
    this.totalEarned = 0;
  }
}
