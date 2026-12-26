"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { Button } from "@/components/ui";

type Props = {
  title: string;
  onClose: () => void;
  /** Runs only when every required field is valid. */
  onSave: (form: FormData) => void;
  children: ReactNode;
};

/** A modal form. Show it by rendering it, hide it by not rendering it. */
export function FormDialog({ title, onClose, onSave, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="dialog-title"
      className="m-auto w-[min(640px,calc(100vw-32px))] rounded-lg bg-white text-ink shadow-2xl backdrop:bg-ink/60"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSave(new FormData(event.currentTarget));
        }}
      >
        <header className="flex items-center justify-between border-b border-line py-3 pr-3 pl-6">
          <h2 id="dialog-title" className="text-xl font-bold">
            {title}
          </h2>
          <button type="button" aria-label="Close" className="grid size-11 place-items-center rounded-md hover:bg-wash" onClick={onClose}>
            <X size={20} aria-hidden />
          </button>
        </header>
        <div className="grid gap-5 p-6 sm:grid-cols-2">{children}</div>
        <footer className="flex justify-end gap-3 border-t border-line px-6 py-4">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Save</Button>
        </footer>
      </form>
    </dialog>
  );
}

/** Reads one text value out of a submitted form. */
export function text(form: FormData, name: string) {
  return String(form.get(name) ?? "").trim();
}
