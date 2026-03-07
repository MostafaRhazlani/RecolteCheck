import { harvestRepository } from "@/src/data/firebase/repositories/HarvestRepository";
import { HarvestEntry } from "@/src/domain/models/HarvestEntry";
import { HarvestUseCases } from "@/src/domain/usecases/HarvestUseCases";
import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from "react";
import { useAuth } from "./AuthContext";

type AddHarvestInput = Omit<HarvestEntry, "id" | "ownerUid" | "createdAt" | "updatedAt">;
type UpdateHarvestInput = Partial<AddHarvestInput>;

interface HarvestContextValue {
    harvests: HarvestEntry[];
    isLoading: boolean;
    error: string | null;
    getHarvestsForPlot: (plotId: string) => HarvestEntry[];
    addEntry: (data: AddHarvestInput) => Promise<HarvestEntry>;
    updateEntry: (id: string, data: UpdateHarvestInput) => Promise<void>;
    deleteEntry: (id: string) => Promise<void>;
}

const HarvestContext = createContext<HarvestContextValue | null>(null);
const harvestUseCases = new HarvestUseCases(harvestRepository);

export function HarvestProvider({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();
    const [harvests, setHarvests] = useState<HarvestEntry[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadAll = useCallback(async () => {
        if (!user) { setHarvests([]); return; }
        setIsLoading(true);
        setError(null);
        try {
            const data = await harvestUseCases.getAllEntries(user.uid);
            setHarvests(data);
        } catch (e: any) {
            setError(e?.message ?? "Failed to load harvests");
        } finally {
            setIsLoading(false);
        }
    }, [user]);

    useEffect(() => { loadAll(); }, [loadAll]);

    const getHarvestsForPlot = (plotId: string) => harvests.filter((h) => h.plotId === plotId);

    const addEntry = async (data: AddHarvestInput): Promise<HarvestEntry> => {
        if (!user) throw new Error("Not authenticated");
        const entry = await harvestUseCases.addEntry({ ...data, ownerUid: user.uid });
        setHarvests((prev) => [entry, ...prev]);
        return entry;
    };

    const updateEntry = async (id: string, data: UpdateHarvestInput): Promise<void> => {
        await harvestUseCases.updateEntry(id, data);
        setHarvests((prev) =>
            prev.map((h) => (h.id === id ? { ...h, ...data, updatedAt: Date.now() } : h))
        );
    };

    const deleteEntry = async (id: string): Promise<void> => {
        await harvestUseCases.deleteEntry(id);
        setHarvests((prev) => prev.filter((h) => h.id !== id));
    };

    return (
        <HarvestContext.Provider
            value={{ harvests, isLoading, error, getHarvestsForPlot, addEntry, updateEntry, deleteEntry }}
        >
            {children}
        </HarvestContext.Provider>
    );
}

export function useHarvests(): HarvestContextValue {
    const ctx = useContext(HarvestContext);
    if (!ctx) throw new Error("useHarvests must be used inside <HarvestProvider>");
    return ctx;
}
