import styles from './Home.module.css';

function Home() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.titulo}>Dossiê Umbrella: Arquivos Secretos</h1>
      <p className={styles.subtitulo}>
        Bem-vindo ao banco de dados sobre os incidentes biológicos, informacoes dos agentes em campo, a historia e linha do tempo
      </p>
      <div className={styles.alerta}>
        NÍVEL DE ACESSO: RESTRITO — Navegue pelo menu superior para consultar os arquivos.
      </div>
    </section>
  );
}

export default Home;