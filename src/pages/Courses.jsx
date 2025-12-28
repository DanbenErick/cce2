import React from 'react';
import styles from './Courses.module.css';

const coursesData = [
  {
    id: 1,
    title: 'Curso de Excel Profesional',
    description: 'Domina las hojas de cálculo para el entorno empresarial.',
    price: 'S/ 299',
    image: '/Tamano-oficial-para-noticias-16.jpg',
  },
  {
    id: 2,
    title: 'Programa de Inglés Americano A1 - B2',
    description: 'Certificación internacional y metodología práctica.',
    price: 'S/ 279',
    image: '/Tamano-oficial-para-noticias-27.jpg',
  },
  {
    id: 3,
    title: 'Curso Gestión BIM y Revit Architecture',
    description: 'Especialízate en modelado y arquitectura digital.',
    price: 'S/ 329',
    image: '/Tamano-oficial-para-noticias-28.jpg',
  },
  {
    id: 4,
    title: 'Programa de Importación: Academia de Importadores',
    description: 'Aprende a importar de China y el mundo.',
    price: 'S/ 449',
    image: '/Tamano-oficial-para-noticias-30.jpg',
  },
  {
    id: 5,
    title: 'Especialista en Base de Datos con SQL',
    description: 'Gestiona y analiza grandes volúmenes de datos.',
    price: 'S/ 299',
    image: '/Tamano-oficial-para-noticias-49.jpg',
  },
  {
    id: 6,
    title: 'Fundamentos de Diseño UX/UI',
    description: 'Crea experiencias de usuario impactantes.',
    price: 'S/ 209',
    image: '/Tamano-oficial-para-noticias-51.jpg',
  },
  {
    id: 7,
    title: 'Curso Profesional de Publicidad Digital',
    description: 'Domina Facebook Ads, Google Ads y más.',
    price: 'S/ 279',
    image: '/Tamano-oficial-para-noticias-16.jpg',
  },
  {
    id: 8,
    title: 'Programa de Diseño Gráfico y Creatividad',
    description: 'Adobe Photoshop, Illustrator y herramientas creativas.',
    price: 'S/ 299',
    image: '/Tamano-oficial-para-noticias-27.jpg',
  },
  {
    id: 9,
    title: 'Curso Experto en Gestión Ágil de Proyectos',
    description: 'Metodologías Scrum y Agile para líderes.',
    price: 'S/ 279',
    image: '/Tamano-oficial-para-noticias-28.jpg',
  },
  {
    id: 10,
    title: 'Curso de Python de Cero a Experto',
    description: 'Programación versátil para ciencia de datos y web.',
    price: 'S/ 299',
    image: '/Tamano-oficial-para-noticias-30.jpg',
  },
  {
    id: 11,
    title: 'Especialista en Modelado y Visualización 3D',
    description: 'Crea mundos tridimensionales realistas.',
    price: 'S/ 329',
    image: '/Tamano-oficial-para-noticias-49.jpg',
  },
  {
    id: 12,
    title: 'Curso de Power BI + Business Intelligence',
    description: 'Transforma datos en decisiones estratégicas.',
    price: 'S/ 299',
    image: '/Tamano-oficial-para-noticias-51.jpg',
  },
  {
    id: 13,
    title: 'Curso de Ofimática Profesional',
    description: 'Word, PowerPoint y herramientas de oficina.',
    price: 'S/ 279',
    image: '/Tamano-oficial-para-noticias-16.jpg',
  },
  {
    id: 14,
    title: 'Curso Inteligencia Artificial Aplicada',
    description: 'Potencia tu productividad con IA.',
    price: 'S/ 299',
    image: '/Tamano-oficial-para-noticias-27.jpg',
  },
  {
    id: 15,
    title: 'Contabilidad Rápida y Eficaz',
    description: 'Gestión contable para no contadores.',
    price: 'S/ 229',
    image: '/Tamano-oficial-para-noticias-28.jpg',
  },
  {
    id: 16,
    title: 'Especialista en Autocad 2025',
    description: 'Diseño asistido por computadora avanzado.',
    price: 'S/ 279',
    image: '/Tamano-oficial-para-noticias-30.jpg',
  },
];

const Courses = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Nuestros Cursos</h1>
      <div className={styles.grid}>
        {coursesData.map((course) => (
          <div key={course.id} className={styles.card}>
            <div className={styles.imageContainer}>
              <img src={course.image} alt={course.title} className={styles.image} />
            </div>
            <div className={styles.content}>
              <h2 className={styles.courseTitle}>{course.title}</h2>
              <p className={styles.description}>{course.description}</p>
              <div className={styles.footer}>
                <span className={styles.price}>{course.price}</span>
                <button className={styles.button}>Ver Detalles</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
