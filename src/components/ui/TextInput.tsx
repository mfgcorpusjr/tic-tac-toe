import { type ComponentProps } from "react";

export default function TextInput({ ...rest }: ComponentProps<"input">) {
  return (
    <input
      {...rest}
      className="w-full border border-white p-2 text-white text-center"
    />
  );
}
