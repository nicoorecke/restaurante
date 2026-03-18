import styles from './page.module.css';

export const metadata = {
  title: 'Nosotros — La Brasa',
};

export default function NosotrosPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.hero__inner}>
          <p className="section-label">Nuestra historia</p>
          <h1 className="section-title">Fuego, familia<br />y tradición</h1>
          <p className={styles.hero__sub}>
            Desde 1998, los Valdés mantienen encendido el mismo fuego en Palermo.
            Una historia que empezó como un sueño y hoy es parte del alma gastronómica de Buenos Aires.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className={styles.story}>
        <div className={styles.story__inner}>
          <div className={styles.story__text}>
            <p className="section-label">El origen</p>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '32px' }}>
              Don Héctor y el primer fuego
            </h2>
            <p>
              Todo comenzó con Héctor Valdés, un tucumano que llegó a Buenos Aires con una sola certeza:
              nadie en la ciudad sabía hacer un asado como en el norte. En marzo de 1998 alquiló un
              pequeño local en Palermo, armó una parrilla artesanal y abrió sin cartel ni publicidad.
            </p>
            <p>
              La fila desbordaba la vereda en menos de un mes. No había secreto: leña de quebracho,
              sal gruesa, tiempos respetados. El fuego hacía el resto.
            </p>
            <p>
              Hoy su hijo Martín lidera la cocina incorporando técnicas contemporáneas sin traicionar
              nunca la esencia: el contacto directo entre la llama y la carne, sin atajos ni concesiones.
            </p>
          </div>
          <div className={styles.story__visual}>
            <div className={styles.story__stat_grid}>
              {[
                { n: '25+', label: 'Años de historia' },
                { n: '18', label: 'Premios gastronómicos' },
                { n: '400+', label: 'Comensales por semana' },
                { n: '3', label: 'Generaciones' },
              ].map((s) => (
                <div key={s.label} className={styles.story__stat}>
                  <strong>{s.n}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <div className={styles.story__quote}>
              <blockquote>
                "El asado no es una técnica, es una conversación entre el fuego y la paciencia."
              </blockquote>
              <cite>— Héctor Valdés, fundador</cite>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={styles.team}>
        <div className={styles.team__header}>
          <p className="section-label">El equipo</p>
          <h2 className="section-title">Quiénes somos</h2>
          <div className="divider" />
        </div>
        <div className={styles.team__grid}>
          {[
            { emoji: '👨‍🍳', name: 'Martín Valdés', role: 'Chef & propietario', bio: 'Hijo de Héctor, formado en Buenos Aires y San Sebastián. Fusiona la técnica del fuego con la vanguardia culinaria.' },
            { emoji: '🔥', name: 'Roberto Cáceres', role: 'Maestro parrillero', bio: '30 años frente al fuego. Conoce cada corte como si fuera propio y maneja la brasa con precisión milimétrica.' },
            { emoji: '🍷', name: 'Valentina Greco', role: 'Sommelier', bio: 'Formada en Mendoza y certificada por el WSET. Diseñó nuestra cava y los maridajes de la carta estacional.' },
          ].map((t) => (
            <div key={t.name} className={styles.team__card}>
              <div className={styles.team__avatar}>{t.emoji}</div>
              <p className={styles.team__name}>{t.name}</p>
              <p className={styles.team__role}>{t.role}</p>
              <p className={styles.team__bio}>{t.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className={styles.values}>
        <div className={styles.values__header}>
          <p className="section-label">Lo que nos mueve</p>
          <h2 className="section-title">Nuestros valores</h2>
          <div className="divider" />
        </div>
        <div className={styles.values__grid}>
          {[
            { icon: '🔥', title: 'Fuego real', desc: 'Solo leña de quebracho. Nunca gas, nunca atajos.' },
            { icon: '🌿', title: 'Origen trazado', desc: 'Cada insumo viene de proveedores que conocemos hace años.' },
            { icon: '🤝', title: 'Hospitalidad', desc: 'Recibimos a cada comensal como si fuera la primera y última vez.' },
            { icon: '📖', title: 'Legado', desc: 'Cuidamos las recetas de don Héctor como documentos históricos.' },
          ].map((v) => (
            <div key={v.title} className={styles.values__item}>
              <div className={styles.values__icon}>{v.icon}</div>
              <p className={styles.values__title}>{v.title}</p>
              <p className={styles.values__desc}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}