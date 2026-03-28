"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { Station } from "@/lib/types";
import { registerDriver, createDriverRoute, createDriverSchedule } from "@/lib/api";

interface Props {
  stations: Station[];
}

interface ScheduleEntry {
  schedule_type: "recurring" | "one_off";
  direction: "outbound" | "return";
  day_of_week: number | null;
  specific_date: string;
  start_time: string;
  end_time: string;
}

const STEPS = 4;

export default function DriverRegistrationContent({ stations }: Props) {
  const { locale, t } = useTranslation();
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState(false);

  // Step 1: Personal info
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [idDocType, setIdDocType] = useState<"passport" | "national_id" | "family_book">("national_id");
  const [idDocNumber, setIdDocNumber] = useState("");

  // Step 2: Vehicle info
  const [vehicleMake, setVehicleMake] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [vehicleColor, setVehicleColor] = useState("");
  const [vehiclePlate, setVehiclePlate] = useState("");
  const [availableSeats, setAvailableSeats] = useState(1);

  // Step 3: Route
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [selectedStations, setSelectedStations] = useState<number[]>([]);

  // Step 4: Schedules
  const [schedules, setSchedules] = useState<ScheduleEntry[]>([
    { schedule_type: "recurring", direction: "outbound", day_of_week: 1, specific_date: "", start_time: "07:00", end_time: "08:00" },
  ]);

  const stepLabels = [t.drivePage.stepPersonal, t.drivePage.stepVehicle, t.drivePage.stepRoute, t.drivePage.stepSchedule];

  function validateStep(s: number): boolean {
    const errs: Record<string, string> = {};

    if (s === 0) {
      if (!name.trim()) errs.name = t.drivePage.requiredError;
      const cleanPhone = phone.replace(/\s/g, "");
      if (!cleanPhone) errs.phone = t.drivePage.requiredError;
      else if (cleanPhone.length < 10 || !cleanPhone.startsWith("020")) errs.phone = t.drivePage.phoneError;
      if (!idDocNumber.trim()) errs.idDocNumber = t.drivePage.requiredError;
    } else if (s === 1) {
      if (!vehicleMake.trim()) errs.vehicleMake = t.drivePage.requiredError;
      if (!vehicleModel.trim()) errs.vehicleModel = t.drivePage.requiredError;
      if (!vehicleColor.trim()) errs.vehicleColor = t.drivePage.requiredError;
      if (!vehiclePlate.trim()) errs.vehiclePlate = t.drivePage.requiredError;
    } else if (s === 2) {
      if (!origin.trim()) errs.origin = t.drivePage.requiredError;
      if (!destination.trim()) errs.destination = t.drivePage.requiredError;
      if (selectedStations.length === 0) errs.stations = t.drivePage.stationRequired;
    } else if (s === 3) {
      if (schedules.length === 0) errs.schedules = t.drivePage.scheduleRequired;
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleNext() {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  }

  function handleBack() {
    setErrors({});
    setStep(step - 1);
  }

  function toggleStation(stationId: number) {
    setSelectedStations((prev) =>
      prev.includes(stationId) ? prev.filter((id) => id !== stationId) : [...prev, stationId]
    );
  }

  function addSchedule() {
    setSchedules([
      ...schedules,
      { schedule_type: "recurring", direction: "outbound", day_of_week: 1, specific_date: "", start_time: "07:00", end_time: "08:00" },
    ]);
  }

  function removeSchedule(index: number) {
    setSchedules(schedules.filter((_, i) => i !== index));
  }

  function updateSchedule(index: number, updates: Partial<ScheduleEntry>) {
    setSchedules(schedules.map((s, i) => (i === index ? { ...s, ...updates } : s)));
  }

  async function handleSubmit() {
    if (!validateStep(3)) return;
    setSubmitting(true);
    setSubmitError("");

    try {
      const driver = await registerDriver({
        name: name.trim(),
        phone: phone.replace(/\s/g, ""),
        id_doc_type: idDocType,
        id_doc_number: idDocNumber.trim(),
        vehicle_make: vehicleMake.trim(),
        vehicle_model: vehicleModel.trim(),
        vehicle_color: vehicleColor.trim(),
        vehicle_plate: vehiclePlate.trim(),
        available_seats: availableSeats,
      });

      await createDriverRoute(driver.id, {
        origin: origin.trim(),
        destination: destination.trim(),
        station_ids: selectedStations,
      });

      for (const sched of schedules) {
        await createDriverSchedule(driver.id, {
          schedule_type: sched.schedule_type,
          direction: sched.direction,
          day_of_week: sched.schedule_type === "recurring" ? sched.day_of_week : null,
          specific_date: sched.schedule_type === "one_off" ? sched.specific_date : null,
          start_time: sched.start_time,
          end_time: sched.end_time,
        });
      }

      setSuccess(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : t.drivePage.errorSubmitting);
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
        <div className="mx-auto max-w-md rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center dark:border-emerald-800 dark:bg-emerald-950/50">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brt-green text-white">
            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-stone-900 dark:text-stone-50">{t.drivePage.success}</h2>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">{t.drivePage.successDetail}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-stone-50">
        {t.drivePage.title}
      </h1>
      <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">{t.drivePage.subtitle}</p>

      {/* Step indicator */}
      <div className="mt-8 flex items-center justify-center gap-2">
        {stepLabels.map((label, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                  i <= step
                    ? "bg-brt-green text-white"
                    : "bg-stone-200 text-stone-500 dark:bg-stone-700 dark:text-stone-400"
                }`}
              >
                {i + 1}
              </div>
              <span className="mt-1 hidden text-[10px] font-medium text-stone-500 sm:block dark:text-stone-400">
                {label}
              </span>
            </div>
            {i < STEPS - 1 && (
              <div className={`h-0.5 w-8 sm:w-12 ${i < step ? "bg-brt-green" : "bg-stone-200 dark:bg-stone-700"}`} />
            )}
          </div>
        ))}
      </div>

      {/* Form card */}
      <div className="mx-auto mt-8 max-w-lg rounded-xl border border-stone-200 bg-white p-6 dark:border-stone-700 dark:bg-stone-800">
        {step === 0 && (
          <div className="space-y-4">
            <FormField label={t.drivePage.name} error={errors.name}>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-input"
              />
            </FormField>
            <FormField label={t.drivePage.phone} error={errors.phone}>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.drivePage.phonePlaceholder}
                className="form-input"
              />
            </FormField>
            <FormField label={t.drivePage.idDocType}>
              <select
                value={idDocType}
                onChange={(e) => setIdDocType(e.target.value as "passport" | "national_id" | "family_book")}
                className="form-input"
              >
                <option value="national_id">{t.drivePage.nationalId}</option>
                <option value="passport">{t.drivePage.passport}</option>
                <option value="family_book">{t.drivePage.familyBook}</option>
              </select>
            </FormField>
            <FormField label={t.drivePage.idDocNumber} error={errors.idDocNumber}>
              <input
                type="text"
                value={idDocNumber}
                onChange={(e) => setIdDocNumber(e.target.value)}
                className="form-input"
              />
            </FormField>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <FormField label={t.drivePage.vehicleMake} error={errors.vehicleMake}>
              <input type="text" value={vehicleMake} onChange={(e) => setVehicleMake(e.target.value)} className="form-input" />
            </FormField>
            <FormField label={t.drivePage.vehicleModel} error={errors.vehicleModel}>
              <input type="text" value={vehicleModel} onChange={(e) => setVehicleModel(e.target.value)} className="form-input" />
            </FormField>
            <FormField label={t.drivePage.vehicleColor} error={errors.vehicleColor}>
              <input type="text" value={vehicleColor} onChange={(e) => setVehicleColor(e.target.value)} className="form-input" />
            </FormField>
            <FormField label={t.drivePage.vehiclePlate} error={errors.vehiclePlate}>
              <input type="text" value={vehiclePlate} onChange={(e) => setVehiclePlate(e.target.value)} className="form-input" />
            </FormField>
            <FormField label={t.drivePage.availableSeats}>
              <input
                type="number"
                min={1}
                max={10}
                value={availableSeats}
                onChange={(e) => setAvailableSeats(Math.max(1, parseInt(e.target.value) || 1))}
                className="form-input"
              />
            </FormField>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <FormField label={t.drivePage.origin} error={errors.origin}>
              <input type="text" value={origin} onChange={(e) => setOrigin(e.target.value)} className="form-input" />
            </FormField>
            <FormField label={t.drivePage.destination} error={errors.destination}>
              <input type="text" value={destination} onChange={(e) => setDestination(e.target.value)} className="form-input" />
            </FormField>
            <div>
              <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">
                {t.drivePage.selectStations}
              </label>
              {errors.stations && <p className="mb-2 text-xs text-red-600 dark:text-red-400">{errors.stations}</p>}
              <div className="max-h-64 space-y-1 overflow-y-auto rounded-lg border border-stone-200 p-3 dark:border-stone-600">
                {stations.map((station) => (
                  <label
                    key={station.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                      selectedStations.includes(station.id)
                        ? "bg-brt-green/10 text-brt-green dark:bg-emerald-900/30 dark:text-emerald-400"
                        : "text-stone-700 hover:bg-stone-50 dark:text-stone-300 dark:hover:bg-stone-800"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedStations.includes(station.id)}
                      onChange={() => toggleStation(station.id)}
                      className="h-4 w-4 rounded border-stone-300 text-brt-green accent-brt-green"
                    />
                    <span className="font-medium">{locale === "lo" ? station.name_lo : station.name}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            {errors.schedules && <p className="text-xs text-red-600 dark:text-red-400">{errors.schedules}</p>}
            {schedules.map((sched, i) => (
              <div key={i} className="rounded-lg border border-stone-200 p-4 dark:border-stone-600">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-stone-700 dark:text-stone-300">#{i + 1}</span>
                  {schedules.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSchedule(i)}
                      className="text-xs text-red-600 hover:text-red-700 dark:text-red-400"
                    >
                      {t.drivePage.removeSchedule}
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-400">
                      {t.drivePage.recurring} / {t.drivePage.oneOff}
                    </label>
                    <select
                      value={sched.schedule_type}
                      onChange={(e) => updateSchedule(i, { schedule_type: e.target.value as "recurring" | "one_off" })}
                      className="form-input text-sm"
                    >
                      <option value="recurring">{t.drivePage.recurring}</option>
                      <option value="one_off">{t.drivePage.oneOff}</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-400">
                      {t.drivePage.outbound} / {t.drivePage.returnTrip}
                    </label>
                    <select
                      value={sched.direction}
                      onChange={(e) => updateSchedule(i, { direction: e.target.value as "outbound" | "return" })}
                      className="form-input text-sm"
                    >
                      <option value="outbound">{t.drivePage.outbound}</option>
                      <option value="return">{t.drivePage.returnTrip}</option>
                    </select>
                  </div>

                  {sched.schedule_type === "recurring" ? (
                    <div>
                      <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-400">
                        {t.drivePage.dayOfWeek}
                      </label>
                      <select
                        value={sched.day_of_week ?? 1}
                        onChange={(e) => updateSchedule(i, { day_of_week: parseInt(e.target.value) })}
                        className="form-input text-sm"
                      >
                        {t.drivePage.days.map((day, d) => (
                          <option key={d} value={d}>{day}</option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-400">
                        {t.drivePage.date}
                      </label>
                      <input
                        type="date"
                        value={sched.specific_date}
                        onChange={(e) => updateSchedule(i, { specific_date: e.target.value })}
                        className="form-input text-sm"
                      />
                    </div>
                  )}

                  <div />

                  <div>
                    <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-400">
                      {t.drivePage.startTime}
                    </label>
                    <input
                      type="time"
                      value={sched.start_time}
                      onChange={(e) => updateSchedule(i, { start_time: e.target.value })}
                      className="form-input text-sm"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-400">
                      {t.drivePage.endTime}
                    </label>
                    <input
                      type="time"
                      value={sched.end_time}
                      onChange={(e) => updateSchedule(i, { end_time: e.target.value })}
                      className="form-input text-sm"
                    />
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addSchedule}
              className="w-full rounded-lg border border-dashed border-stone-300 py-2 text-sm font-medium text-stone-600 transition-colors hover:border-brt-green hover:text-brt-green dark:border-stone-600 dark:text-stone-400 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
            >
              + {t.drivePage.addSchedule}
            </button>
          </div>
        )}

        {/* Error message */}
        {submitError && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-400">
            {submitError}
          </p>
        )}

        {/* Navigation buttons */}
        <div className="mt-6 flex justify-between gap-3">
          {step > 0 ? (
            <button
              type="button"
              onClick={handleBack}
              className="rounded-lg border border-stone-200 px-5 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
            >
              {t.drivePage.back}
            </button>
          ) : (
            <div />
          )}

          {step < STEPS - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              className="rounded-lg bg-brt-green px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brt-green/90"
            >
              {t.drivePage.next}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={submitting}
              className="rounded-lg bg-brt-green px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brt-green/90 disabled:opacity-50"
            >
              {submitting ? t.drivePage.submitting : t.drivePage.submit}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function FormField({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-stone-700 dark:text-stone-300">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
}
