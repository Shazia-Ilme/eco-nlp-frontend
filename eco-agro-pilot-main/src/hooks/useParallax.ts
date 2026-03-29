import { useEffect } from "react";

export default function useParallax(intensity = 20) {
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) / innerWidth;
      const y = (e.clientY - innerHeight / 2) / innerHeight;

      document.documentElement.style.setProperty(
        "--parallax-x",
        `${x * intensity}px`
      );
      document.documentElement.style.setProperty(
        "--parallax-y",
        `${y * intensity}px`
      );
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [intensity]);
}
