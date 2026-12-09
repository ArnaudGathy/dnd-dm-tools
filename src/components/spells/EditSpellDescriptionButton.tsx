"use client";

import { LoaderCircle, Pencil } from "lucide-react";
import { usePathname } from "next/navigation";
import { KeyboardEvent, useState, useTransition } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { updateSpellDescription } from "@/lib/actions/spells";
import { isCtrlChord } from "@/utils/keyboard";

/**
 * Admin-only editor for the spell's long description (Spell.data.desc). Paragraphs are
 * joined with a blank line for editing and saved back verbatim as a single block.
 */
export default function EditSpellDescriptionButton({
  spellId,
  spellName,
  description,
}: {
  spellId: string;
  spellName: string;
  description: string[];
}) {
  const pathname = usePathname();
  const initialText = description.join("\n\n");
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState(initialText);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleOpenChange = (open: boolean) => {
    if (open) {
      setText(initialText);
      setError(null);
    }
    setIsOpen(open);
  };

  const handleSave = () => {
    startTransition(async () => {
      const result = await updateSpellDescription({
        spellId,
        description: text,
        pathToRevalidate: pathname,
      });
      if (result.error) {
        setError(result.error);
        return;
      }
      toast.success(result.message);
      setIsOpen(false);
    });
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (isCtrlChord(e.nativeEvent, "s")) {
      e.preventDefault();
      e.stopPropagation();
      handleSave();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <button
          type="button"
          title="Modifier la description du sort"
          className="flex items-center text-xs text-muted-foreground underline"
        >
          <Pencil className="size-3" />
        </button>
      </DialogTrigger>

      <DialogContent className="flex h-[85vh] max-w-3xl flex-col gap-3">
        <DialogHeader>
          <DialogTitle>{spellName}</DialogTitle>
          <DialogDescription>
            Modifie la description du sort · Ctrl + S pour sauvegarder · vider le cache AideDD
            écrase cette modification
          </DialogDescription>
        </DialogHeader>

        <Textarea
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setError(null);
          }}
          onKeyDown={handleKeyDown}
          wrap="soft"
          className="min-h-0 flex-1 resize-none overflow-x-hidden whitespace-pre-wrap break-words leading-relaxed"
        />

        {error && (
          <p className="rounded-md border border-destructive/50 bg-destructive/10 px-3 py-2 text-xs text-destructive">
            {error}
          </p>
        )}

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
            Annuler
          </Button>
          <Button type="button" onClick={handleSave} disabled={isPending || text === initialText}>
            {isPending && <LoaderCircle className="size-4 animate-spin" />}
            Sauvegarder
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
