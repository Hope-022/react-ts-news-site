interface WordmarkProps {
  name: string;
}

export function Wordmark({ name }: WordmarkProps) {
  const [first, ...rest] = name.trim().split(/\s+/);
  return (
    <span className="font-display uppercase leading-none tracking-tight">
      {first}
      {rest.length > 0 && <span className="text-vermilion"> {rest.join(" ")}</span>}
    </span>
  );
}