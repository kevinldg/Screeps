export function buildExtensions(spawn: StructureSpawn) {

    const max = CONTROLLER_STRUCTURES[STRUCTURE_EXTENSION][spawn.room.controller.level];

    const existing = spawn.room.find(FIND_STRUCTURES, {
        filter: s => s.structureType === STRUCTURE_EXTENSION
    }).length;

    const offsets = [
        {x: 2, y: 0}, {x: -2, y: 0},
        {x: 0, y: 2}, {x: 0, y: -2},
        {x: 2, y: 2}, {x: -2, y: 2},
        {x: 2, y: -2}, {x: -2, y: -2},
    ];

    for (const o of offsets) {

        if (existing >= max) return;

        const x = spawn.pos.x + o.x;
        const y = spawn.pos.y + o.y;

        spawn.room.createConstructionSite(x, y, STRUCTURE_EXTENSION);
    }
}