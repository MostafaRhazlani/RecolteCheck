import { plotRepository } from "@/src/data/firebase/repositories/PlotRepository";
import { Plot } from "@/src/domain/models/Plot";
import { PlotUseCases } from "@/src/domain/usecases/PlotUseCases";
import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from "react";
import { useAuth } from "./AuthContext";

type AddPlotInput = Omit<Plot, "id" | "ownerUid" | "createdAt" | "updatedAt">;
type UpdatePlotInput = Partial<AddPlotInput>;

interface PlotContextValue {
    plots: Plot[];
    isLoading: boolean;
    error: string | null;
    addPlot: (data: AddPlotInput) => Promise<Plot>;
    updatePlot: (id: string, data: UpdatePlotInput) => Promise<void>;
    deletePlot: (id: string) => Promise<void>;
    refreshPlots: () => Promise<void>;
}

const PlotContext = createContext<PlotContextValue | null>(null);
const plotUseCases = new PlotUseCases(plotRepository);

export function PlotProvider({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();
    const [plots, setPlots] = useState<Plot[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const refreshPlots = useCallback(async () => {
        if (!user) return;
        setIsLoading(true);
        setError(null);
        try {
            const data = await plotUseCases.getPlotsByOwner(user.uid);
            setPlots(data);
        } catch (e: any) {
            setError(e?.message ?? "Failed to fetch plots");
        } finally {
            setIsLoading(false);
        }
    }, [user]);

    // Load plots whenever the authenticated user changes
    useEffect(() => {
        refreshPlots();
    }, [refreshPlots]);

    const addPlot = async (data: AddPlotInput): Promise<Plot> => {
        const plot = await plotUseCases.addPlot(data);
        setPlots((prev) => [...prev, plot]);
        return plot;
    };

    const updatePlot = async (id: string, data: UpdatePlotInput): Promise<void> => {
        await plotUseCases.updatePlot(id, data);
        setPlots((prev) =>
            prev.map((p) =>
                p.id === id ? { ...p, ...data, updatedAt: Date.now() } : p
            )
        );
    };

    const deletePlot = async (id: string): Promise<void> => {
        await plotUseCases.deletePlot(id);
        setPlots((prev) => prev.filter((p) => p.id !== id));
    };

    return (
        <PlotContext.Provider
            value={{ plots, isLoading, error, addPlot, updatePlot, deletePlot, refreshPlots }}
        >
            {children}
        </PlotContext.Provider>
    );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function usePlots(): PlotContextValue {
    const ctx = useContext(PlotContext);
    if (!ctx) throw new Error("usePlots must be used inside <PlotProvider>");
    return ctx;
}
