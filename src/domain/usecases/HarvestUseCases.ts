import { HarvestEntry } from "../models/HarvestEntry";
import { IHarvestRepository } from "../repositories/IHarvestRepository";

export class HarvestUseCases {
    constructor(private readonly repo: IHarvestRepository) { }

    addEntry(data: Omit<HarvestEntry, "id" | "createdAt" | "updatedAt">): Promise<HarvestEntry> {
        return this.repo.addEntry(data);
    }

    getAllEntries(ownerUid: string): Promise<HarvestEntry[]> {
        return this.repo.getAllEntries(ownerUid);
    }

    getEntriesByPlot(plotId: string, ownerUid: string): Promise<HarvestEntry[]> {
        return this.repo.getEntriesByPlot(plotId, ownerUid);
    }

    updateEntry(
        id: string,
        data: Partial<Omit<HarvestEntry, "id" | "ownerUid" | "createdAt" | "updatedAt">>
    ): Promise<void> {
        return this.repo.updateEntry(id, data);
    }

    deleteEntry(id: string): Promise<void> {
        return this.repo.deleteEntry(id);
    }
}
