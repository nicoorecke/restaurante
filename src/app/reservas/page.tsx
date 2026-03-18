'use client';

import { useState, FormEvent } from 'react';
import styles from './page.module.css';

export default function ReservasPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.hero__inner}>
          <p className="section-label">Reservas</p>
          <h1 className="section-title">Reservá tu mesa</h1>
          <p className={styles.hero__sub}>
            Confirmamos tu reserva por WhatsApp o email en menos de 2 horas.
            Para grupos de más de 8 personas, escribinos directamente.
          </p>
        </div>
      </section>

      <section className={styles.layout}>
        <div className={styles.layout__inner}>

          {/* Form */}
          <div>
            {submitted ? (
              <div className={styles.success}>
                <div className={styles.success__icon}>🔥</div>
                <h2 className={styles.success__title}>¡Reserva recibida!</h2>
                <p className={styles.success__msg}>
                  Te confirmamos por WhatsApp o email en las próximas 2 horas.
                  ¡Nos vemos pronto en La Brasa!
                </p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.form__row}>
                  <div className={styles.field}>
                    <label htmlFor="nombre">Nombre</label>
                    <input id="nombre" type="text" placeholder="Tu nombre" required />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="apellido">Apellido</label>
                    <input id="apellido" type="text" placeholder="Tu apellido" required />
                  </div>
                </div>

                <div className={styles.form__row}>
                  <div className={styles.field}>
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" placeholder="tu@email.com" required />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="telefono">Teléfono</label>
                    <input id="telefono" type="tel" placeholder="+54 11..." />
                  </div>
                </div>

                <div className={styles.form__row}>
                  <div className={styles.field}>
                    <label htmlFor="fecha">Fecha</label>
                    <input id="fecha" type="date" required />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="hora">Horario</label>
                    <select id="hora" required>
                      <option value="">Seleccioná</option>
                      <optgroup label="Mediodía">
                        <option>12:30</option>
                        <option>13:00</option>
                        <option>13:30</option>
                        <option>14:00</option>
                        <option>14:30</option>
                      </optgroup>
                      <optgroup label="Noche">
                        <option>20:00</option>
                        <option>20:30</option>
                        <option>21:00</option>
                        <option>21:30</option>
                        <option>22:00</option>
                        <option>22:30</option>
                        <option>23:00</option>
                      </optgroup>
                    </select>
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="personas">Cantidad de personas</label>
                  <select id="personas" required>
                    <option value="">Seleccioná</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n}>{n} {n === 1 ? 'persona' : 'personas'}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="notas">Notas o pedidos especiales</label>
                  <textarea
                    id="notas"
                    placeholder="Cumpleaños, alergias, mesa especial..."
                  />
                </div>

                <div className={styles.form__submit}>
                  <button type="submit" disabled={loading}>
                    {loading ? 'Enviando...' : 'Confirmar reserva'}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className={styles.sidebar}>
            <div className={styles.info_card}>
              <p className={styles.info_card__title}>Horarios</p>
              {[
                ['Lunes – Viernes', '12:30 – 15:30\n20:00 – 00:00'],
                ['Sábado', '12:00 – 16:00\n20:00 – 00:30'],
                ['Domingo', '12:00 – 16:30'],
              ].map(([dia, hora]) => (
                <div key={dia} className={styles.info_card__row}>
                  <span>{dia}</span>
                  <span style={{ whiteSpace: 'pre-line', lineHeight: '1.4' }}>{hora}</span>
                </div>
              ))}
            </div>

            <div className={styles.info_card}>
              <p className={styles.info_card__title}>Ubicación</p>
              <p className={styles.info_card__note}>
                Av. del Libertador 1420, Palermo<br />
                Buenos Aires, Argentina<br /><br />
                A 3 cuadras del subte D, estación Palermo.
              </p>
            </div>

            <div className={styles.info_card}>
              <p className={styles.info_card__title}>Contacto directo</p>
              <div className={styles.info_card__row}>
                <span>WhatsApp</span>
                <span>+54 11 4822-0000</span>
              </div>
              <div className={styles.info_card__row}>
                <span>Email</span>
                <span>hola@labrasa.com.ar</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}