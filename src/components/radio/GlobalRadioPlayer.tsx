import { useRadio } from "../../context/radioContext";
import { RadioPlayer } from "./RadioPlayer";

export function GlobalRadioPlayer() {
  const { current, stop, isFavourite, toggleFavourite } = useRadio();
  if (!current) return null;
  return (
    <RadioPlayer
      key={current.id}
      station={current}
      isFavourite={isFavourite(current.id)}
      onToggleFavourite={() => toggleFavourite(current.id)}
      onClose={stop}
    />
  );
}