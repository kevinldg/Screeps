import * as _ from "lodash";
import { getPathLength } from "./pathing";
import { calculateCarriersNeeded } from "./economy";
import { ensureContainer } from "./building";

function count(role: string, sourceId: string) {
    return _.filter(Game.creeps, c =>
        c.memory.role === role && c.memory.sourceId === sourceId
    ).length;
}

export function manageSource(source: Source, spawn: StructureSpawn) {

    if (spawn.spawning) return;

    ensureContainer(source);

    const pathLength = getPathLength(spawn.pos, source.pos, `path-${source.id}`);

    const neededCarriers = calculateCarriersNeeded(pathLength, 4);

    const harvesters = count("harvester", source.id);
    const carriers = count("carrier", source.id);

    if (harvesters < 1) {
        spawn.spawnCreep(
            [WORK, WORK, WORK, WORK, WORK, MOVE],
            `harv-${Game.time}`,
            { memory: { role: "harvester", sourceId: source.id } }
        );
        return;
    }

    if (carriers < neededCarriers) {
        spawn.spawnCreep(
            [CARRY, CARRY, CARRY, CARRY, MOVE, MOVE],
            `car-${Game.time}`,
            { memory: { role: "carrier", sourceId: source.id } }
        );
    }
}