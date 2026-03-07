import { FirebaseError } from "firebase/app";
import { User } from "@/src/domain/models/User";

function mapFirebaseUser(firebaseUser: import("firebase/auth").User, firstName: string = "", lastName: string = ""): User {
    const displayName = firebaseUser.displayName ?? "";
    const parts = displayName.split(" ");

    return {
        uid: firebaseUser.uid,
        firstName: firstName || parts[0] || "",
        lastName: lastName || parts.slice(1).join(" ") || "",
        email: firebaseUser.email ?? "",
        createdAt: firebaseUser.metadata.creationTime
            ? new Date(firebaseUser.metadata.creationTime).getTime()
            : Date.now(),
        updatedAt: Date.now(),
    };
}

/**
 * Converts Firebase error codes into human-readable messages.
 */
function handleFirebaseError(error: FirebaseError): never {
    if (error instanceof FirebaseError) {
        switch (error.code) {
            case "auth/email-already-in-use":
                throw new Error("This email address is already registered.");
            case "auth/invalid-email":
                throw new Error("Please enter a valid email address.");
            case "auth/weak-password":
                throw new Error("Password must be at least 6 characters.");
            case "auth/user-not-found":
            case "auth/wrong-password":
            case "auth/invalid-credential":
                throw new Error("Incorrect email or password.");
            case "auth/too-many-requests":
                throw new Error("Too many attempts. Please try again later.");
            case "auth/network-request-failed":
                throw new Error("Network error. Please check your connection.");
            default:
                throw new Error(error.message);
        }
    }
    throw new Error("An unexpected error occurred. Please try again.");
}

export {
    mapFirebaseUser,
    handleFirebaseError,
};
