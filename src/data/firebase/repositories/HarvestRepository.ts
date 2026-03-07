import { HarvestEntry } from "@/src/domain/models/HarvestEntry";
import { IHarvestRepository } from "@/src/domain/repositories/IHarvestRepository";
import { handleFirebaseError } from "@/src/helpers/FirebaseHelper";
import { FirebaseError } from "firebase/app";
import { get, push, ref, remove, set, update } from "firebase/database";
import { auth, database } from "../firebaseConfig";

export class HarvestRepository implements IHarvestRepository {

    private requireOwnUid(): string {
        const uid = auth.currentUser?.uid;
        if (!uid) throw new Error("Not authenticated. Please sign in again.");
        return uid;
    }

    /** Path: harvests/<ownerUid>/<harvestId> */
    private harvestsRef(ownerUid: string) {
        return ref(database, `harvests/${ownerUid}`);
    }

    private harvestRef(ownerUid: string, harvestId: string) {
        return ref(database, `harvests/${ownerUid}/${harvestId}`);
    }

    async addEntry(
        data: Omit<HarvestEntry, "id" | "createdAt" | "updatedAt">
    ): Promise<HarvestEntry> {
        try {
            const ownerUid = this.requireOwnUid();
            if (data.ownerUid !== ownerUid) {
                throw new Error("Access denied: ownerUid mismatch.");
            }

            const now = Date.now();
            const newRef = push(this.harvestsRef(ownerUid));
            const entry: HarvestEntry = {
                id: newRef.key!,
                ...data,
                createdAt: now,
                updatedAt: now,
            };

            await set(newRef, entry);
            return entry;
        } catch (error) {
            handleFirebaseError(error as FirebaseError);
        }
    }

    async getAllEntries(ownerUid: string): Promise<HarvestEntry[]> {
        try {
            const currentUid = this.requireOwnUid();
            if (currentUid !== ownerUid) {
                throw new Error("Access denied: you can only view your own harvests.");
            }
            const snapshot = await get(this.harvestsRef(ownerUid));
            if (!snapshot.exists()) return [];
            return Object.values(snapshot.val()) as HarvestEntry[];
        } catch (error) {
            handleFirebaseError(error as FirebaseError);
        }
    }

    async getEntriesByPlot(plotId: string, ownerUid: string): Promise<HarvestEntry[]> {
        try {
            const currentUid = this.requireOwnUid();
            if (currentUid !== ownerUid) {
                throw new Error("Access denied: you can only view your own harvests.");
            }

            const snapshot = await get(this.harvestsRef(ownerUid));
            if (!snapshot.exists()) return [];

            const all = Object.values(snapshot.val()) as HarvestEntry[];
            return all.filter((e) => e.plotId === plotId);
        } catch (error) {
            handleFirebaseError(error as FirebaseError);
        }
    }

    async updateEntry(
        id: string,
        data: Partial<Omit<HarvestEntry, "id" | "ownerUid" | "createdAt" | "updatedAt">>
    ): Promise<void> {
        try {
            const ownerUid = this.requireOwnUid();

            const snapshot = await get(this.harvestRef(ownerUid, id));
            if (!snapshot.exists()) throw new Error("Harvest entry not found.");
            const existing = snapshot.val() as HarvestEntry;
            if (existing.ownerUid !== ownerUid) {
                throw new Error("Access denied: you can only edit your own harvests.");
            }

            await update(this.harvestRef(ownerUid, id), {
                ...data,
                updatedAt: Date.now(),
            });
        } catch (error) {
            handleFirebaseError(error as FirebaseError);
        }
    }

    async deleteEntry(id: string): Promise<void> {
        try {
            const ownerUid = this.requireOwnUid();

            const snapshot = await get(this.harvestRef(ownerUid, id));
            if (!snapshot.exists()) throw new Error("Harvest entry not found.");
            const existing = snapshot.val() as HarvestEntry;
            if (existing.ownerUid !== ownerUid) {
                throw new Error("Access denied: you can only delete your own harvests.");
            }

            await remove(this.harvestRef(ownerUid, id));
        } catch (error) {
            handleFirebaseError(error as FirebaseError);
        }
    }
}

export const harvestRepository = new HarvestRepository();
