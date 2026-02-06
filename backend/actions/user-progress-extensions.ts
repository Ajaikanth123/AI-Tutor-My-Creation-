"use server";

import { revalidatePath } from "next/cache";
import { UserProgressService } from "@/services/user-service";
export const buyHint = async (userId: string) => {
    if (!userId) throw new Error("Unauthorized");

    try {
        await UserProgressService.buyHint(userId);

        revalidatePath("/learn");
        revalidatePath("/quests");
        revalidatePath("/store");
        revalidatePath("/quiz"); // Useful if quiz page shows hint count
    } catch (error: any) {
        throw new Error(error.message || "Failed to buy hint");
    }
};

export const buyRetryPass = async (userId: string) => {
    if (!userId) throw new Error("Unauthorized");

    try {
        await UserProgressService.buyRetryPass(userId);

        revalidatePath("/learn");
        revalidatePath("/quests");
        revalidatePath("/store");
        revalidatePath("/quiz");
    } catch (error: any) {
        throw new Error(error.message || "Failed to buy retry pass");
    }
};
export const useHint = async (userId: string) => {
    if (!userId) throw new Error("Unauthorized");

    try {
        await UserProgressService.useHint(userId);

        revalidatePath("/quiz");
        revalidatePath("/learn");
    } catch (error: any) {
        throw new Error(error.message || "Failed to use hint");
    }
};

export const useRetryPass = async (userId: string) => {
    if (!userId) throw new Error("Unauthorized");

    try {
        await UserProgressService.useRetryPass(userId);

        revalidatePath("/quiz");
        revalidatePath("/learn");
        revalidatePath("/store");
    } catch (error: any) {
        throw new Error(error.message || "Failed to use retry pass");
    }
};
