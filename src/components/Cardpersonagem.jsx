import styles from './CardPersonagem.module.css';

function CardPersonagem({ foto, nome, afiliacao, descricao }) {
  return (
    <div className={styles.card}>
      <img src={foto} alt={nome} className={styles.imagem} />
      <div className={styles.conteudo}>
        <h3 className={styles.titulo}>{nome}</h3>
        <span className={styles.badge}>{afiliacao}</span>
        <p className={styles.texto}>{descricao}</p>
      </div>
    </div>
  );
}

export default CardPersonagem;