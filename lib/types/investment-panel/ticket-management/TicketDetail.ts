export type TicketMessageSender = "user" | "agent";

export type TicketAttachment = {
  name: string;
  size: string;
  type: "image" | "file";
};

export type TicketMessage = {
  id: string;
  sender: TicketMessageSender;
  authorName: string;
  time: string;
  dateTime: string;
  text: string;
  attachment?: TicketAttachment;
};

export type TicketDetail = {
  id: string;
  subject: string;
  statusLabel: string;
  createdAt: string;
  createdDateTime: string;
  updatedAt: string;
  messages: TicketMessage[];
};
