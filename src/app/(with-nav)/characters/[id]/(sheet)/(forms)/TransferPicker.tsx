"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ArrowRightLeft, LoaderCircle } from "lucide-react";
import { Group } from "@/hooks/useGroupFromCampaign";

const DM_TARGET = "dm";

/**
 * « Transférer » block of the item edit popovers/dialogs: pick another
 * character of the campaign (or the DM's pool when `allowDm`), then confirm.
 * `onTransfer` receives the target id, `null` for the DM.
 */
export default function TransferPicker({
  campaignId,
  currentCharacterId,
  allowDm = false,
  onTransfer,
  className,
}: {
  campaignId: number;
  currentCharacterId: number;
  allowDm?: boolean;
  onTransfer: (toCharacterId: number | null) => Promise<void>;
  className?: string;
}) {
  const [characters, setCharacters] = useState<Group>([]);
  const [isFetching, setIsFetching] = useState(true);
  const [targetId, setTargetId] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchCharacters = async () => {
      const res = await axios.get<Group>(`/api/characters/${campaignId}`);
      setCharacters(res.data.filter((character) => character.id !== currentCharacterId));
      setIsFetching(false);
    };
    fetchCharacters();
  }, [campaignId, currentCharacterId]);

  const handleTransfer = async () => {
    if (!targetId) {
      return;
    }
    setIsLoading(true);
    await onTransfer(targetId === DM_TARGET ? null : Number(targetId));
    setIsLoading(false);
  };

  return (
    <div className={className ?? "mt-1 flex flex-col gap-2 border-t border-border pt-3"}>
      <span className="text-tiny font-semibold uppercase tracking-wide text-muted-foreground">
        Transférer
      </span>
      {isFetching && (
        <span className="flex items-center gap-2 text-sm text-muted-foreground">
          <LoaderCircle className="size-4 animate-spin" /> Chargement...
        </span>
      )}
      {!isFetching && (
        <div className="flex gap-2">
          <Select value={targetId} onValueChange={setTargetId}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Choisir un destinataire" />
            </SelectTrigger>
            <SelectContent>
              {allowDm && <SelectItem value={DM_TARGET}>Rendre au MJ</SelectItem>}
              {characters.map((character) => (
                <SelectItem key={character.id} value={String(character.id)}>
                  {character.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            type="button"
            variant="secondary"
            aria-label="Transférer"
            onClick={handleTransfer}
            disabled={!targetId || isLoading}
          >
            {isLoading ? (
              <LoaderCircle className="size-4 animate-spin" />
            ) : (
              <ArrowRightLeft className="size-4" />
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
