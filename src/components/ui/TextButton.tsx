import { type ComponentProps } from "react";

export default function TextButton({ ...rest }: ComponentProps<"button">) {
  return <button {...rest} className="text-amber-200 cursor-pointer" />;
}
