import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy — StudyMate AI",
  description:
    "What StudyMate AI collects, why we collect it, who can see your documents, and how to get them deleted.",
};

const SECTIONS: LegalSection[] = [
  {
    heading: "Who we are",
    blocks: [
      "StudyMate AI is a workspace for preparing study-abroad university and student-visa applications. This policy explains what we collect when you use it, why, and what control you have.",
      "For any privacy question, or to exercise the rights described below, contact us at privacy@studymate.ai.",
    ],
  },
  {
    heading: "What we collect",
    blocks: [
      "Account information you give us when you register:",
      {
        list: [
          "Your full name, email address and role (student, consultant or admin).",
          "A password, stored only as a bcrypt hash — we never store or see the password itself.",
          "An optional profile picture.",
          "For consultants: agency name, job title, biography, phone number and the countries you advise on.",
        ],
      },
      "Application information you enter as you build an application:",
      {
        list: [
          "Destination country, university, program, degree level and intake term.",
          "Which consultant, if any, is assigned to the application.",
        ],
      },
      "Documents you upload. These are the sensitive ones, and they commonly include identity and financial records: passport pages, academic transcripts and degree certificates, English test score reports, statements of purpose, recommendation letters, CVs, proof of funds such as bank statements or sponsor letters, and passport photographs.",
      "Messages and conversations: what you send to your consultant on an application thread, and what you ask the AI assistant along with its replies.",
      "Technical information needed to run the service: your session cookies, one-time login codes (held briefly in Redis and stored only as a hash), and server logs.",
    ],
  },
  {
    heading: "Why we use it",
    blocks: [
      {
        list: [
          "To authenticate you and keep your session secure, including the emailed one-time login code.",
          "To build the document checklist for your specific degree level and destination, and to calculate your readiness percentage.",
          "To run an automated first-pass review of each document you upload, so obvious problems surface before a human looks.",
          "To answer your questions in the AI assistant using the context of your own application.",
          "To carry messages between you and the consultant assigned to your application.",
          "To send transactional email: verification links, login codes, password resets and consultant invitations.",
        ],
      },
      "We do not sell your personal information, and we do not use your documents or messages to advertise to you.",
    ],
  },
  {
    heading: "Automated processing by AI",
    blocks: [
      "Two features send your content to Anthropic's Claude API, which acts as our processor:",
      {
        list: [
          "Document review — the file you uploaded is transmitted so the model can check that it matches the document type, is legible, and has no obviously missing or expired sections. The result is stored as a short summary plus a list of issues.",
          "The AI assistant — your questions, the conversation history, and a summary of your application context (destination, program, status, which documents are outstanding) are transmitted to generate a reply.",
        ],
      },
      "These outputs are an automated first pass, not a decision. No document is approved or rejected automatically: a human consultant, or you, always makes that call. Nothing in the service produces a legally binding decision about you.",
      "We instruct the model not to repeat identifying numbers such as passport or account numbers back into its summaries.",
    ],
  },
  {
    heading: "Who can see your documents",
    blocks: [
      "Access is scoped to the application a document belongs to:",
      {
        list: [
          "You, as the student who owns the application.",
          "The consultant assigned to that application — and only while they are assigned to it.",
          "Platform administrators, for support and moderation.",
        ],
      },
      "Another student can never open your application, documents or messages.",
      "Uploaded files are currently served from a static path on our server. The filename is a random identifier that is not guessable in practice, but the URL itself is not access-controlled — anyone you forward a document link to can open it. Treat those links as private, and tell us if you need a link invalidated.",
    ],
  },
  {
    heading: "Service providers",
    blocks: [
      "We share data with a small number of processors that make the service work:",
      {
        list: [
          "Anthropic — document review and AI assistant replies, as described above.",
          "Our email provider — delivery of verification, login-code, password-reset and invitation emails.",
          "Our hosting and database infrastructure, which stores the application database, uploaded files and short-lived session data.",
        ],
      },
      "Each of them acts on our instructions and is not permitted to use your information for their own purposes.",
    ],
  },
  {
    heading: "Cookies",
    blocks: [
      "We use cookies strictly to keep you signed in. Your access and refresh tokens are stored in httpOnly cookies, which means the tokens are never readable by JavaScript in your browser.",
      "We do not use advertising or third-party tracking cookies. Your theme preference is kept in your browser's local storage and never leaves your device.",
    ],
  },
  {
    heading: "How long we keep things",
    blocks: [
      {
        list: [
          "Account information: for as long as your account exists.",
          "Documents: until you delete them, or until the application is deleted. You can delete any document you uploaded that has not already been approved.",
          "Messages and AI conversations: until you delete the conversation, or until the account is closed. Deleting a chat removes its messages.",
          "Login codes: minutes, not days — they expire automatically.",
        ],
      },
      "When an account is closed, its applications, documents, messages and conversations are removed with it.",
    ],
  },
  {
    heading: "Your rights",
    blocks: [
      "Depending on where you live, you may have the right to access a copy of your data, correct it, delete it, restrict or object to certain processing, and receive it in a portable format. You can also withdraw consent where processing relies on it.",
      "Much of this is available directly in the product: you can edit your profile, delete documents and delete conversations. For anything else — including a full export or account deletion — email privacy@studymate.ai and we will respond within 30 days.",
      "If you believe we have handled your information improperly, you may lodge a complaint with your local data protection authority.",
    ],
  },
  {
    heading: "Security",
    blocks: [
      "Passwords are hashed with bcrypt. Sessions use short-lived access tokens with rotating refresh tokens in httpOnly cookies. Logging in requires a one-time code sent to your email, so a stolen password alone is not enough. Requests to the API are rate limited.",
      "No system is perfectly secure. If you believe your account has been accessed by someone else, change your password and contact us immediately.",
    ],
  },
  {
    heading: "Children",
    blocks: [
      "The service is intended for applicants aged 16 and over. If you are under 16, please use it only with the involvement of a parent or guardian. We do not knowingly collect information from children under 13.",
    ],
  },
  {
    heading: "Changes to this policy",
    blocks: [
      "If we make a material change — for example, adding a new processor or a new use of your documents — we will update the date on this page and notify you by email or in the product before the change takes effect.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      summary="You upload passports, transcripts and bank statements here. This page sets out plainly what happens to them, who can open them, what we send to an AI model, and how to get everything deleted."
      lastUpdated="23 August 2026"
      sections={SECTIONS}
    />
  );
}
