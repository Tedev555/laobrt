# BRT Vientiane Application — Functional Requirements

> **Context:** Requirements aligned with the BRT infrastructure launched on **March 10, 2026**.

---

## Tech Stack

- **Mobile Frontend:** Flutter (mobile app)
- **Web Frontend:** Next.js + React (web application)
- **Backend:** Golang
- **Database:** PostgreSQL

---

## 1. Bus Schedule

- **Static Schedule Access:** The app shall display the timetable for the Dongdok–Talat Sao corridor, including peak hour (6–7 min) and off-peak (10–15 min) frequencies.

---

## 2. Station Locations

- **Station Map:** The app shall display an interactive map showing all 19 BRT stations.
- **Station Information:** For each station (e.g., Patuxay, National University), the app shall show the station name and nearby landmarks.

---

## 3. Ride Sharing (Station Feeder)

> Connects commuters to BRT stations by matching drivers who pass near stations on their daily route with riders who need a lift to/from a station.

### 3.1 Driver Registration & Profile

- **Driver Sign-Up:** A user with a car shall be able to register as a driver by providing: name, phone number, ID document (passport, national ID, or family book), vehicle description (make/model/color/plate number), and number of available seats.
- **Route Definition:** A driver shall define their daily commute route by selecting an origin, a destination, and one or more BRT stations that their route passes through or near.
- **Schedule Setting:** A driver shall set recurring availability (e.g., weekdays 7:00–8:00 AM outbound, 5:00–6:00 PM return) or mark one-off trips.
- **Driver Status:** A driver shall be able to toggle their availability on/off for a given day.

### 3.2 Rider Request

- **Pickup Request:** A rider shall be able to request a ride by specifying:
  - Their pickup location (GPS pin or address).
  - The target BRT station where they want to be dropped off.
- **Station Selection:** The app shall display only the 19 BRT stations as valid drop-off points.
- **Time Window:** The rider shall specify a desired pickup time or time window (e.g., "between 7:00 and 7:30 AM").

### 3.3 Matching & Notification

- **Auto-Match:** The system shall match a rider's request with available drivers whose defined route passes near the rider's pickup location and includes the rider's target station.
- **Driver Notification:** When a match is found, the matched driver shall receive a notification with the rider's pickup location, target station, and requested time.
- **Accept / Decline:** The driver shall be able to accept or decline a ride request. If declined, the system shall attempt to match with the next available driver.
- **Rider Confirmation:** Once a driver accepts, the rider shall receive a confirmation with the driver's name, vehicle details, and estimated pickup time.


