import { Plot } from "../models/Plot";

export interface IPlotRepository {
    addPlot(plot: Omit<Plot, "id" | "ownerUid" | "createdAt" | "updatedAt">): Promise<Plot>;
    getPlotsByOwner(ownerUid: string): Promise<Plot[]>;
    updatePlot(id: string, data: Partial<Omit<Plot, "id" | "ownerUid" | "createdAt" | "updatedAt">>): Promise<void>;
    deletePlot(id: string): Promise<void>;
}