function Habilidades() {
  const habilidades: string[] = [
    "Lenguajes de programación: Java, JavaScript, Python, Kotlin, TypeScript, HTML y CSS.",
    "Bases de datos: MySQL, SQL, MongoDB, PostgreSQL.",
    "Herramientas de desarrollo: IntelliJ IDEA, Visual Studio Code, Android Studio.",
    "Tecnologías y frameworks: React, Springboot, Supabase.",
    "Otros conocimientos: Control de versiones con Git y GitHub, metodologías ágiles, pruebas unitarias y depuración de código.",
  ];

  return (
    <section>
      <h2>Habilidades técnicas</h2>

      <ul>
        {habilidades.map((habilidad) => (
          <li key={habilidad}>{habilidad}</li>
        ))}
      </ul>
    </section>
  );
}

export default Habilidades;