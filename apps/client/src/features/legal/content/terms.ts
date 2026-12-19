import type { LegalDocument } from '../types';

export const TERMS_OF_USE: LegalDocument = {
  title: 'Termos de Uso',
  description:
    'As regras para usar o Rastro da Aposta: o que o serviço faz, o que não faz e as responsabilidades de cada um.',
  updatedAt: '2026-12-19',
  draft: true,
  sections: [
    {
      id: 'o-que-e',
      title: 'O que é o Rastro e quem o oferece',
      blocks: [
        {
          p: 'Ao usar o Rastro da Aposta, você concorda com estes termos e com a Política de Privacidade. Se não concordar, não use o serviço.',
        },
        {
          ul: [
            '**Quem oferece:** Kyoris Tech, CNPJ [CNPJ], com sede em [endereço].',
            '**O que o Rastro faz:** ajuda você a montar uma denúncia sobre publicidade de apostas, com perfil, link, código promocional e prints, e a enviá-la aos canais oficiais seguindo um passo a passo. Depois, você acompanha pelo protocolo.',
            '**Quanto custa:** nada. O serviço é gratuito e não exige cadastro.',
          ],
        },
        { h3: 'O que o Rastro não é' },
        {
          ul: [
            'Não é órgão público nem canal oficial do governo, e não substitui o Fala.BR, a polícia, o Procon ou o seu banco.',
            'Não envia denúncias por você: o envio aos órgãos é feito por você, com a sua conta gov.br.',
            'Não julga, não acusa e não garante que a denúncia resulte em bloqueio, multa ou qualquer outra medida. Quem decide são os órgãos competentes.',
            'Não é assessoria jurídica. Em caso de prejuízo grave, procure a Defensoria Pública ou um advogado.',
          ],
        },
      ],
    },
    {
      id: 'responsabilidades',
      title: 'Como usar o Rastro com responsabilidade',
      blocks: [
        { p: 'Você responde pelo que denuncia. Envie só o que viu de fato e o que pode mostrar.' },
        { h3: 'Ao denunciar, você se compromete a' },
        {
          ul: [
            'relatar fatos verdadeiros, sem inventar ou exagerar;',
            'enviar prints reais, sem montagem ou edição que mude o conteúdo;',
            'revisar o texto gerado antes de enviá-lo a qualquer órgão;',
            'guardar o protocolo e o código de acesso, que só você tem.',
          ],
        },
        {
          p: 'Denúncia falsa feita de propósito pode ser crime de denunciação caluniosa (art. 339 do Código Penal) e gerar responsabilidade civil.',
        },
        { h3: 'Não é permitido' },
        {
          ul: [
            'usar o Rastro para perseguir, ameaçar ou expor alguém;',
            'incluir no relato endereço, documentos, telefone ou dados de família de qualquer pessoa;',
            'enviar conteúdo sexual, violento ou de ódio, ou arquivos que não sejam imagens;',
            'enviar denúncias em massa, por automação ou em nome de outra pessoa sem autorização;',
            'tentar burlar a segurança, os limites de uso ou a verificação anti-robô;',
            'usar o serviço para promover apostas ou qualquer produto.',
          ],
        },
      ],
    },
    {
      id: 'conteudo-e-ia',
      title: 'Conteúdo enviado, inteligência artificial e direitos autorais',
      blocks: [
        {
          p: 'O que você envia continua sendo seu. Você só autoriza o Rastro a usar esse conteúdo para prestar o serviço.',
        },
        {
          ul: [
            'Ao enviar relato e prints, você autoriza a Kyoris Tech, de forma gratuita e não exclusiva, a guardá-los, processá-los e organizá-los para montar a denúncia, gerar o PDF e manter o acompanhamento, pelos prazos da Política de Privacidade.',
            'Os perfis, sites e códigos citados entram numa base interna usada para organizar denúncias e identificar recorrência. Ela não é publicada.',
            'Prints podem conter marcas e imagens de terceiros. Eles são usados só como evidência para os órgãos, o que a lei permite.',
          ],
        },
        { h3: 'Sobre o texto gerado pela IA' },
        {
          ul: [
            'A IA sugere um texto com base no que você enviou. Ela pode errar ou deixar algo de fora.',
            'Confira e corrija o texto antes de enviar. Ao enviá-lo a um órgão, a denúncia passa a ser sua.',
          ],
        },
        { h3: 'Sobre o site' },
        {
          p: 'A marca Rastro da Aposta, a identidade visual, os textos dos guias e o código do site pertencem à Kyoris Tech. Você pode compartilhar os guias citando a fonte, mas não pode copiar o site ou usar a marca como se fosse sua.',
        },
      ],
    },
    {
      id: 'disponibilidade',
      title: 'Disponibilidade, responsabilidade e suspensão',
      blocks: [
        {
          p: 'Trabalhamos para manter o Rastro no ar e correto, mas ele é oferecido como está, sem garantia de funcionamento contínuo.',
        },
        {
          ul: [
            'O site pode ficar fora do ar para manutenção, por falha de fornecedores ou por ataques. Quando possível, avisaremos antes.',
            'Os guias de cada órgão são revisados com frequência, mas os órgãos podem mudar seus sites e regras sem aviso. A data de revisão aparece em cada guia.',
            'A Kyoris Tech não responde pelas decisões, prazos ou respostas dos órgãos, nem pelo uso que você fizer do texto gerado.',
            'Nada nestes termos afasta direitos que a lei garante a você, inclusive os do Código de Defesa do Consumidor quando aplicável.',
          ],
        },
        { h3: 'Suspensão e remoção' },
        {
          p: 'Podemos recusar, marcar como inválida ou apagar uma denúncia, e bloquear o acesso de quem a enviou, quando houver sinal claro de:',
        },
        {
          ul: [
            'denúncia falsa, abusiva ou repetida em massa;',
            'violação das regras de uso acima;',
            'ordem judicial ou pedido legítimo de autoridade.',
          ],
        },
        {
          p: 'A decisão fica registrada com o motivo. Se você discordar, pode pedir revisão pelo e-mail de contato.',
        },
      ],
    },
    {
      id: 'citados',
      title: 'Pedidos de quem foi citado',
      blocks: [
        {
          p: 'Quem mantém um perfil ou site citado numa denúncia pode pedir acesso aos dados, correção ou se opor ao tratamento, como explica a Política de Privacidade. Para proteger quem denuncia, não revelamos a autoria de nenhuma denúncia, salvo ordem judicial.',
        },
      ],
    },
    {
      id: 'mudancas',
      title: 'Mudanças nestes termos',
      blocks: [
        {
          p: 'Podemos atualizar estes termos para refletir mudanças no serviço ou na lei. Mudanças importantes serão avisadas no site com antecedência, e a data no topo será atualizada. Continuar usando o Rastro depois disso significa aceitar a nova versão.',
        },
      ],
    },
    {
      id: 'lei-e-foro',
      title: 'Lei aplicável e foro',
      blocks: [
        {
          p: 'Estes termos seguem a lei brasileira. Eventuais disputas serão resolvidas no foro do seu domicílio, como prevê o Código de Defesa do Consumidor, ou, quando ele não se aplicar, no foro de [cidade da sede], São Paulo.',
        },
      ],
    },
    {
      id: 'contato',
      title: 'Contato',
      blocks: [
        {
          p: 'Dúvidas sobre estes termos: [e-mail de contato]. Assuntos de dados pessoais: [e-mail do encarregado].',
        },
      ],
    },
  ],
};
