# Project Upgrade Report: Gamification & Store System

**Date:** 2026-02-01
**Author:** AI Assistant
**Status:** In Progress (Store & Resources Done, Quest Logic Pending)

## 1. Executive Summary
We have successfully implemented the core resource management and monetization (simulated) features for the learning platform. This includes a robust "Heart" system where refills are dynamically priced, and a "Store" that allows users to purchase consumables (Hints, Retry Passes) using earned coins. The configuration has been centralized to support easy tuning of game mechanics.

## 2. Key Features Implemented

### A. Dynamic Heart Refill System
*   **Problem:** Heart refills were a static "50 coins for full health" transaction, which felt rigid.
*   **Solution:** Implemented a pay-per-heart model.
*   **Mechanic:**
    *   Cost is calculated as `(MAX_HEARTS - Current_Hearts) * 20 coins`.
    *   UI updates dynamically (e.g., "Recall 3 hearts for 60 coins").
*   **Code Impact:** `backend/services/user-service.ts` (refillHearts logic), `app/(main)/store/page.tsx` (UI).

### B. Extended Store Inventory
*   **New Items Added:**
    *   **Hints (10 coins):** Consumable item to get help during quizzes.
    *   **Retry Passes (30 coins):** Allows retrying a failed quiz instantly without waiting or spending hearts.
*   **Implementation:**
    *   Added database fields `hints` and `retryPasses` to the User schema.
    *   Created secure Server Actions (`buyHint`, `buyRetryPass`) to handle transactions.
    *   Added visual cards in the Store UI with ownership counters.

### C. Centralized Game Configuration
*   **File:** `GAME_DESIGN.json` (Source of Truth) & `shared/constants.ts` (Code Constants).
*   **Benefit:** Game designers can tweak prices (e.g., raise hint cost to 15) in one file (`constants.ts`) without touching backend logic.

## 3. Technical Implementation Details

| Layer | Changes Made |
| :--- | :--- |
| **Database** | Extended `UserProgress` schema to include `hints` (number) and `retryPasses` (number). Data migration (auto-init to 0) handled in service layer. |
| **Backend** | Enhanced `UserProgressService` with specific transaction methods (`buyHint`, `buyRetryPass`). Added strict server-side validation for insufficient funds. |
| **Frontend** | Updated Store Page with new cards. Implemented `useTransition` for smooth optimistic UI updates on purchase. Added responsive design for mobile views. |
| **Config** | Created `GAME_DESIGN.json` for full spec and `GAME_CONFIG` export in `shared/constants.ts` for runtime usage. |

## 4. Next Steps (Pending)

1.  **Usage Implementation:**
    *   The "Hint" button needs to be added to the Quiz interface (`app/lesson/page.tsx`).
    *   The "Retry Pass" logic needs to consume the item upon quiz failure.
2.  **Revision Quests:**
    *   Implement the logic where failing a quiz unlocks a specific repair quest.
    *   Implement the "Heart Refund" reward for completing these quests.

## 5. File Manifest
*   `GAME_DESIGN.json`: Full mechanics specification.
*   `shared/constants.ts`: Runtime configuration.
*   `backend/services/user-service.ts`: Core business logic.
*   `backend/actions/user-progress-extensions.ts`: New server actions.
*   `app/(main)/store/page.tsx`: Updated frontend interface.
