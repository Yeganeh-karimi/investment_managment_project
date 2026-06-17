
type ContactSub={
  label:string;
  value:string
}

export const CONTACT_SUBJECTS:ContactSub[] = [
{label:  "پشتیبانی فنی", value:"1"},

  {label:"همکاری سازمانی",value:"2"},
 {label: "امور مالی",value:"3"},
{  label:"سایر موارد",value:"4"}
] as const;