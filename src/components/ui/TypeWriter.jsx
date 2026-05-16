import { useEffect, useState } from "react";
import { TOKENS } from "../../constants/theme";

export function TypeWriter({ texts, speed = 70 }) {
  const [index, setIndex] = useState(0);
  const [chars, setChars] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(
      () => {
        if (!deleting) {
          if (chars < texts[index].length) {
            setChars((current) => current + 1);
          } else {
            setTimeout(() => setDeleting(true), 1200);
          }
        } else if (chars > 0) {
          setChars((current) => current - 1);
        } else {
          setDeleting(false);
          setIndex((current) => (current + 1) % texts.length);
        }
      },
      deleting ? 35 : speed,
    );

    return () => clearTimeout(timer);
  }, [chars, deleting, index, speed, texts]);

  return (
    <span>
      {texts[index].slice(0, chars)}
      <span
        style={{
          borderRight: `2px solid ${TOKENS.cyan}`,
          marginLeft: 3,
          animation: "blink 0.9s infinite",
        }}
      />
    </span>
  );
}
