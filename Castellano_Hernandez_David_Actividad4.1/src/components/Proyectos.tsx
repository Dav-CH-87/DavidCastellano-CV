interface Proyecto {
  nombre: string;
  descripcion: string;
  tecnologias: string;
}

function Proyectos() {
  const proyectos: Proyecto[] = [
    {
      nombre: "Personajes Canarios",
      descripcion: "Una aplicación web que muestra información sobre personajes históricos de Canarias, incluyendo biografías, imágenes y datos relevantes.",
      tecnologias: "Springboot, React, MySQL, Supabase, TypeScript, HTML y CSS.",
    },
    {
      nombre: "Portfolio Personal",
      descripcion: "Un portfolio web para mostrar mi experiencia y proyectos.",
      tecnologias: "HTML y CSS.",
    },
  ];

  return (
    <section>
      <h2>Proyectos realizados</h2>

      {proyectos.map((proyecto) => (
        <div key={proyecto.nombre}>
          <h3>{proyecto.nombre}</h3>
          <p>{proyecto.descripcion}</p>
          <p>Tecnologías utilizadas: {proyecto.tecnologias}</p>
        </div>
      ))}
    </section>
  );
}

export default Proyectos;