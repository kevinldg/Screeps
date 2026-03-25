import { roleHarvester } from "./role.harvester";
import { roleCarrier } from "./role.carrier";
import { roleBuilder } from "./role.builder";
import { runSpawnManager } from "./manager.spawn";

export const loop = function () {

    const spawn = Game.spawns["Spawn1"];

    // 🧠 Spawn Logic
    runSpawnManager(spawn);

    // 🤖 Creeps
    for (const name in Game.creeps) {

        const creep = Game.creeps[name];

        if (creep.memory.role === "harvester") {
            roleHarvester.run(creep);
        }

        if (creep.memory.role === "carrier") {
            roleCarrier.run(creep);
        }

        if (creep.memory.role === "builder") {
            roleBuilder.run(creep);
        }

    }
};