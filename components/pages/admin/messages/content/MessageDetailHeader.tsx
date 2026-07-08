"use client";

import {
  Archive,
  Trash2,
} from "lucide-react";

import { Message } from "@/lib/types/admin/messages/message.types";

import { useMessages } from "@/lib/hooks/messages/useMessages";

import { formatPersianDate } from "@/lib/utils/messages/formatPersianDate";

import { MessageAvatar } from "../shared/MessageAvatar";

interface Props {
  message: Message;
}

export function MessageDetailHeader({
  message,
}: Props) {
  const {
    archiveMessage,
    deleteMessage,
  } = useMessages();

  return (
    <div className="border-b border-border p-6">
      <div className="flex justify-between gap-4">
        <div className="flex gap-3">
          <MessageAvatar
            senderType={
              message.senderType
            }
          />

          <div>
            <h2 className="font-bold text-lg">
              {message.title}
            </h2>

            <p className="text-sm text-text-muted">
              {message.senderName}
            </p>

            <p className="text-xs text-text-muted">
              {message.senderEmail}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() =>
              archiveMessage(
                message.id
              )
            }
            className="rounded-lg border p-2"
          >
            <Archive size={18} />
          </button>

          <button
            onClick={() =>
              deleteMessage(
                message.id
              )
            }
            className="rounded-lg border p-2 text-red-500"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="mt-4 text-sm text-text-muted">
        {formatPersianDate(
          message.createdAt
        )}
      </div>
    </div>
  );
}