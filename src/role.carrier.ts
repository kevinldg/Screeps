export const roleCarrier = {
    run(creep: Creep) {

        if (creep.store.getUsedCapacity() === 0) {
            creep.memory.collecting = true;
        }

        if (creep.store.getFreeCapacity() === 0) {
            creep.memory.collecting = false;
        }

        const source = Game.getObjectById(creep.memory.sourceId) as Source;

        const container = source.pos.findInRange(FIND_STRUCTURES, 1, {
            filter: s => s.structureType === STRUCTURE_CONTAINER
        })[0] as StructureContainer;

        const spawn = Game.spawns["Spawn"];

        if (creep.memory.collecting) {

            const MIN_ENERGY = creep.store.getCapacity();

            if (
                container.store[RESOURCE_ENERGY] < MIN_ENERGY &&
                container.store.getFreeCapacity() > 0
            ) {
                return;
            }

            if (creep.withdraw(container, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
                creep.moveTo(container, { reusePath: 20 });
            }

        } else {

            if (creep.transfer(spawn, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
                creep.moveTo(spawn, { reusePath: 20 });
            }
        }
    }
};