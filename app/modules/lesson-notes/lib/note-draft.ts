import { MAX_NOTE_LENGTH } from "~/lib/notes";

export type SavedNote = { body: string; updatedAt: string };

export type NoteDraftInput = {
  /** The Note as last saved, or null when the Student has not written one. */
  saved: SavedNote | null;
  /** What is in the editor now. */
  draft: string;
  saving: boolean;
  /** The error from the last save, if it failed. */
  error?: string;
};

export type NoteDraftStatus =
  | { kind: "saving" }
  | { kind: "error"; message: string }
  | { kind: "unsaved" }
  | { kind: "saved"; updatedAt: string }
  | { kind: "empty" };

export type NoteDraft = {
  /** Characters that count towards the limit: the server trims before saving. */
  length: number;
  max: number;
  tooLong: boolean;
  canSave: boolean;
  status: NoteDraftStatus;
};

export function describeNoteDraft({
  saved,
  draft,
  saving,
  error,
}: NoteDraftInput): NoteDraft {
  const body = draft.trim();
  const length = body.length;
  const tooLong = length > MAX_NOTE_LENGTH;
  const changed = body !== (saved?.body ?? "");

  return {
    length,
    max: MAX_NOTE_LENGTH,
    tooLong,
    canSave: !saving && changed && length > 0 && !tooLong,
    status: statusOf({ saved, saving, error, changed }),
  };
}

function statusOf({
  saved,
  saving,
  error,
  changed,
}: {
  saved: SavedNote | null;
  saving: boolean;
  error?: string;
  changed: boolean;
}): NoteDraftStatus {
  if (saving) return { kind: "saving" };
  if (error) return { kind: "error", message: error };
  if (changed) return { kind: "unsaved" };
  if (saved) return { kind: "saved", updatedAt: saved.updatedAt };
  return { kind: "empty" };
}
