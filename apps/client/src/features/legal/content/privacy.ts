import type { LegalDocument } from '../types';

export const PRIVACY_POLICY: LegalDocument = {
  title: 'Política de Privacidade',
  description:
    'Quais dados o Rastro da Aposta trata, para quê, por quanto tempo e como exercer seus direitos.',
  updatedAt: '2026-12-19',
  draft: true,
  sections: [
    {
      id: 'quem-somos',
      title: 'Quem somos e a quem esta política se aplica',
      blocks: [
        {
          p: 'O Rastro da Aposta guarda o mínimo de dados necessário para você montar, enviar e acompanhar uma denúncia sobre publicidade de apostas. Não pedimos cadastro, nome ou CPF para usar o serviço.',
        },
        {
          ul: [
            '**Controladora:** Kyoris Tech, CNPJ [CNPJ], com sede em [endereço]. É quem decide como os dados são tratados e responde por eles.',
            '**Encarregado de dados (DPO):** [nome], pelo e-mail [e-mail do encarregado].',
            '**Onde vale:** no site rastrodaaposta.com.br e em tudo o que ele oferece: montar a denúncia, gerar o pacote para os canais oficiais e acompanhar pelo protocolo.',
          ],
        },
        {
          p: 'O Rastro é uma iniciativa independente. Não é canal oficial do governo e não substitui o Fala.BR. Quando você envia a denúncia ao Fala.BR ou a outro órgão, o tratamento feito por esse órgão segue a política dele.',
        },
      ],
    },
    {
      id: 'dados',
      title: 'Dados que tratamos',
      blocks: [
        {
          p: 'Tratamos três grupos de dados: os que você envia ao denunciar, os dos perfis e sites citados e os registros técnicos de segurança.',
        },
        { h3: 'De quem denuncia' },
        {
          ul: [
            'Categoria, formato e plataforma da publicação, data em que você a viu e o seu relato.',
            'Prints que você anexa (até 8 imagens). Ao receber, removemos os metadados da imagem, como a localização da foto.',
            'Texto final da denúncia, protocolo do Rastro e o código de acesso, que guardamos só na forma cifrada (hash).',
            'Protocolos que você recebe dos órgãos e o andamento que você registra.',
            'E-mail, só se você quiser receber lembretes ou recuperar o código. Ele fica cifrado.',
          ],
        },
        {
          p: 'Não pedimos seus documentos, telefone ou endereço, e pedimos que você não os inclua no relato. Se o seu nome ou foto aparecer num print, você pode cobrir antes de enviar.',
        },
        { h3: 'Dos perfis e sites citados' },
        {
          ul: [
            'Plataforma, nome de usuário (@), link do perfil, domínio do site e código promocional divulgado, com as datas em que apareceram.',
            'Não buscamos nem guardamos outros dados pessoais de influenciadores, como nome civil, endereço ou documentos.',
            'Essa base é interna: não é publicada, não é pesquisável por visitantes e não forma lista de acusados.',
          ],
        },
        { h3: 'De outras pessoas nos prints' },
        {
          p: 'Nomes, fotos ou comentários de terceiros podem aparecer nas imagens. Eles ficam guardados só como parte da evidência e não são extraídos para a base.',
        },
        { h3: 'Registros técnicos' },
        {
          p: 'Endereço IP transformado em código irreversível (hash), data e hora do acesso, páginas acessadas e resultado da verificação anti-robô. Ações da equipe no painel interno também são registradas.',
        },
        {
          p: 'Não tratamos de propósito dados pessoais sensíveis, como saúde, religião ou orientação sexual.',
        },
      ],
    },
    {
      id: 'finalidades',
      title: 'Para que usamos os dados e com que base legal',
      blocks: [
        {
          p: 'Cada uso tem uma finalidade e uma base da Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018). Não vendemos dados nem os usamos para publicidade.',
        },
        {
          table: {
            head: ['Uso', 'Dados', 'Base legal'],
            rows: [
              [
                'Montar a denúncia e o pacote para os canais oficiais',
                'relato, prints, perfil, link, código',
                'execução do serviço que você pediu (art. 7º, V)',
              ],
              [
                'Guardar o rascunho para você continuar depois',
                'os mesmos da denúncia',
                'execução do serviço (art. 7º, V)',
              ],
              [
                'Acompanhar a denúncia pelo protocolo',
                'protocolo, código cifrado, andamento',
                'execução do serviço (art. 7º, V)',
              ],
              [
                'Enviar lembretes e recuperar o código',
                'e-mail',
                'seu consentimento (art. 7º, I), que você pode retirar quando quiser',
              ],
              [
                'Organizar denúncias e identificar perfis e sites recorrentes',
                'plataforma, @, link, domínio, código',
                'legítimo interesse (art. 7º, IX), avaliado em teste de balanceamento',
              ],
              [
                'Preservar a evidência como foi enviada',
                'dados de terceiros nos prints',
                'legítimo interesse (art. 7º, IX)',
              ],
              [
                'Prevenir abuso e investigar incidentes de segurança',
                'registros técnicos',
                'legítimo interesse (art. 7º, IX)',
              ],
              [
                'Cumprir obrigação legal ou ordem de autoridade',
                'o que for exigido',
                'obrigação legal (art. 7º, II) e exercício de direitos (art. 7º, VI)',
              ],
            ],
          },
        },
        {
          p: 'O teste de balanceamento do legítimo interesse e o relatório de impacto estão disponíveis para a Autoridade Nacional de Proteção de Dados (ANPD) quando pedidos.',
        },
      ],
    },
    {
      id: 'ia-e-fornecedores',
      title: 'Inteligência artificial, fornecedores e compartilhamento',
      blocks: [
        {
          p: 'Usamos inteligência artificial para ler os prints e redigir o texto formal. Você revisa tudo antes de enviar, e nada sai do Rastro para um órgão sem a sua ação.',
        },
        { h3: 'Como a IA é usada' },
        {
          ul: [
            'O relato e os prints são enviados à OpenAI para extrair perfil, link e código e para organizar o texto.',
            'A IA descreve o que aparece nas imagens. Ela não acusa ninguém nem decide se houve infração.',
            'Pela política da OpenAI, dados enviados pela API não são usados para treinar modelos e ficam guardados por até 30 dias só para monitorar abuso.',
            'Se o limite de uso da IA for atingido, você monta a denúncia sem ela, preenchendo os campos.',
          ],
        },
        { h3: 'Fornecedores que tratam dados por nós (operadores)' },
        {
          table: {
            head: ['Fornecedor', 'O que faz no Rastro', 'Onde processa'],
            rows: [
              ['Vercel', 'hospeda o site', '[região]'],
              ['Railway', 'hospeda a API, o banco de dados e as filas', '[região]'],
              [
                'Cloudflare',
                'proteção contra ataques, verificação anti-robô e armazenamento de prints e PDFs',
                '[região]',
              ],
              ['OpenAI', 'leitura dos prints e redação do texto', 'Estados Unidos'],
            ],
          },
        },
        {
          p: 'Parte desses serviços processa dados fora do Brasil. Essas transferências seguem o art. 33 da LGPD, com cláusulas contratuais dos fornecedores e as medidas de segurança descritas abaixo.',
        },
        { h3: 'Com quem mais compartilhamos' },
        {
          ul: [
            'Não enviamos denúncias automaticamente a órgãos públicos. Você envia, com a sua conta gov.br, quando quiser.',
            'Podemos fornecer dados a autoridades quando houver ordem judicial ou obrigação legal. Quando a lei permitir, avisamos quem for afetado.',
            'Não vendemos, alugamos nem cedemos dados a anunciantes, casas de apostas ou qualquer outra empresa.',
          ],
        },
      ],
    },
    {
      id: 'retencao',
      title: 'Por quanto tempo guardamos',
      blocks: [
        {
          p: 'Cada dado tem um prazo. Depois dele, o dado é apagado de forma automática, ou antes disso se você pedir a exclusão.',
        },
        {
          table: {
            head: ['Dado', 'Prazo'],
            rows: [
              ['Rascunho não finalizado', '7 dias'],
              [
                'Denúncia finalizada, prints, PDF e andamento',
                '24 meses após a última atualização',
              ],
              ['E-mail opcional', 'até o encerramento do caso ou 12 meses, o que vier primeiro'],
              ['Perfis, sites e códigos citados', 'enquanto houver denúncia válida ligada a eles'],
              ['Registros técnicos e de segurança', '6 meses'],
              ['Registros de uso da IA (sem conteúdo, só modelo, volume e custo)', '12 meses'],
              [
                'Cópias de segurança (backups) cifradas',
                'até [30] dias após a exclusão no sistema',
              ],
            ],
          },
        },
        {
          p: 'Podemos guardar um dado por mais tempo só quando a lei exigir ou para defesa em processo judicial, e apenas o necessário para isso.',
        },
      ],
    },
    {
      id: 'seguranca',
      title: 'Segurança',
      blocks: [
        {
          p: 'Protegemos os dados com controles técnicos e de acesso. Nenhum sistema é imune a falhas, mas trabalhamos para reduzir riscos e agir rápido se algo acontecer.',
        },
        {
          ul: [
            'Conexões cifradas (HTTPS) e prints guardados em armazenamento privado, cifrado e acessível só por links temporários.',
            'Código de acesso e e-mail guardados cifrados; o IP vira um código irreversível.',
            'O banco de dados não fica exposto na internet, e o site só fala com a API por chamadas assinadas.',
            'Painel interno com acesso restrito, autenticação em duas etapas e registro de cada ação.',
            'Em caso de incidente com risco relevante, avisamos a ANPD e as pessoas afetadas, como manda o art. 48 da LGPD.',
          ],
        },
      ],
    },
    {
      id: 'direitos',
      title: 'Seus direitos',
      blocks: [
        { p: 'Você pode exercer os direitos do art. 18 da LGPD a qualquer momento, sem custo:' },
        {
          ul: [
            'confirmar se tratamos dados seus e acessá-los;',
            'corrigir dados incompletos ou errados;',
            'pedir a exclusão, a anonimização ou o bloqueio de dados desnecessários;',
            'receber seus dados num arquivo (portabilidade);',
            'saber com quem compartilhamos;',
            'retirar o consentimento dado para o e-mail;',
            'se opor a um tratamento feito com base em legítimo interesse.',
          ],
        },
        {
          p: 'Quem denunciou pode apagar a própria denúncia pelo protocolo e código de acesso. Quem tiver um perfil ou site citado pode pedir acesso, correção ou oposição pelo e-mail do encarregado. Respondemos em até 15 dias. Se não ficar satisfeito, você pode reclamar à ANPD em gov.br/anpd.',
        },
        {
          p: 'Para proteger quem denuncia, não revelamos a terceiros quem fez uma denúncia, salvo ordem judicial.',
        },
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies e armazenamento no navegador',
      blocks: [
        {
          p: 'Usamos só o necessário para o site funcionar. Não usamos cookies de publicidade nem de rastreamento.',
        },
        {
          ul: [
            'Cookie de sessão do acompanhamento, cifrado, apagado quando você sai ou após 30 minutos sem uso.',
            'Verificação anti-robô da Cloudflare (Turnstile), que protege o envio.',
            'Preferência de tema claro ou escuro, guardada só no seu navegador.',
          ],
        },
      ],
    },
    {
      id: 'criancas',
      title: 'Crianças e adolescentes',
      blocks: [
        {
          p: 'O Rastro é voltado a maiores de 18 anos. Adolescentes que vejam publicidade de apostas podem usar o serviço com a ajuda de um responsável. Não pedimos idade nem dados que identifiquem menores.',
        },
      ],
    },
    {
      id: 'mudancas',
      title: 'Mudanças nesta política',
      blocks: [
        {
          p: 'Quando mudarmos algo importante, avisaremos no site com antecedência e atualizaremos a data no topo desta página.',
        },
      ],
    },
    {
      id: 'contato',
      title: 'Contato',
      blocks: [{ p: 'Dúvidas e pedidos sobre seus dados: [e-mail do encarregado].' }],
    },
  ],
};
