import Link from 'next/link';
import styles from './page.module.css';

const dishes = [
  {
    emoji: '🥩',
    name: 'Costillar al Asador',
    desc: 'Doce horas a la cruz, con sal patagónica y chimichurri de la casa.',
    price: '$8.400',
  },
  {
    emoji: '🫀',
    name: 'Entraña Fina',
    desc: 'Corte premium a las brasas, acompañado de papas rústicas y alioli.',
    price: '$6.200',
  },
  {
    emoji: '🍷',
    name: 'Mollejas a la Brasa',
    desc: 'Vuelta y vuelta sobre leña de quebracho, con limón y perejil.',
    price: '$5.800',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.hero__bg} />
        <div className={styles.hero__grid} />
        <div className={styles.hero__content}>
          <p className={styles.hero__label}>Buenos Aires · Desde 1998</p>
          <h1 className={styles.hero__title}>
            La<br /><em>Brasa</em>
          </h1>
          <p className={styles.hero__subtitle}>
            Cocina de fuego y memoria. Cada corte cuenta una historia,
            cada llama guarda un ritual.
          </p>
          <div className={styles.hero__actions}>
            <Link href="/reservas" className="btn-primary">Reservar mesa</Link>
            <Link href="/menu" className="btn-ghost">Ver menú</Link>
          </div>
        </div>
        <div className={styles.hero__scroll}>
          <div className={styles.hero__scroll__line} />
          <span>Scroll</span>
        </div>
      </section>

      {/* Feature strip */}
      <div className={styles.features}>
        <div className={styles.features__inner}>
          {[
            { icon: '🔥', title: 'Fuego de Quebracho', desc: 'Leña dura para un sabor inigualable' },
            { icon: '🥩', title: 'Carne de Origen', desc: 'Proveedores seleccionados del norte y la pampa' },
            { icon: '🍷', title: 'Cava Propia', desc: 'Más de 120 etiquetas nacionales e importadas' },
          ].map((f) => (
            <div key={f.title} className={styles.features__item}>
              <div className={styles.features__icon}>{f.icon}</div>
              <p className={styles.features__title}>{f.title}</p>
              <p className={styles.features__desc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Highlight */}
      <section className={styles.highlight}>
        <div className={styles.highlight__inner}>
          <div className={styles.highlight__visual}>
            <div className={styles.highlight__img_main}>🔥</div>
            <div className={styles.highlight__img_accent}>
              <strong>25+</strong>
              <span>años de fuego</span>
            </div>
          </div>
          <div className={styles.highlight__text}>
            <p className="section-label">Nuestra historia</p>
            <h2 className="section-title">El fuego como filosofía</h2>
            <p className={styles.highlight__body}>
              La Brasa nació de una obsesión: dominar el fuego para transformar
              la carne en una experiencia única. Desde 1998, mantenemos encendidos
              los mismos fogones que don Héctor Valdés inició en Palermo.
            </p>
            <p className={styles.highlight__body}>
              Hoy su hijo Martín continúa el legado, incorporando técnicas modernas
              sin traicionar el rito ancestral de la parrilla argentina.
            </p>
            <Link href="/nosotros" className="btn-primary">Conocer más</Link>
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className={styles.specialties}>
        <div className={styles.specialties__header}>
          <p className="section-label">Especialidades</p>
          <h2 className="section-title">Lo que nos define</h2>
          <div className="divider" />
        </div>
        <div className={styles.specialties__grid}>
          {dishes.map((d) => (
            <div key={d.name} className={styles.specialties__card}>
              <div className={styles.specialties__emoji}>{d.emoji}</div>
              <p className={styles.specialties__name}>{d.name}</p>
              <p className={styles.specialties__desc}>{d.desc}</p>
              <p className={styles.specialties__price}>{d.price}</p>
            </div>
          ))}
        </div>
        <div className={styles.specialties__footer}>
          <Link href="/menu" className="btn-ghost">Ver menú completo</Link>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.cta__inner}>
          <h2 className={styles.cta__title}>
            Una mesa, <em>una noche</em>,<br />un recuerdo
          </h2>
          <p className={styles.cta__sub}>
            Reservá con anticipación y asegurate el mejor lugar de la casa.
            Atendemos grupos, eventos privados y celebraciones especiales.
          </p>
          <Link href="/reservas" className="btn-primary">Hacer reserva</Link>
        </div>
      </section>
    </>
  );
}