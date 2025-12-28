import React from 'react';
import styles from './About.module.css';

const About = () => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Sobre Nosotros</h1>
        <p className={styles.subtitle}>Transformando el comercio exterior a través de la excelencia educativa.</p>
      </div>

      <div className={styles.content}>
        <section className={styles.section}>
          <h2>Nuestra Misión</h2>
          <p>
            Capacitar a emprendedores y profesionales con herramientas prácticas y conocimientos actualizados
            para que puedan competir exitosamente en el mercado global.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Nuestra Visión</h2>
          <p>
            Ser la institución líder en Latinoamérica en formación de comercio exterior, reconocida por
            la calidad de nuestros egresados y nuestra innovación constante.
          </p>
        </section>

        <section className={styles.values}>
          <div className={styles.valueCard}>
            <h3>Innovación</h3>
            <p>Constantemente actualizamos nuestros métodos y contenidos.</p>
          </div>
          <div className={styles.valueCard}>
            <h3>Integridad</h3>
            <p>Formamos profesionales con ética y responsabilidad.</p>
          </div>
          <div className={styles.valueCard}>
            <h3>Excelencia</h3>
            <p>Buscamos la perfección en cada detalle de nuestra enseñanza.</p>
            <section className={styles.locations}>
              <h2>Nuestras Sedes</h2>
              <div className={styles.locationGrid}>
                <div className={styles.locationCard}>
                  <h3>Sede San Isidro</h3>
                  <p>Av. Juan de Arona Nro. 151 Int. 501</p>
                  <p>San Isidro, Lima</p>
                </div>
                <div className={styles.locationCard}>
                  <h3>Sede Santa Anita</h3>
                  <p>Av. Nicolás Ayllón 15008</p>
                  <p>Santa Anita, Lima</p>
                </div>
                <div className={styles.locationCard}>
                  <h3>Presencia Internacional</h3>
                  <p>Perú, Ecuador, Colombia, México, Costa Rica</p>
                </div>
              </div>
            </section>

            <section className={styles.programs}>
              <h2>Programas de Impacto</h2>
              <div className={styles.programCard}>
                <h3>Becas "Creciendo Juntos"</h3>
                <p>Programa educativo para incentivar la educación y el desarrollo profesional.</p>
              </div>
              <div className={styles.programCard}>
                <h3>SOE (Soporte Orientado al Estudiante)</h3>
                <p>Acompañamiento personalizado durante todo tu proceso de aprendizaje.</p>
              </div>
            </section>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
