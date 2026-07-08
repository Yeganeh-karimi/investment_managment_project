import { ReactNode } from "react";

import { MessagesProvider } from "@/lib/providers/MessagesProvider";

interface Props {
  messageList: ReactNode;
  messageContent: ReactNode;
}

export default function MessagesLayout({
  messageList,
  messageContent,
}: Props) {
  return (
    <MessagesProvider>
      <div className="flex h-full gap-6 overflow-hidden">
        <div className="w-full lg:w-[420px] shrink-0">
          {messageList}
        </div>

        <div className="hidden lg:flex flex-1 min-w-0">
          {messageContent}
        </div>
      </div>
    </MessagesProvider>
  );
}