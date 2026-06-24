import { useEffect, useState } from "react";

export default function TypingRoles({ roles, typeSpeed = 55, pause = 1400 }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let t;

    if (!deleting && text === current) {
      t = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      // Intentional: flips to the next role once the current one is fully deleted.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % roles.length);
    } else {
      t = setTimeout(() => {
        setText((prev) =>
          deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1)
        );
      }, deleting ? typeSpeed / 2 : typeSpeed);
    }

    return () => clearTimeout(t);
  }, [text, deleting, roleIdx, roles, typeSpeed, pause]);

  return (
    <span className="text-signal">
      {text}
      <span className="inline-block w-[2px] h-[0.9em] bg-signal align-middle ml-0.5 animate-blink" />
    </span>
  );
}
