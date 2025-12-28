import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.column}>
          <h3>CCE</h3>
          <p>Potenciando tu futro profesional con educación de calidad mundial.</p>
        </div>
        <div className={styles.column}>
          <h4>Enlaces</h4>
          <ul>
            <li><a href="/">Inicio</a></li>
            <li><a href="/cursos">Cursos</a></li>
            <li><a href="/nosotros">Nosotros</a></li>
          </ul>
        </div>
        <div className={styles.column}>
          <h4>Contacto</h4>
          <p>info@cce.com</p>
          <p>+51 987 654 321</p>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} Cámara de Comercio Exterior. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
