import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Checklist, DocumentStatus, DocumentType } from "@/types";
import { documentsApi } from "./services";

export const fetchChecklist = createAsyncThunk("documents/fetchChecklist", (applicationId: string) =>
  documentsApi.checklist(applicationId),
);

// Every mutation resolves to the refreshed checklist so a single reducer keeps
// the slots, readiness and application status in sync.
export const uploadDocument = createAsyncThunk(
  "documents/upload",
  async ({
    applicationId,
    type,
    file,
  }: {
    applicationId: string;
    type: DocumentType;
    file: File;
  }): Promise<Checklist> => {
    await documentsApi.upload(applicationId, type, file);
    return documentsApi.checklist(applicationId);
  },
);

export const updateDocumentStatus = createAsyncThunk(
  "documents/updateStatus",
  async ({
    applicationId,
    id,
    status,
    reviewNotes,
  }: {
    applicationId: string;
    id: string;
    status: DocumentStatus;
    reviewNotes?: string;
  }): Promise<Checklist> => {
    await documentsApi.updateStatus(id, status, reviewNotes);
    return documentsApi.checklist(applicationId);
  },
);

export const requestDocumentReview = createAsyncThunk(
  "documents/requestReview",
  async ({ applicationId, id }: { applicationId: string; id: string }): Promise<Checklist> => {
    await documentsApi.requestReview(id);
    return documentsApi.checklist(applicationId);
  },
);

export const deleteDocument = createAsyncThunk(
  "documents/delete",
  async ({ applicationId, id }: { applicationId: string; id: string }): Promise<Checklist> => {
    await documentsApi.remove(id);
    return documentsApi.checklist(applicationId);
  },
);
