import type { Metadata } from "next";

import TicketDetail from "@/components/pages/investment-panel/ticket-management/TicketDetail";
import { ticketDetail } from "@/lib/constants/investment-panel/ticket-management/ticketDetailData";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  return {
    title: `جزئیات تیکت ${id} | پنل سرمایه‌گذاری`,
    description: `مشاهده و پیگیری گفتگوهای تیکت پشتیبانی ${id} در پلتفرم مدیریت سرمایه.`,
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;

  return (
    <TicketDetail
      ticket={{
        ...ticketDetail,
        id,
      }}
    />
  );
}
