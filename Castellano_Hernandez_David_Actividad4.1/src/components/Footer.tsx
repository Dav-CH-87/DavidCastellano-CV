function Footer() {
  const añoActual: number = new Date().getFullYear();

  return (
    <footer>
      <p>David Castellano - {añoActual}</p>
      <p>Aplicación desarrollada con React y TypeScript</p>
    </footer>
  );
}

export default Footer;