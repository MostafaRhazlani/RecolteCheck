import { HarvestEntry } from "../models/HarvestEntry";

export interface IHarvestRepository {
    addEntry(entry: Omit<HarvestEntry, "id" | "createdAt" | "updatedAt">): Promise<HarvestEntry>;
    updateEntry(id: string, data: Partial<Omit<HarvestEntry, "id" | "ownerUid" | "createdAt" | "updatedAt">>): Promise<void>;
    getEntriesByPlot(plotId: string, ownerUid: string): Promise<HarvestEntry[]>;
    getAllEntries(ownerUid: string): Promise<HarvestEntry[]>;
    deleteEntry(id: string): Promise<void>;
}
