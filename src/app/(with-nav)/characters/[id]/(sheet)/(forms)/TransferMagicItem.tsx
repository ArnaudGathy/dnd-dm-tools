"use client";

import { transferMagicItem } from "@/lib/actions/MagicItems";
import TransferPicker from "@/app/(with-nav)/characters/[id]/(sheet)/(forms)/TransferPicker";

export default function TransferMagicItem({
  itemId,
  campaignId,
  currentCharacterId,
  closeAction,
}: {
  itemId: number;
  campaignId: number;
  currentCharacterId: number;
  closeAction: () => void;
}) {
  return (
    <TransferPicker
      campaignId={campaignId}
      currentCharacterId={currentCharacterId}
      allowDm
      onTransfer={async (toCharacterId) => {
        await transferMagicItem({ itemId, fromCharacterId: currentCharacterId, toCharacterId });
        closeAction();
      }}
    />
  );
}
