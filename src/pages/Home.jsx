import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.overlay}></div>
        <video
          className={styles.videoBackground}
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/file.mp4" type="video/mp4" />
        </video>
        <div className={styles.heroContent}>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.2, duration: 0.8 }} // Waits for curtain
          >
            Domina el Comercio <span className={styles.gold}>Exterior</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.4, duration: 0.8 }}
          >
            Cursos especializados para llevar tu carrera al siguiente nivel.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.6, duration: 0.8 }}
          >
            <Link to="/cursos" className={styles.heroButton}>Ver Cursos</Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.stats}>
        <div className={styles.statItem}>
          <h2>+90,000</h2>
          <p>Alumnos Impactados</p>
        </div>
        <div className={styles.statItem}>
          <h2>+150</h2>
          <p>Cursos Especializados</p>
        </div>
        <div className={styles.statItem}>
          <h2>11</h2>
          <p>Alianzas Estratégicas</p>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.featureCard}>
          <h3>Partner Oficial de TikTok</h3>
          <p>Somos la primera institución educativa en Latam aliada con TikTok.</p>
        </div>
        <div className={styles.featureCard}>
          <h3>Premio El Varayoc</h3>
          <p>Reconocidos como Líderes en la Innovación Educativa.</p>
        </div>
        <div className={styles.featureCard}>
          <h3>Doble Certificación</h3>
          <p>Respaldo internacional en todos nuestros programas.</p>
        </div>
        <div className={styles.featureCard}>
          <h3>Programa SOE</h3>
          <p>Soporte Orientado al Estudiante personalizado.</p>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className={styles.newsletter}>
        <h2>Únete a nuestra comunidad</h2>
        <p>Recibe las últimas noticias y ofertas especiales.</p>
        <div className={styles.inputGroup}>
          <input type="email" placeholder="Tu correo electrónico" />
          <button>Suscribirse</button>
        </div>
      </section>
    </div>
  );
};

export default Home;
