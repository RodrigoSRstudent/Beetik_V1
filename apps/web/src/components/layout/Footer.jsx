import { Link } from 'react-router-dom';

// TODO F1.6: reemplazar con datos reales de contacto y las políticas del proyecto.
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <strong>Contacto</strong>
          <p>contacto@ejemplo.com</p>
        </div>
        <div>
          <strong>Ayuda</strong>
          <p><Link to="/catalogo">Cómo solicitar una pieza</Link></p>
        </div>
        <div>
          <strong>Políticas</strong>
          <p>Privacidad y términos (pendiente)</p>
        </div>
      </div>
    </footer>
  );
}
