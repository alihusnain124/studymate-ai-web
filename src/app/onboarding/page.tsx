"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchCountries, fetchPrograms, fetchUniversities } from "@/features/catalog/thunk";
import { resetPrograms, resetUniversities } from "@/features/catalog/slice";
import { createApplication } from "@/features/applications/thunk";
import {
  DegreeLevel,
  DEGREE_LEVEL_LABELS,
  IntakeTerm,
  INTAKE_TERM_LABELS,
} from "@/types";
import { createApplicationSchema } from "@/lib/validation/application.schema";
import { firstIssueMessage } from "@/lib/validation";
import { OnboardingProgress } from "@/components/onboarding/onboarding-progress";
import { OnboardingModeStep, type OnboardingMode } from "@/components/onboarding/mode-step";
import { ConsultantSelectStep } from "@/components/onboarding/consultant-select-step";

const PENDING_CONSULTANT_KEY = "studymate:pendingConsultantId";
const CURRENT_YEAR = new Date().getFullYear();
const INTAKE_YEARS = [CURRENT_YEAR, CURRENT_YEAR + 1, CURRENT_YEAR + 2];

function OnboardingFlow() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { countries, universities, programs, universitiesStatus, programsStatus } = useAppSelector(
    (state) => state.catalog,
  );

  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<OnboardingMode | "">("");
  const [consultantId, setConsultantId] = useState("");
  const [countryId, setCountryId] = useState("");
  const [universityId, setUniversityId] = useState("");
  const [programId, setProgramId] = useState("");
  const [degreeLevel, setDegreeLevel] = useState<DegreeLevel | "">("");
  const [intakeTerm, setIntakeTerm] = useState<IntakeTerm | "">("");
  const [intakeYear, setIntakeYear] = useState(CURRENT_YEAR);
  const [submitting, setSubmitting] = useState(false);

  const STEPS = useMemo(
    () =>
      [
        "Mode",
        ...(mode === "consultant" ? ["Consultant"] : []),
        "Country",
        "University",
        "Program",
        "Degree level",
        "Intake",
      ] as const,
    [mode],
  );

  useEffect(() => {
    dispatch(fetchCountries());
  }, [dispatch]);

  // Deep link from an accepted consultant invite: skip straight to application setup.
  useEffect(() => {
    const paramConsultantId = searchParams.get("consultantId");
    const pendingConsultantId =
      typeof window !== "undefined" ? sessionStorage.getItem(PENDING_CONSULTANT_KEY) : null;
    const preselected = paramConsultantId || pendingConsultantId;
    if (preselected) {
      setMode("consultant");
      setConsultantId(preselected);
      setStep(2);
      if (pendingConsultantId) {
        sessionStorage.removeItem(PENDING_CONSULTANT_KEY);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (countryId) {
      setUniversityId("");
      dispatch(resetUniversities());
      dispatch(fetchUniversities(countryId));
    }
  }, [countryId, dispatch]);

  useEffect(() => {
    if (universityId) {
      setProgramId("");
      dispatch(resetPrograms());
      dispatch(fetchPrograms(universityId));
    }
  }, [universityId, dispatch]);

  const currentStepName = STEPS[step];

  const canAdvance = (() => {
    switch (currentStepName) {
      case "Mode":
        return !!mode;
      case "Consultant":
        return !!consultantId;
      case "Country":
        return !!countryId;
      case "University":
        return !!universityId;
      case "Program":
        return !!programId;
      case "Degree level":
        return !!degreeLevel;
      case "Intake":
        return !!intakeTerm && !!intakeYear;
      default:
        return false;
    }
  })();

  async function handleFinish() {
    const parsed = createApplicationSchema.safeParse({
      consultantId: mode === "consultant" ? consultantId : undefined,
      countryId,
      universityId,
      programId,
      degreeLevel,
      intakeTerm,
      intakeYear,
    });
    if (!parsed.success) {
      toast.error(firstIssueMessage(parsed.error));
      return;
    }
    setSubmitting(true);
    const result = await dispatch(createApplication(parsed.data));
    setSubmitting(false);
    if (createApplication.fulfilled.match(result)) {
      router.push("/dashboard");
    } else if (createApplication.rejected.match(result)) {
      toast.error(result.error.message ?? "Couldn't create your application. Please try again.");
    }
  }

  const selectedCountry = countries.find((c) => c.id === countryId);
  const selectedUniversity = universities.find((u) => u.id === universityId);
  const selectedProgram = programs.find((p) => p.id === programId);

  const isWideStep = currentStepName === "Mode" || currentStepName === "Consultant";

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
      <div className={cn("w-full", isWideStep ? "max-w-2xl" : "max-w-lg")}>
        <OnboardingProgress steps={STEPS} currentStep={step} />

        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Step {step + 1} of {STEPS.length}
          </p>
          <h1 className="mt-1 font-display text-xl font-bold tracking-tight">
            {currentStepName === "Mode" && "How would you like to manage your application?"}
            {currentStepName === "Consultant" && "Great! Choose a consultant to work with."}
            {currentStepName === "Country" && "Where do you want to study?"}
            {currentStepName === "University" && `Which university in ${selectedCountry?.name}?`}
            {currentStepName === "Program" && `Which program at ${selectedUniversity?.name}?`}
            {currentStepName === "Degree level" && "What degree level?"}
            {currentStepName === "Intake" && "When do you plan to start?"}
          </h1>

          <div className="mt-6">
            {currentStepName === "Mode" && (
              <OnboardingModeStep value={mode} onSelect={setMode} />
            )}

            {currentStepName === "Consultant" && (
              <ConsultantSelectStep value={consultantId} onSelect={setConsultantId} />
            )}

            {currentStepName === "Country" && (
              <Select value={countryId} onChange={(e) => setCountryId(e.target.value)}>
                <option value="">Select a country…</option>
                {countries.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.flagEmoji} {c.name}
                  </option>
                ))}
              </Select>
            )}

            {currentStepName === "University" &&
              (universitiesStatus === "loading" ? (
                <Spinner className="mx-auto size-6" />
              ) : (
                <Select value={universityId} onChange={(e) => setUniversityId(e.target.value)}>
                  <option value="">Select a university…</option>
                  {universities.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} {u.city ? `— ${u.city}` : ""}
                    </option>
                  ))}
                </Select>
              ))}

            {currentStepName === "Program" &&
              (programsStatus === "loading" ? (
                <Spinner className="mx-auto size-6" />
              ) : (
                <Select value={programId} onChange={(e) => setProgramId(e.target.value)}>
                  <option value="">Select a program…</option>
                  {programs.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </Select>
              ))}

            {currentStepName === "Degree level" && (
              <Select
                value={degreeLevel}
                onChange={(e) => setDegreeLevel(e.target.value as DegreeLevel)}
              >
                <option value="">Select a degree level…</option>
                {Object.values(DegreeLevel).map((level) => (
                  <option key={level} value={level}>
                    {DEGREE_LEVEL_LABELS[level]}
                  </option>
                ))}
              </Select>
            )}

            {currentStepName === "Intake" && (
              <div className="flex gap-3">
                <Select
                  value={intakeTerm}
                  onChange={(e) => setIntakeTerm(e.target.value as IntakeTerm)}
                  className="flex-1"
                >
                  <option value="">Term…</option>
                  {Object.values(IntakeTerm).map((term) => (
                    <option key={term} value={term}>
                      {INTAKE_TERM_LABELS[term]}
                    </option>
                  ))}
                </Select>
                <Select
                  value={intakeYear}
                  onChange={(e) => setIntakeYear(Number(e.target.value))}
                  className="flex-1"
                >
                  {INTAKE_YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </Select>
              </div>
            )}
          </div>

          {selectedProgram && currentStepName === "Intake" && (
            <p className="mt-4 rounded-lg bg-secondary px-3.5 py-2.5 text-xs text-muted-foreground">
              {selectedCountry?.flagEmoji} {selectedProgram.name} · {selectedUniversity?.name}
            </p>
          )}

          <div className="mt-8 flex justify-between">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
            >
              <ArrowLeft className="size-4" />
              Back
            </Button>

            {step < STEPS.length - 1 ? (
              <Button type="button" disabled={!canAdvance} onClick={() => setStep((s) => s + 1)}>
                Next
                <ArrowRight className="size-4" />
              </Button>
            ) : (
              <Button type="button" disabled={!canAdvance || submitting} onClick={handleFinish}>
                {submitting && <Spinner />}
                Create application
              </Button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Spinner className="size-6" />
        </div>
      }
    >
      <OnboardingFlow />
    </Suspense>
  );
}
