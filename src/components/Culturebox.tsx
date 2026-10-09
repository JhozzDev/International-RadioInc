import type { Pais } from "@/types";

type Props = {
  info: Pais | null;
};

export default function CultureBox({ info }: Props) {
  if (!info) return null;

  return (
    <div className="w-36 flex flex-col border-purple-400">
      <p>Sabías que en {info.nombre}</p>
      <p>Una frase común es &quot;{info.frase}&quot;</p>
    </div>
  );
}
