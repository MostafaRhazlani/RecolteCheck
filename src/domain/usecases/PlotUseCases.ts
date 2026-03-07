import { Plot } from "../models/Plot";
import { IPlotRepository } from "../repositories/IPlotRepository";

export class PlotUseCases {
    constructor(private readonly repo: IPlotRepository) { }

    addPlot(data: Omit<Plot, "id" | "ownerUid" | "createdAt" | "updatedAt">): Promise<Plot> {
        return this.repo.addPlot(data);
    }

    getPlotsByOwner(ownerUid: string): Promise<Plot[]> {
        return this.repo.getPlotsByOwner(ownerUid);
    }

    updatePlot(
        id: string,
        data: Partial<Omit<Plot, "id" | "ownerUid" | "createdAt" | "updatedAt">>
    ): Promise<void> {
        return this.repo.updatePlot(id, data);
    }

    deletePlot(id: string): Promise<void> {
        return this.repo.deletePlot(id);
    }
}