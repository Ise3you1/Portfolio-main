import React, { useEffect, useRef, useState } from "react";
import "./Styles/Myworks.css";

const projects = [
  {
    name: "The Cube",
    className: "card-back",
    image:
      "https://dl.dropboxusercontent.com/scl/fi/6d0lje8jjo0inn5m73d4r/Spin-Cube-Icon.jpg?rlkey=ln9ihgevc5ks336dut9efxm8a&st=gw3tkpgm&dl=0",
    description:
      "Mi primer juego: una serie de puzzles para encontrar la salida de un cubo en 3D. Incluye colores vibrantes y una dificultad que aumenta en cada nivel.",
    downloadUrl:
      "https://drive.google.com/file/d/1VDyUKHfVh4W3FxBnvZc8ovZ7w91Z4Jf7/view?usp=drive_link",
  },
  {
    name: "RainRunner",
    className: "card-2",
    image:
      "https://dl.dropboxusercontent.com/scl/fi/ifgoam9n5oe4uabutrhue/Rain-Runner-icon.jpg?rlkey=7r532v0sfpxyo3qnum4uma1tc&st=85ad4org&dl=0",
    description:
      "Mi segundo proyecto: un juego semifrenético para quienes buscan desafíos y quieren conseguir todos los puntos. Pone a prueba tus reflejos y tu visión.",
    downloadUrl:
      "https://drive.google.com/file/d/1eJsxccy9xF7XQv-KQQHLYLyRGjqWjzcN/view?usp=sharing",
  },
  {
    name: "Suma",
    className: "card-3",
    description:
      "Proyecto educativo que no llegué a terminar, pensado para niños. Practica operaciones aritméticas simples con cronómetro, respuestas de opción múltiple y una interfaz divertida inspirada en un cuaderno.",
    downloadUrl:
      "https://drive.google.com/file/d/1eJsxccy9xF7XQv-KQQHLYLyRGjqWjzcN/view?usp=sharing",
  },
];

function Myworks() {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.unobserve(node);
  }, []);

  return (
    <section id="work" className="work-container" aria-label="Mis proyectos">
      <img
        className="account-notice-image"
        src={`${process.env.PUBLIC_URL}/google-play-suspendido.svg`}
        alt="Cuenta de Google Play suspendida por falta de uso. Puedes probar mis proyectos descargando sus APK desde los enlaces de esta sección."
      />
      <p className="apk-compatibility-note">
        Estos APK son versiones antiguas. Para instalarlos y probarlos, se
        recomienda usar Android 12, 13 o 14.
      </p>

      <div
        className={`card-container ${isVisible ? "animate-cards" : ""}`}
        ref={containerRef}
      >
        {projects.map((project) => (
          <article className={`card ${project.className}`} key={project.name}>
            {project.image && <img src={project.image} alt={`Icono de ${project.name}`} />}
            <i className="bi bi-suit-spade-fill card-icon-top-left" aria-hidden="true"></i>
            <i className="bi bi-suit-spade-fill card-icon-bottom-right" aria-hidden="true"></i>
            <div className="card-icon" aria-hidden="true">
              <i className={`bi ${project.name === "Suma" ? "bi-journal-check" : "bi-controller"}`}></i>
            </div>
            <h2><strong>{project.name}</strong></h2>
            <p>{project.description}</p>
            <a
              href={project.downloadUrl}
              className="button"
              target="_blank"
              rel="noreferrer"
            >
              Descargar APK
              <i className="bi bi-download" aria-hidden="true"></i>
            </a>
          </article>
        ))}

        <div className="card card-front" aria-hidden="true">
          <div className="card-icon-front">
            <i className="bi bi-briefcase"></i>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Myworks;
