export const roleHarvester = {
    run(creep: Creep) {
        const source = Game.getObjectById(creep.memory.sourceId) as Source;

        const container = source.pos.findInRange(FIND_STRUCTURES, 1, {
            filter: s => s.structureType === STRUCTURE_CONTAINER
        })[0] as StructureContainer;

        if (!container) {
            creep.moveTo(source);
            creep.harvest(source);
            return;
        }

        if (!creep.pos.isEqualTo(container.pos)) {
            creep.moveTo(container);
            return;
        }

        creep.harvest(source);
    }
};