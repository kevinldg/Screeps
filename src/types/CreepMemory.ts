// Das Interface für die Creeps
interface CreepMemory {
    role?: string;
    building?: boolean;
    collecting?: boolean;
    upgrading?: boolean;
    repairing?: boolean;
    sourceId?: string | null;
}

// Das Interface für den globalen Speicher
interface Memory {
    paths?: any;
    creeps: {[name: string]: CreepMemory};
    powerCreeps: {[name: string]: PowerCreepMemory};
    flags: {[name: string]: FlagMemory};
    rooms: {[name: string]: RoomMemory};
    spawns: {[name: string]: SpawnMemory};
}