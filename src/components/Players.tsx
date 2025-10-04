import Player from "@/components/Player";

export default function Players() {
  return (
    <div className="flex flex-col md:flex-row gap-4">
      <Player />
      <Player />
    </div>
  );
}
