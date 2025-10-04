import { useState } from "react";

import TextInput from "@/components/ui/TextInput";
import TextButton from "@/components/ui/TextButton";

export default function Player() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="flex-1 flex items-center gap-6 p-4">
      <div className="flex-1 flex items-center h-10">
        {isEditing ? <TextInput /> : <div className="text-white">PLAYER 1</div>}
      </div>

      <div className="text-white">X</div>

      <TextButton onClick={() => setIsEditing((isEditing) => !isEditing)}>
        {isEditing ? "Save" : "Edit"}
      </TextButton>
    </div>
  );
}
