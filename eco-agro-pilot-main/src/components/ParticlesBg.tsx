import Particles from "react-tsparticles";

export default function ParticlesBg() {
  return (
    <Particles
      className="fixed inset-0 -z-10"
      options={{
        fullScreen: { enable: false },
        particles: {
          number: { value: 25 },
          size: { value: 2.2 },
          opacity: { value: 0.22 },
          move: { speed: 0.8 },
          links: { enable: true, opacity: 0.25, color: "#4caf50" }
        },
      }}
    />
  );
}

