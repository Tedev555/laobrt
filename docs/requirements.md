# BRT Vientiane Application — Functional Requirements

> **Context:** Requirements aligned with the BRT infrastructure launched on **March 10, 2026**, and the digital habits of Lao users (heavy reliance on BCEL One and QR payments).

---

## 2. Route Planning & Navigation

- **Multi-Modal Trip Planner:** Users shall be able to input a "Start" and "End" point to receive a BRT route.
- **Static Schedule Access:** The app shall provide a full timetable for the Dongdok–Talat Sao corridor, including peak hour (6–7 min) and off-peak (10–15 min) frequencies.
- **Station Information:** For each of the 19 current stations (e.g., Patuxay, National University), the app shall list nearby landmarks and connecting bus lines.

---

## 3. User Account & Localization

- **Bilingual Interface:** The app shall support Lao and English languages, with a toggle available in the main settings.
- **Favorites:** Users shall be able to save frequently used routes (e.g., "Home to University") for one-tap access to arrival times.
- **Feedback / Reporting:** A dedicated module for users to report issues such as broken station facilities, air conditioning problems on buses, or vehicles illegally parked in the BRT lane.

---

## 4. Non-Functional Requirements (Performance)

| Requirement | Specification |
|---|---|
| **Offline Mode** | The app shall cache the latest schedule and map data so that it remains functional even when the user has a poor 4G/5G connection. |
| **Latency** | Real-time bus locations must update at least every **15 seconds** to ensure accuracy for the user. |
| **Security** | Payment data and user travel history must be encrypted, complying with the **Lao Law on Data Protection**. |
