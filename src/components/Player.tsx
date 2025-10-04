import { useState, useEffect, useRef } from "react";
import { twMerge } from "tailwind-merge";

import TextInput from "@/components/ui/TextInput";
import TextButton from "@/components/ui/TextButton";
import useGameStore from "@/store/useGameStore";
import { type Player } from "@/types";
``;

type PlayerProps = {
  player: Player;
  isActive?: boolean;
};

export default function Player({ player, isActive }: PlayerProps) {
  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const updateName = useGameStore((state) => state.updateName);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleButtonClick = () => {
    if (isEditing && inputRef.current) {
      updateName({ name: inputRef.current.value, symbol: player.symbol });
    }
    setIsEditing((isEditing) => !isEditing);
  };

  return (
    <div
      className={twMerge(
        "flex-1 flex items-center gap-6 p-2",
        isActive ? "border border-amber-200" : "",
        isActive && !isEditing ? "animate-bounce" : ""
      )}
    >
      <div className="flex-1 flex items-center h-10">
        {isEditing ? (
          <TextInput ref={inputRef} defaultValue={player.name} />
        ) : (
          <div className="text-white">{player.name}</div>
        )}
      </div>

      <div className="text-white">{player.symbol}</div>

      <TextButton onClick={handleButtonClick}>
        {isEditing ? "Save" : "Edit"}
      </TextButton>
    </div>
  );
}
