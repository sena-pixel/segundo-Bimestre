import CardPersonagem from '../components/Cardpersonagem';
import styles from './Personagens.module.css';

import leonImg from '../assets/leon.jpg';
import jillImg from '../assets/jill.jpg';
import claireImg from '../assets/claire.jpg';
import AunstiImg from '../assets/^^.jpg';
import aunstinImg from '../assets/b.jpg';
function Personagens() {
  return (
    <section>
      <h2 className={styles.tituloPagina}>Agentes e Sobreviventes</h2>
      <p className={styles.descricaoPagina}>
        Registros oficiais dos principais envolvidos na contenção do bioterrorismo.
      </p>

      <div className={styles.grade}>
        <CardPersonagem
          foto={leonImg}
          nome="Leon S. Kennedy"
          afiliacao="D.S.O. / Ex-R.P.D."
          descricao="Sobreviveu ao surto de Raccoon City em seu primeiro dia como policial e tornou-se agente especial do governo."
        />
        <CardPersonagem
          foto={jillImg}
          nome="Jill Valentine"
          afiliacao="B.S.A.A. / Ex-S.T.A.R.S."
          descricao="Especialista em táticas de infiltração e desarmamento da equipe Alpha, sobrevivente da Mansão Spencer."
        />
        <CardPersonagem
          foto={claireImg}
          nome="Claire Redfield"
          afiliacao="TerraSave"
          descricao="Foi até Raccoon City procurar seu irmão Chris e hoje atua no resgate de vítimas de ataques bio-orgânicos."
        />
        <CardPersonagem
        foto={AunstiImg}
        nome="Brian (Austin Abrams)"
        afiliacao="quem paga mais"
        descricao="foi ate racooncity para entregar uma medicacao para comabter o virus"
        
        />
        <CardPersonagem
        foto={aunstinImg}
        nome="Austi Abrams(sinto que ja vi ele em algum lugar)"
        afiliacao="sem afiliacao"
        descricao="Gosto dele"
        />
      </div>
    </section>
  );
}

export default Personagens;