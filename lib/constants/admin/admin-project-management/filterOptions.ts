import { SelectOption } from "@/lib/types/admin/admin-poject-management/AdminProjectManagementFilter";

export const projectStatuses: SelectOption[] = [
  {
    id: "all",
    title: "همه وضعیت‌ها",
  },
  {
    id: "pending",
    title: "در حال بررسی",
  },
  {
    id: "approved",
    title: "تأیید شده",
  },
  {
    id: "rejected",
    title: "رد شده",
  },
];

export const projectOwners: SelectOption[] = [
  {
    id: "all",
    title: "همه مالکان",
  },
  {
    id: "sazeh",
    title: "شرکت سازه گستر",
  },
  {
    id: "khalij",
    title: "هلدینگ خلیج",
  },
  {
    id: "maskan",
    title: "تعاونی مسکن",
  },
];