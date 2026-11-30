import styles from './Jogos.module.css';

function Jogos() {
  return (
    <section>
      <h2 className={styles.tituloPagina}>Cronologia dos Principais Jogos</h2>
      <div className={styles.lista}>
        <div className={styles.item}>
          <span className={styles.ano}>1996 / Remake 2002</span>
          <h3>Resident Evil 1</h3>
          <p>A equipe S.T.A.R.S. investiga desaparecimentos nas montanhas Arklay e fica presa na Mansão Spencer.</p>
        </div>
        <div className={styles.item}>
          <span className={styles.ano}>1998 / Remake 2019</span>
          <h3>Resident Evil 2</h3>
          <p>Leon Kennedy e Claire Redfield lutam para escapar da delegacia de Raccoon City infestada pelo T-Vírus.</p>
        </div>
        <div className={styles.item}>
          <span className={styles.ano}>2005 / Remake 2023</span>
          <h3>Resident Evil 4</h3>
          <p>Leon viaja até uma vila rural na Espanha para resgatar a filha do presidente dos Estados Unidos.</p>
        </div>
        <div className={styles.item}>

          <span className={styles.ano}>2026</span>
          <h3>Resident Evil </h3>
          <p>Bryan viaja ate racconcity para uma entrega do tipo A </p>
          
        </div>
      </div>
    </section>
  );
}

export default Jogos;