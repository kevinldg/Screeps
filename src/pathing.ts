export const getPathLength = (from: RoomPosition, to: RoomPosition, key: string): number => {

    if (!Memory.paths) Memory.paths = {};

    if (!Memory.paths[key]) {
        const path = from.findPathTo(to, { ignoreCreeps: true });
        Memory.paths[key] = path.length;
    }

    return Memory.paths[key];
}