import { Plot } from "@/src/domain/models/Plot";
import { IPlotRepository } from "@/src/domain/repositories/IPlotRepository";
import { handleFirebaseError } from "@/src/helpers/FirebaseHelper";
import { FirebaseError } from "firebase/app";
import { get, push, ref, remove, set, update } from "firebase/database";
import { auth, database } from "../firebaseConfig";

export class PlotRepository implements IPlotRepository {

    private requireOwnUid(): string {
        const uid = auth.currentUser?.uid;
        if (!uid) throw new Error("Not authenticated. Please sign in again.");
        return uid;
    }

    /** Collection path: plots/<ownerUid>/<plotId> */
    private plotsRef(ownerUid: string) {
        return ref(database, `plots/${ownerUid}`);
    }

    private plotRef(ownerUid: string, plotId: string) {
        return ref(database, `plots/${ownerUid}/${plotId}`);
    }

    async addPlot(
        data: Omit<Plot, "id" | "ownerUid" | "createdAt" | "updatedAt">
    ): Promise<Plot> {
        try {
            const ownerUid = this.requireOwnUid();
            const now = Date.now();
            const newRef = push(this.plotsRef(ownerUid));
            const plot: Plot = {
                id: newRef.key!,
                ownerUid,
                ...data,
                createdAt: now,
                updatedAt: now,
            };

            await set(newRef, plot);
            return plot;
        } catch (error) {
            handleFirebaseError(error as FirebaseError);
        }
    }

    async getPlotsByOwner(ownerUid: string): Promise<Plot[]> {
        try {
            // Farmer can only control their own plots
            const currentUid = this.requireOwnUid();
            if (currentUid !== ownerUid) {
                throw new Error("Access denied: you can only view your own plots.");
            }

            const snapshot = await get(this.plotsRef(ownerUid));
            if (!snapshot.exists()) return [];
            return Object.values(snapshot.val()) as Plot[];
        } catch (error) {
            handleFirebaseError(error as FirebaseError);
        }
    }

    async updatePlot(
        id: string,
        data: Partial<Omit<Plot, "id" | "ownerUid" | "createdAt" | "updatedAt">>
    ): Promise<void> {
        try {
            const ownerUid = this.requireOwnUid();

            // Verify ownership before editing
            const snapshot = await get(this.plotRef(ownerUid, id));
            if (!snapshot.exists()) throw new Error("Plot not found.");
            const existing = snapshot.val() as Plot;
            if (existing.ownerUid !== ownerUid) {
                throw new Error("Access denied: you can only edit your own plots.");
            }

            await update(this.plotRef(ownerUid, id), {
                ...data,
                updatedAt: Date.now(),
            });
        } catch (error) {
            handleFirebaseError(error as FirebaseError);
        }
    }

    async deletePlot(id: string): Promise<void> {
        try {
            const ownerUid = this.requireOwnUid();

            // Verify ownership before deleting
            const snapshot = await get(this.plotRef(ownerUid, id));
            if (!snapshot.exists()) throw new Error("Plot not found.");
            const existing = snapshot.val() as Plot;
            if (existing.ownerUid !== ownerUid) {
                throw new Error("Access denied: you can only delete your own plots.");
            }

            await remove(this.plotRef(ownerUid, id));
        } catch (error) {
            handleFirebaseError(error as FirebaseError);
        }
    }
}

export const plotRepository = new PlotRepository();
