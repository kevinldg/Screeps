export const structureTower = {
    run: function() {
        // 1. Array explizit als StructureTower[] definieren
        const towers = Game.spawns["Spawn"].room.find(FIND_STRUCTURES, {
            filter: { structureType: STRUCTURE_TOWER }
        }) as StructureTower[];

        // 2. Natives .forEach statt _.forEach
        towers.forEach(function(tower) {
            const closestDamagedStructure = tower.pos.findClosestByRange(FIND_STRUCTURES, {
                filter: (structure) =>
                    structure.structureType == STRUCTURE_CONTAINER &&
                    structure.hits < structure.hitsMax
            }) as Structure; // 3. repair verlangt meist genau "Structure" statt "AnyStructure"

            if (closestDamagedStructure) {
                tower.repair(closestDamagedStructure);
            }
        });
    }
};
