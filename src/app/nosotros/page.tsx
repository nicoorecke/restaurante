'use client';

import { useState } from 'react';
import styles from './page.module.css';

const menuData = {
  entradas: {
    label: 'Entradas',
    note: 'Para compartir o comenzar la experiencia',
    items: [
      { name: 'Tabla de embutidos', desc: 'Salame, bondiola, panceta y quesos regionales', price: '$3.200' },
      { name: 'Provoleta a la brasa', desc: 'Con orégano fresco, tomate asado y pan de campo', price: '$2.800' },
      { name: 'Chorizo criollo', desc: 'Con chimichurri y limón', price: '$1.900' },
      { name: 'Mollejas al verdeo', desc: 'Vuelta y vuelta, con cebolla de verdeo y vino blanco', price: '$3.600' },
    ],
  },
  cortes: {
    label: 'Cortes',
    note: 'Todo nuestro fuego en un solo plato',
    items: [
      { name: 'Entraña fina (300g)', desc: 'Corte premium, tierno y jugoso, a las brasas', price: '$6.200' },
      { name: 'Bife de chorizo (400g)', desc: 'El clásico argentino, punto exacto', price: '$7.400' },
      { name: 'Costillar al asador', desc: 'Para dos personas, 12 horas a la cruz', price: '$16.800' },
      { name: 'Vacío (350g)', desc: 'Lento y a fuego bajo, con salsa criolla', price: '$5.900' },
      { name: 'Tira de asado', desc: 'Corte tradicional pampeano, con chimichurri', price: '$5.400' },
    ],
  },
  guarniciones: {
    label: 'Guarniciones',
    note: 'Para complementar el fuego',
    items: [
      { name: 'Papas rústicas', desc: 'Con romero y sal gruesa, al horno de barro', price: '$1.800' },
      { name: 'Ensalada mixta', desc: 'Verdes, tomate, cebolla morada y aderezo de la casa', price: '$1.600' },
      { name: 'Grelos salteados', desc: 'Con ajo y oliva', price: '$1.400' },
      { name: 'Polenta cremosa', desc: 'Con manteca y parmesano', price: '$1.900' },
    ],
  },
  postres: {
    label: 'Postres',
    note: 'El cierre perfecto',
    items: [
      { name: 'Flan casero', desc: 'Con dulce de leche y crema batida', price: '$1.600' },
      { name: 'Panqueques de dulce de leche', desc: 'Tibios, con helado de crema', price: '$2.200' },
      { name: 'Queso y dulce', desc: 'Muzarella o brie con membrillo o batata', price: '$1.800' },
    ],
  },
  bebidas: {
    label: 'Bebidas',
    note: 'Vinos, aperitivos y más',
    items: [
      { name: 'Malbec Luján de Cuyo', desc: 'Copa / Botella', price: '$1.200 / $5.800' },
      { name: 'Torrontés Salta', desc: 'Copa / Botella', price: '$1.000 / $4.800' },
      { name: 'Fernet con Coca', desc: '350ml', price: '$1.400' },
      { name: 'Agua mineral', desc: 'Con o sin gas, 500ml', price: '$600' },
      { name: 'Cerveza artesanal', desc: 'Rubia o Stout, pinta', price: '$1.800' },
    ],
  },
};

type TabKey = keyof typeof menuData;

export default function MenuPage() {
  const [active, setActive] = useState<TabKey>('entradas');
  const section = menuData[active];

  return (
    <>
      <div className={styles.header}>
        <div className={styles.header__inner}>
          <p className="section-label">Carta</p>
          <h1 className="section-title">Nuestro Menú</h1>
          <p className={styles.subtitle}>
            Productos de estación, fuego de quebracho y recetas que no cambian desde que abrimos.
          </p>
        </div>
      </div>

      <div className={styles.tabs}>
        <div className={styles.tabs__inner}>
          {(Object.keys(menuData) as TabKey[]).map((key) => (
            <button
              key={key}
              className={`${styles.tab} ${active === key ? styles.active : ''}`}
              onClick={() => setActive(key)}
            >
              {menuData[key].label}
            </button>
          ))}
        </div>
      </div>

      <section className={styles.menu}>
        <div className={styles.menu__inner}>
          <h2 className={styles.section__title}>{section.label}</h2>
          <p className={styles.section__note}>{section.note}</p>
          <div className={styles.items}>
            {section.items.map((item) => (
              <div key={item.name} className={styles.item}>
                <div className={styles.item__left}>
                  <p className={styles.item__name}>{item.name}</p>
                  <p className={styles.item__desc}>{item.desc}</p>
                </div>
                <span className={styles.item__price}>{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}