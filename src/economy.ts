export function calculateCarriersNeeded(pathLength: number, carryParts: number): number {
    const roundTrip = pathLength * 2;
    const capacity = carryParts * 50;

    const energyPerTick = capacity / roundTrip;

    return Math.ceil(10 / energyPerTick);
}