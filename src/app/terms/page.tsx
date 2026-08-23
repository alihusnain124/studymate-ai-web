import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service — StudyMate AI",
  description:
    "The rules for using StudyMate AI: what the service does, what it explicitly is not, and what each side is responsible for.",
};

const SECTIONS: LegalSection[] = [
  {
    heading: "Agreement to these terms",
    blocks: [
      "These terms are a contract between you and StudyMate AI. By creating an account or using the service you accept them. If you are using StudyMate AI on behalf of an agency or institution, you confirm you are authorised to accept these terms for that organisation.",
      "If you do not agree with them, do not use the service.",
    ],
  },
  {
    heading: "What StudyMate AI is",
    blocks: [
      "StudyMate AI is a preparation workspace. It builds a document checklist for the program and destination you select, tracks what you have uploaded, runs an automated first-pass review of each file, answers questions through an AI assistant, and carries messages between you and the consultant assigned to your application.",
    ],
  },
  {
    heading: "What it is not",
    blocks: [
      "This is the most important section on this page. Read it before relying on anything the service tells you.",
      {
        list: [
          "It is not legal or immigration advice. We are not a law firm and not a registered migration agent. Nothing here creates a lawyer-client or agent-client relationship.",
          "It does not submit applications. We do not file anything with a university, an embassy or a visa authority on your behalf.",
          "It does not decide anything. Checklists, readiness percentages and AI review results are guidance, not admissions or visa decisions.",
          "It does not guarantee an outcome. A 100% readiness score means your documents are uploaded and approved in this workspace — not that you will be admitted or granted a visa.",
        ],
      },
      "Visa and admission requirements change frequently and depend on your nationality, your history and the institution. Always confirm requirements with the official source: the university's admissions office and the relevant embassy, consulate or immigration authority.",
    ],
  },
  {
    heading: "Your account",
    blocks: [
      "You must be at least 16 years old and provide accurate registration details. You are responsible for everything that happens under your account and for keeping your password and email access secure.",
      "Logging in requires a one-time code sent to your email address, so keep that mailbox secure and current. Tell us immediately if you suspect unauthorised access.",
      "One account per person. Do not share credentials or let someone else use your account.",
    ],
  },
  {
    heading: "Your content",
    blocks: [
      "You keep ownership of everything you upload — documents, messages and application details. You grant us only the licence needed to run the service: to store your content, display it to the people entitled to see it under our Privacy Policy, and transmit it to our AI processor to generate checks and answers.",
      "You confirm that you have the right to upload what you upload, and that documents you submit are genuine and unaltered.",
      "You can delete documents you uploaded that have not yet been approved, and you can delete your AI conversations at any time.",
    ],
  },
  {
    heading: "Acceptable use",
    blocks: [
      "You agree not to:",
      {
        list: [
          "Upload forged, altered or fraudulently obtained documents, or documents belonging to someone else without their permission.",
          "Use the service to help anyone misrepresent themselves to a university, an embassy or an immigration authority.",
          "Attempt to access another user's application, documents or messages.",
          "Probe, scan or interfere with the service's security, scrape it in bulk, or overload it with automated requests.",
          "Upload malware, or content that is unlawful, harassing or infringing.",
          "Resell or white-label the service without a written agreement with us.",
        ],
      },
      "We may suspend or terminate an account that breaches these rules, and where fraud is involved we may report it.",
    ],
  },
  {
    heading: "Consultants and students",
    blocks: [
      "A consultant gains access to a student's application, documents and message thread only while assigned to that application. Assignment is initiated by the student or by an administrator, and can be removed at any time.",
      "Any commercial arrangement between a student and a consultant — fees, scope, service levels — is strictly between them. StudyMate AI is not a party to it, does not vet or endorse individual consultants, and takes no commission on it.",
      "Consultants agree to handle student documents confidentially, to use them only for advising on that application, and to comply with the data-protection law that applies to them.",
    ],
  },
  {
    heading: "AI features",
    blocks: [
      "The document review and the AI assistant are generated by a large language model. They can be incomplete, out of date, or simply wrong. They are a first pass designed to catch obvious problems, not a substitute for professional judgement.",
      "Do not treat an AI answer as a requirement, a deadline or a legal position without verifying it. If an AI review clears a document, that does not mean the receiving institution will accept it.",
    ],
  },
  {
    heading: "Availability and changes",
    blocks: [
      "We aim to keep the service running but we do not promise uninterrupted availability. We may modify, suspend or discontinue features, and we perform maintenance that can cause downtime.",
      "We will give reasonable notice before removing a feature you depend on, or before a change that materially reduces the service.",
    ],
  },
  {
    heading: "Termination",
    blocks: [
      "You may stop using the service and request deletion of your account at any time by emailing support@studymate.ai.",
      "We may suspend or close an account that breaches these terms, that is used for fraud, or where we are required to by law. Where practical we will tell you why and give you an opportunity to retrieve your documents first.",
    ],
  },
  {
    heading: "Liability",
    blocks: [
      "The service is provided as is. To the fullest extent permitted by law we exclude implied warranties, including fitness for a particular purpose.",
      "We are not liable for indirect or consequential loss, including a rejected application, a missed intake, a refused visa, or costs incurred in reliance on AI output. Nothing in these terms excludes liability that cannot lawfully be excluded, such as liability for fraud or for death or personal injury caused by negligence.",
      "Where liability cannot be excluded, our total liability is limited to the amount you paid us for the service in the twelve months before the claim, or one hundred US dollars, whichever is greater.",
    ],
  },
  {
    heading: "Changes to these terms",
    blocks: [
      "We may update these terms. If a change is material we will notify you by email or in the product before it takes effect. Continuing to use the service after that means you accept the updated terms.",
    ],
  },
  {
    heading: "Contact",
    blocks: [
      "Questions about these terms: support@studymate.ai. Privacy questions: privacy@studymate.ai.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      summary="What the service does, what it explicitly does not do, and what each side is responsible for. Section 03 — what it is not — matters most: this workspace prepares applications, it does not decide them."
      lastUpdated="23 August 2026"
      sections={SECTIONS}
    />
  );
}
