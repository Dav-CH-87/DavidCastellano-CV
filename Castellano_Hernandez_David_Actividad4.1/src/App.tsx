import Header from "./components/Header";
import SobreMi from "./components/SobreMi";
import Formacion from "./components/Formacion";
import Habilidades from "./components/Habilidades";
import Proyectos from "./components/Proyectos";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div>
      <Header 
        nombre="David Castellano" 
        perfil="Estudiante de Desarrollo de Aplicaciones Multiplataforma" 
      />
      <SobreMi />
      <Formacion />
      <Habilidades />
      <Proyectos />
      <Contacto />
      <Footer />
    </div>
  );
}

export default App;