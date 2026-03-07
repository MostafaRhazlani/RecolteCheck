import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth";

import { User } from "@/src/domain/models/User";
import { IAuthRepository } from "@/src/domain/repositories/IAuthRepository";
import { handleFirebaseError, mapFirebaseUser } from "@/src/helpers/FirebaseHelper";
import { FirebaseError } from "firebase/app";
import { auth, database } from "../firebaseConfig";
import { get, ref, set } from "firebase/database";

export class AuthRepository implements IAuthRepository {

    async register(
        firstName: string,
        lastName: string,
        email: string,
        password: string
    ): Promise<User> {
        try {
            const credential = await createUserWithEmailAndPassword(auth, email, password);
            const newUser = mapFirebaseUser(credential.user, firstName, lastName);

            await set(ref(database, `farmers/${newUser.uid}`), newUser);

            return newUser;
        } catch (error) {
            handleFirebaseError(error as FirebaseError);
        }
    }

    async login(email: string, password: string): Promise<User> {
        try {
            const credential = await signInWithEmailAndPassword(auth, email, password);

            const snapshot = await get(ref(database, `farmers/${credential.user.uid}`));

            if (snapshot.exists()) {
                return snapshot.val() as User;
            }

            return mapFirebaseUser(credential.user);
        } catch (error) {
            handleFirebaseError(error as FirebaseError);
        }
    }

    async logout(): Promise<void> {
        try {
            await signOut(auth);
        } catch (error) {
            handleFirebaseError(error as FirebaseError);
        }
    }

    getCurrentUser(): User | null {
        const firebaseUser = auth.currentUser;
        if (!firebaseUser) return null;
        return mapFirebaseUser(firebaseUser);
    }

    async getUserProfile(uid: string): Promise<User | null> {
        const snapshot = await get(ref(database, `farmers/${uid}`));
        return snapshot.exists() ? (snapshot.val() as User) : null;
    }
}

export const authRepository = new AuthRepository();
