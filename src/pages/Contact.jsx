import React, { useState } from 'react';
import styles from './Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Gracias por tu mensaje. Nos pondremos en contacto pronto.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Contáctanos</h1>

      <div className={styles.wrapper}>
        <div className={styles.info}>
          <h2>Información</h2>
          <p>Estamos listos para responder tus preguntas.</p>

          <div className={styles.contactBlock}>
            <h3>Oficina Principal (San Isidro)</h3>
            <p><strong>Telf:</strong> 902 148 893</p>
            <p><strong>Horario:</strong> Lun-Sab 10am - 7pm</p>
          </div>

          <div className={styles.contactBlock}>
            <h3>Soporte al Estudiante</h3>
            <p><strong>WhatsApp:</strong> 902 159 672</p>
            <p><strong>Horario:</strong> Lun-Sab 8am - 10:45pm</p>
          </div>

          <div className={styles.contactBlock}>
            <h3>Módulo Santa Anita</h3>
            <p><strong>Telf:</strong> 905 438 469</p>
            <p><strong>Horario:</strong> Lun-Dom 10am - 10pm</p>
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Nombre Completo</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="message">Mensaje</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <button type="submit" className={styles.submitButton}>Enviar Mensaje</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
