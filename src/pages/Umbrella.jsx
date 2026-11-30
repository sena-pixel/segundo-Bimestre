import styles from './Umbrella.module.css';

function Umbrella() {
  return (
    <section className={styles.caixa}>
      <h2 className={styles.titulo}>Corporação Umbrella</h2>
      <p className={styles.paragrafo}>
        Fundada por Oswell E. Spencer, Edward Ashford e James Marcus, a Umbrella apresentava-se ao público como uma gigante farmacêutica.
      </p>
      <p className={styles.paragrafo}>
        Nos bastidores, seus laboratórios subterrâneos desenvolviam o Vírus Progenitor, o T-Vírus e o G-Vírus para a criação de Armas Bio-Orgânicas (B.O.W.s).
      </p>
    </section>
  );
}

export default Umbrella;