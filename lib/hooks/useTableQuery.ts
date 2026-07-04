"use client";

import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

export function useTableQuery() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const setQuery = (
  key: string,
  value: string | number | null | undefined
) => {
    const params = new URLSearchParams(searchParams.toString());

    if (
      value === undefined ||
      value === "" ||
      value === null
    ) {
      params.delete(key);
    } else {
      params.set(key, String(value));
    }

    router.push(`${pathname}?${params.toString()}`);
  };

  const getQuery = (
    key: string,
    defaultValue = ""
  ) => {
    return searchParams.get(key) ?? defaultValue;
  };

  return {
    setQuery,
    getQuery,
  };
}