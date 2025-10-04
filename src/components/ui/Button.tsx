import { type ComponentProps } from "react";

export default function Button({ ...rest }: ComponentProps<"button">) {
  return (
    <button
      {...rest}
      className="border border-amber-200 rounded text-amber-200 px-4 py-2 cursor-pointer hover:bg-amber-200 hover:text-zinc-900 transition-colors duration-500"
    />
  );
}
