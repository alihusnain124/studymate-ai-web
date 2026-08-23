"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { BrandedLoader } from "@/components/branded-loader";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchCountries, fetchPrograms, fetchUniversities } from "@/features/catalog/thunk";
import { resetPrograms, resetUniversities } from "@/features/catalog/slice";
import { createApplication, fetchApplications } from "@/features/applications/thunk";
import { bootstrapAuth } from "@/features/auth/thunk";
import { usersApi } from "@/features/users/services";
import {
  DegreeLevel,
  DEGREE_LEVEL_LABELS,
  IntakeTerm,
  INTAKE_TERM_LABELS,
  UserRole,
} from "@/types";
import { createApplicationSchema } from "@/lib/validation/application.schema";
import {
  CNIC_PATTERN,
  consultantProfileSchema,
  studentProfileSchema,
} from "@/lib/validation/profile.schema";
import { firstIssueMessage } from "@/lib/validation";
import { OnboardingProgress } from "@/components/onboarding/onboarding-progress";
import { OnboardingModeStep, type OnboardingMode } from "@/components/onboarding/mode-step";
import { ConsultantSelectStep } from "@/components/onboarding/consultant-select-step";
import { PersonalDetailsStep } from "@/components/onboarding/personal-details-step";
import { IdentityStep } from "@/components/onboarding/identity-step";
import { ConsultantPracticeStep } from "@/components/onboarding/consultant-practice-step";
import { ConsultantCoverageStep } from "@/components/onboarding/consultant-coverage-step";
import {
  EMPTY_PERSONAL_FORM,
  toConsultantPayload,
  toStudentPayload,
  type PersonalForm,
} from "@/components/onboarding/personal-form";

const PENDING_CONSULTANT_KEY = "studymate:pendingConsultantId";
const CURRENT_YEAR = new Date().getFullYear();
const INTAKE_YEARS = [CURRENT_YEAR, CURRENT_YEAR + 1, CURRENT_YEAR + 2];

/** Steps that lay out in two columns and need the wider card. */
const WIDE_STEPS = new Set([
  "Mode",
  "Consultant",
  "Your details",
  "Identity",
  "Practice",
  "Coverage",
]);

