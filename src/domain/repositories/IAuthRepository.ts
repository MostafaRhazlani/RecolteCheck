import { User } from "../models/User";

export interface IAuthRepository {
    register(firstName: string, lastName: string, email: string, password: string): Promise<User>;
    login(email: string, password: string): Promise<User>;
    logout(): Promise<void>;
    getCurrentUser(): User | null;
}
