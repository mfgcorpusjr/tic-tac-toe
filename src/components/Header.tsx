import logoImg from "@/assets/logo.png";

export default function Header() {
  return (
    <header className="flex flex-col items-center gap-4">
      <img src={logoImg} alt="Tic-Tac-Toe logo" className="w-20" />
      <h1 className="text-3xl font-bold">Tic-Tac-Toe</h1>
    </header>
  );
}
