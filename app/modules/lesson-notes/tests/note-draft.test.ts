import { describe, expect, it } from "vitest";
import { describeNoteDraft } from "../index";
import { MAX_NOTE_LENGTH } from "~/lib/notes";

const saved = {
  body: "Position beats length.",
  updatedAt: "2026-12-01T10:00:00.000Z",
};

describe("describeNoteDraft", () => {
  it("has nothing to save before the Student writes anything", () => {
    expect(
      describeNoteDraft({ saved: null, draft: "", saving: false })
    ).toEqual({
      length: 0,
      max: MAX_NOTE_LENGTH,
      tooLong: false,
      canSave: false,
      status: { kind: "empty" },
    });
  });

  it("can save a new draft and says it is unsaved", () => {
    const note = describeNoteDraft({ saved: null, draft: "Hi", saving: false });
    expect(note.canSave).toBe(true);
    expect(note.status).toEqual({ kind: "unsaved" });
  });

  it("shows when the saved Note was last edited while the draft matches it", () => {
    const note = describeNoteDraft({ saved, draft: saved.body, saving: false });
    expect(note.canSave).toBe(false);
    expect(note.status).toEqual({ kind: "saved", updatedAt: saved.updatedAt });
  });

  it("ignores whitespace the server would trim when comparing with the saved Note", () => {
    const note = describeNoteDraft({
      saved,
      draft: `  ${saved.body}\n`,
      saving: false,
    });
    expect(note.canSave).toBe(false);
    expect(note.status.kind).toBe("saved");
  });

  it("can save an edit to the saved Note", () => {
    const note = describeNoteDraft({
      saved,
      draft: `${saved.body} Angle loses.`,
      saving: false,
    });
    expect(note.canSave).toBe(true);
    expect(note.status).toEqual({ kind: "unsaved" });
  });

  it("will not save a draft that is only whitespace", () => {
    const note = describeNoteDraft({ saved, draft: "   ", saving: false });
    expect(note.length).toBe(0);
    expect(note.canSave).toBe(false);
  });

  it("counts trimmed characters, allows exactly the limit and refuses one over", () => {
    const atLimit = describeNoteDraft({
      saved: null,
      draft: ` ${"a".repeat(MAX_NOTE_LENGTH)} `,
      saving: false,
    });
    expect(atLimit.length).toBe(MAX_NOTE_LENGTH);
    expect(atLimit.tooLong).toBe(false);
    expect(atLimit.canSave).toBe(true);

    const over = describeNoteDraft({
      saved: null,
      draft: "a".repeat(MAX_NOTE_LENGTH + 1),
      saving: false,
    });
    expect(over.tooLong).toBe(true);
    expect(over.canSave).toBe(false);
  });

  it("cannot save again while a save is in flight", () => {
    const note = describeNoteDraft({ saved: null, draft: "Hi", saving: true });
    expect(note.canSave).toBe(false);
    expect(note.status).toEqual({ kind: "saving" });
  });

  it("shows the error from a failed save until the next save starts", () => {
    const failed = describeNoteDraft({
      saved,
      draft: "Changed",
      saving: false,
      error: "Too long",
    });
    expect(failed.status).toEqual({ kind: "error", message: "Too long" });
    expect(failed.canSave).toBe(true);

    expect(
      describeNoteDraft({
        saved,
        draft: "Changed",
        saving: true,
        error: "Too long",
      }).status
    ).toEqual({ kind: "saving" });
  });
});