function OnboardingFlow() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, initialized } = useAppSelector((state) => state.auth);
  const { countries, universities, programs, countriesStatus, universitiesStatus, programsStatus } =
    useAppSelector((state) => state.catalog);
  const { items: existingApplications } = useAppSelector((state) => state.applications);

  const isConsultant = user?.role === UserRole.CONSULTANT;

  // Whether this run collects personal details is decided once, from the
  // account as it was on arrival — saving them mid-flow flips `isOnboarded`,
  // and recomputing would renumber the steps underneath the user.
  const [collectsPersonalDetails, setCollectsPersonalDetails] = useState<boolean | null>(null);

  const [step, setStep] = useState(0);
  const [form, setForm] = useState<PersonalForm>(EMPTY_PERSONAL_FORM);
  const [avatar, setAvatar] = useState<File | null>(null);
  const [coverageCountryIds, setCoverageCountryIds] = useState<string[]>([]);
  const [savingProfile, setSavingProfile] = useState(false);

  const [mode, setMode] = useState<OnboardingMode | "">("");
  const [consultantId, setConsultantId] = useState("");
  const [countryId, setCountryId] = useState("");
  const [universityId, setUniversityId] = useState("");
  const [programId, setProgramId] = useState("");
  const [degreeLevel, setDegreeLevel] = useState<DegreeLevel | "">("");
  const [intakeTerm, setIntakeTerm] = useState<IntakeTerm | "">("");
  const [intakeYear, setIntakeYear] = useState(CURRENT_YEAR);
  const [submitting, setSubmitting] = useState(false);

  const STEPS = useMemo(() => {
    const personal = collectsPersonalDetails ? ["Your details", "Identity"] : [];
    if (isConsultant) {
      return [...personal, "Practice", "Coverage"] as const;
    }
    return [
      ...personal,
      "Mode",
      ...(mode === "consultant" ? ["Consultant"] : []),
      "Country",
      "University",
      "Program",
      "Degree level",
      "Intake",
    ] as const;
  }, [collectsPersonalDetails, isConsultant, mode]);

  useEffect(() => {
    if (initialized && !user) {
      router.replace("/login");
    }
  }, [initialized, user, router]);

  useEffect(() => {
    if (user?.role === UserRole.ADMIN) {
      router.replace("/admin");
    }
  }, [user, router]);

  // A consultant only ever comes here for their own setup — once that's done
  // there's nothing left to build.
  useEffect(() => {
    if (isConsultant && user?.isOnboarded) {
      router.replace("/dashboard");
    }
  }, [isConsultant, user, router]);

  useEffect(() => {
    if (user && collectsPersonalDetails === null) {
      setCollectsPersonalDetails(!user.isOnboarded);
      setForm((current) => ({ ...current, fullName: current.fullName || user.fullName }));
    }
  }, [user, collectsPersonalDetails]);

  useEffect(() => {
    dispatch(fetchCountries());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      dispatch(fetchApplications());
    }
  }, [user, dispatch]);

  // Deep link from an accepted consultant invite: preselect the consultant and,
  // when there are no personal details left to collect, skip to the destination.
  const deepLinkApplied = useRef(false);
  useEffect(() => {
    if (!user || isConsultant || collectsPersonalDetails === null || deepLinkApplied.current) {
      return;
    }
    deepLinkApplied.current = true;

    const paramConsultantId = searchParams.get("consultantId");
    const pendingConsultantId = sessionStorage.getItem(PENDING_CONSULTANT_KEY);
    const preselected = paramConsultantId || pendingConsultantId;
    if (!preselected) return;

    setMode("consultant");
    setConsultantId(preselected);
    if (pendingConsultantId) {
      sessionStorage.removeItem(PENDING_CONSULTANT_KEY);
    }
    if (!collectsPersonalDetails) {
      setStep(2); // Mode, Consultant → Country
    }
  }, [user, isConsultant, collectsPersonalDetails, searchParams]);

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

  function patchForm(patch: Partial<PersonalForm>) {
    setForm((current) => ({ ...current, ...patch }));
  }

  function toggleCoverageCountry(id: string) {
    setCoverageCountryIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  const canAdvance = (() => {
    switch (currentStepName) {
      case "Your details":
        return (
          !!form.fullName.trim() &&
          !!form.fatherName.trim() &&
          !!form.dateOfBirth &&
          form.phone.trim().length >= 6
        );
      case "Identity":
        return CNIC_PATTERN.test(form.cnic.trim());
      case "Practice":
        return true;
      case "Coverage":
        return coverageCountryIds.length > 0;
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

  async function uploadAvatarIfPicked() {
    if (!avatar) return;
    await usersApi.uploadAvatar(avatar);
    setAvatar(null);
  }

  /**
   * Saved as the student leaves the identity step rather than at the very end,
   * so abandoning the application steps doesn't throw the details away.
   */
  async function saveStudentDetails(): Promise<boolean> {
    const parsed = studentProfileSchema.safeParse(toStudentPayload(form));
    if (!parsed.success) {
      toast.error(firstIssueMessage(parsed.error));
      return false;
    }

    setSavingProfile(true);
    try {
      await uploadAvatarIfPicked();
      await usersApi.updateStudentProfile(parsed.data);
      await dispatch(bootstrapAuth());
      // An existing student filling in the new details has nothing left to set
      // up — only brand-new accounts continue into the application steps.
      if (existingApplications.length > 0) {
        router.push("/dashboard");
        return false;
      }
      return true;
    } catch (error) {
      toast.error((error as Error).message ?? "Couldn't save your details. Please try again.");
      return false;
    } finally {
      setSavingProfile(false);
    }
  }

  async function finishConsultantSetup() {
    const parsed = consultantProfileSchema.safeParse(
      toConsultantPayload(form, coverageCountryIds),
    );
    if (!parsed.success) {
      toast.error(firstIssueMessage(parsed.error));
      return;
    }

    setSubmitting(true);
    try {
      await uploadAvatarIfPicked();
      await usersApi.updateConsultantProfile(parsed.data);
      await dispatch(bootstrapAuth());
      router.push("/dashboard");
    } catch (error) {
      toast.error((error as Error).message ?? "Couldn't save your profile. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleNext() {
    if (!isConsultant && currentStepName === "Identity" && !(await saveStudentDetails())) {
      return;
    }
    setStep((current) => current + 1);
  }

  async function handleFinish() {
    if (isConsultant) {
      await finishConsultantSetup();
      return;
    }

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

  if (!initialized || !user || collectsPersonalDetails === null) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <BrandedLoader />
      </div>
    );
  }

  const isWideStep = WIDE_STEPS.has(currentStepName);
  const isLastStep = step === STEPS.length - 1;
  const busy = savingProfile || submitting;

  return (
    <main className="flex min-h-screen flex-col bg-background">
      <header className="flex h-16 items-center justify-between border-b border-border px-6 lg:px-10">
        <span className="flex items-baseline gap-2">
          <span className="font-display text-xl leading-none tracking-tight">StudyMate</span>
          <span className="text-[10px] tracking-[0.14em] text-muted-foreground uppercase">AI</span>
        </span>
        <ThemeToggle className="size-8" />
      </header>

      <div className="flex flex-1 items-center justify-center px-6 py-14">
      <div className={cn("w-full", isWideStep ? "max-w-2xl" : "max-w-lg")}>
        <OnboardingProgress steps={STEPS} currentStep={step} />

        <div className="rounded-xl border border-border bg-card p-7">
          <h1 className="font-display text-[26px] leading-tight tracking-tight">
            {currentStepName === "Your details" && "First, tell us who you are."}
            {currentStepName === "Identity" && "Your identity documents."}
            {currentStepName === "Practice" && "Now the practice students will see."}
            {currentStepName === "Coverage" && "Which destinations do you cover?"}
            {currentStepName === "Mode" && "How would you like to manage your application?"}
            {currentStepName === "Consultant" && "Great! Choose a consultant to work with."}
            {currentStepName === "Country" && "Where do you want to study?"}
            {currentStepName === "University" && `Which university in ${selectedCountry?.name}?`}
            {currentStepName === "Program" && `Which program at ${selectedUniversity?.name}?`}
            {currentStepName === "Degree level" && "What degree level?"}
            {currentStepName === "Intake" && "When do you plan to start?"}
          </h1>

          {currentStepName === "Identity" && (
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {isConsultant
                ? "Your CNIC verifies your identity to students and admins. A passport is optional."
                : "We use these to prefill your application forms. Your passport can wait if you don't have one yet."}
            </p>
          )}

          <div className="mt-6">
            {currentStepName === "Your details" && (
              <PersonalDetailsStep
                form={form}
                onChange={patchForm}
                avatar={avatar}
                onAvatarChange={setAvatar}
                currentAvatarUrl={user.avatarUrl}
                isConsultant={isConsultant}
              />
            )}

            {currentStepName === "Identity" && (
              <IdentityStep form={form} onChange={patchForm} isConsultant={isConsultant} />
            )}

            {currentStepName === "Practice" && (
              <ConsultantPracticeStep form={form} onChange={patchForm} />
            )}

            {currentStepName === "Coverage" && (
              <ConsultantCoverageStep
                countries={countries}
                value={coverageCountryIds}
                onToggle={toggleCoverageCountry}
                loading={countriesStatus === "loading"}
              />
            )}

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
              disabled={step === 0 || busy}
            >
              <ArrowLeft className="size-4" />
              Back
            </Button>

            {!isLastStep ? (
              <Button type="button" disabled={!canAdvance || busy} onClick={handleNext}>
                {savingProfile && <Spinner />}
                Next
                {!savingProfile && <ArrowRight className="size-4" />}
              </Button>
            ) : (
              <Button type="button" disabled={!canAdvance || busy} onClick={handleFinish}>
                {submitting && <Spinner />}
                {isConsultant ? "Finish setup" : "Create application"}
              </Button>
            )}
          </div>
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
          <BrandedLoader />
        </div>
      }
    >
      <OnboardingFlow />
    </Suspense>
  );
}
