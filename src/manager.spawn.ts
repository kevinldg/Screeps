import * as _ from "lodash";
import { manageSource } from "./manager.source";
import { buildExtensions } from "./planner.base";

export function runSpawnManager(spawn: StructureSpawn) {
    // if (spawn.isActive()) return; // Wenn der Spawn bereits etwas produziert, brich ab

    const sources = spawn.room.find(FIND_SOURCES);

    for (const source of sources) {
        manageSource(source, spawn);
    }

    // Wenn der Spawn nach manageSource beschäftigt ist, springe raus
    // if (spawn.isActive()) return;

    // Suche nach Baustellen (Construction Sites) im Raum
    const constructionSites = spawn.room.find(FIND_CONSTRUCTION_SITES);

    // Zähle, wie viele Builder aktuell existieren
    const builders = _.filter(Game.creeps, (creep) => creep.memory.role === 'builder');

    // Spawne einen Builder, wenn es Baustellen gibt und wir noch nicht das Limit (hier z. B. 2) erreicht haben
    if (constructionSites.length > 0 && builders.length < 2) {
        spawn.spawnCreep(
            [WORK, CARRY, MOVE, MOVE], // Passe den Body entsprechend der verfügbaren Energie in deinem Raum an
            `builder-${Game.time}`,
            { memory: { role: 'builder' } }
        );
        return;
    }

    buildExtensions(spawn);
}
