export const structureTower = {
    run: function() {
        const towers = Game.spawns["Spawn"].room.find(FIND_STRUCTURES, {
            filter: { structureType: STRUCTURE_TOWER }
        });

        //@ts-ignore
        _.forEach(towers, function(tower) {
            const closestDamagedStructure = tower.pos.findClosestByRange(FIND_STRUCTURES, {
                filter: (structure) =>
                    structure.structureType == STRUCTURE_CONTAINER &&
                    structure.hits < structure.hitsMax
            });

            if (closestDamagedStructure) {
                tower.repair(closestDamagedStructure);
            }
        })
    }
};