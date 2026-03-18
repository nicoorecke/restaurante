import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__inner}>
        <div>
          <div className={styles.footer__brand}>
            La <span>Brasa</span>
          </div>
          <p className={styles.footer__tagline}>
            Cocina de fuego y memoria.<br />
            Buenos Aires, desde 1998.
          </p>
        </div>

        <div>
          <p className={styles.footer__heading}>Navegación</p>
          <ul className={styles.footer__links}>
            <li><Link href="/">Inicio</Link></li>
            <li><Link href="/menu">Menú</Link></li>
            <li><Link href="/nosotros">Nosotros</Link></li>
            <li><Link href="/reservas">Reservas</Link></li>
          </ul>
        </div>

        <div className={styles.footer__info}>
          <p className={styles.footer__heading}>Encontranos</p>
          <p>Av. del Libertador 1420<br />Palermo, Buenos Aires</p>
          <p>Lun – Dom: 12:30 – 15:30<br />20:00 – 00:00</p>
          <p>+54 11 4822-0000</p>
        </div>
      </div>

      <div className={styles.footer__bottom}>
        <p className={styles.footer__copy}>
          © {new Date().getFullYear()} La Brasa. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}