export const roleBuilder = {
    run: (creep: Creep) => {
        // Check: Hat der Creep Energie?
        if (creep.store[RESOURCE_ENERGY] === 0) {
            creep.memory.building = false;
        }

        if (creep.store.getFreeCapacity() === 0) {
            creep.memory.building = true;
        }

        if (creep.memory.building) {
            // Suche nach Baustellen
            const target = creep.pos.findClosestByPath(FIND_CONSTRUCTION_SITES);

            if (target) {
                if (creep.build(target) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(target, { visualizePathStyle: { stroke: '#ffffff' } });
                }
            } else {
                // Kein Bauziel: optional upgraden
                const controller = creep.room.controller;
                if (controller) {
                    if (creep.upgradeController(controller) === ERR_NOT_IN_RANGE) {
                        creep.moveTo(controller, { visualizePathStyle: { stroke: '#ffaa00' } });
                    }
                }
            }
        } else {
            // Energie nachladen
            const source = creep.pos.findClosestByPath(FIND_STRUCTURES, {
                filter: (s: AnyStructure) =>
                    (s.structureType === STRUCTURE_CONTAINER || s.structureType === STRUCTURE_STORAGE) &&
                    s.store[RESOURCE_ENERGY] > 0
            });

            if (source) {
                if (creep.withdraw(source, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(source, { visualizePathStyle: { stroke: '#00ff00' } });
                }
            } else {
                // Fallback: direkte Source harvesten
                const energySource = creep.pos.findClosestByPath(FIND_SOURCES);
                if (energySource && creep.harvest(energySource[0]) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(energySource[0], { visualizePathStyle: { stroke: '#00ff00' } });
                }
            }
        }
    }
};