import foto from "../assets/DavidCastellano.jpg";

interface HeaderProps {
  nombre: string;
  perfil: string;
}

function Header({ nombre, perfil }: HeaderProps) {
  return (
    <header>
      <img src={foto} alt="Fotografía de David Castellano" />
      <h1>{nombre}</h1>
      <p>{perfil}</p>
    </header>
  );
}

export default Header;