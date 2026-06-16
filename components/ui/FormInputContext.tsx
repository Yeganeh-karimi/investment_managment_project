import { cn } from "@/lib/utils";
import { useFormContext } from "react-hook-form";

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  labelClassName?: string;
  name: string;
  inputStyle?: string;
}

export default function FormInputContext({
  label,
  labelClassName,
  name,
  inputStyle,
  ...props
}: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const error = errors?.[name]?.message as string | undefined;

  const hasError = !!error;

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={name}
          className={cn("text-sm font-medium text-gray-600", labelClassName)}
        >
          {label}
        </label>
      )}

      <input
        id={name}
        {...register(name)}
        {...props}
        className={cn(
          "w-full rounded-xl border-2 bg-gray-50 px-4 py-3 text-sm outline-none transition-all focus:ring-0",
          hasError
            ? "border-red-500 bg-red-50 text-red-900 placeholder:text-red-300 focus:border-red-500"
            : "border-gray-100 text-gray-900 focus:border-primary focus:bg-white hover:border-gray-200",
          inputStyle,
        )}
      />

      {hasError && (
        <span className="text-[11px] font-medium text-red-500 mt-0.5">
          {error}
        </span>
      )}
    </div>
  );
}
