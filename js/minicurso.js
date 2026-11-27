(() => {
  const QUESTOES = [
    {
      eixo: 'NegligêncIA • Voz clonada no WhatsApp',
      pergunta: '1. Você recebe no WhatsApp um áudio com a voz idêntica à de um familiar pedindo um Pix urgente porque acabou de trocar de número. Qual atitude evita o golpe?',
      opcoes: [
        'Fazer o Pix imediatamente para não atrasar a ajuda.',
        'Ligar para o número antigo já salvo na agenda ou confirmar pessoalmente com a família antes de enviar qualquer valor.',
        'Responder para o próprio número novo perguntando a data de nascimento do parente.'
      ],
      correta: 1,
      explicacao: 'Programas atuais conseguem imitar uma voz usando de 3 a 10 segundos de áudio público. A confirmação precisa acontecer fora da conversa suspeita, ligando para o contato já salvo ou por chamada de vídeo.'
    },
    {
      eixo: 'NegligêncIA • Vídeo às vésperas da eleição',
      pergunta: '2. Na noite anterior à votação, circula nos grupos um vídeo sem fonte oficial mostrando um candidato supostamente confessando um crime. O que fazer antes de repassar?',
      opcoes: [
        'Compartilhar imediatamente porque, se está em vídeo, não há dúvida.',
        'Confiar se o vídeo não apresentar defeitos visuais como mãos tortas ou falhas na boca.',
        'Abrir outra aba para checar em jornais confiáveis, agências de verificação e nos canais do TSE se o registro é verdadeiro.'
      ],
      correta: 2,
      explicacao: 'Montagens atuais já não deixam falhas óbvias na imagem, e a Resolução TSE nº 23.732/2024 proíbe deepfakes eleitorais. Conferir em fontes independentes evita espalhar fraudes de última hora.'
    },
    {
      eixo: 'EcoFake • Desastre climático e doação fraudulenta',
      pergunta: '3. Em meio a enchentes graves, aparece nas redes um anúncio patrocinado pedindo doações via Pix para uma página com nome parecido ao de um site conhecido. Como agir com segurança?',
      opcoes: [
        'Doar na hora sem conferir o endereço, pois toda emergência exige pressa.',
        'Confirmar o endereço oficial do site e verificar se a campanha pertence à Defesa Civil, a órgãos públicos ou a entidades reconhecidas.',
        'Repassar o anúncio nos grupos avisando que você não sabe se é verdadeiro.'
      ],
      correta: 1,
      explicacao: 'Levantamentos do NetLab UFRJ nas enchentes do Rio Grande do Sul em 2024 mostraram centenas de anúncios pagos falsos que imitavam sites legítimos para desviar doações.'
    },
    {
      eixo: 'EcoFake • Propaganda ambiental sem comprovação',
      pergunta: '4. Uma empresa com histórico de alto impacto ambiental lança uma campanha dizendo ser "100% neutra para o clima", mas não apresenta auditoria nem metas verificáveis. Como ler essa peça?',
      opcoes: [
        'Como possível prática de greenwashing (maquiagem verde), que exige confronto com dados públicos e relatórios científicos como os do IPCC.',
        'Como garantia automática de que a empresa não gera mais poluição.',
        'Como prova de que as mudanças climáticas não têm relação com atividade industrial.'
      ],
      correta: 0,
      explicacao: 'O Observatório do Clima aponta o greenwashing como tática comum para passar impressão de responsabilidade ecológica sem reduzir emissões reais nem aceitar regras mais firmes.'
    },
    {
      eixo: 'FakeMed • Tratamento médico milagroso',
      pergunta: '5. Um vídeo viral promete "cura definitiva em 7 dias" para uma doença crônica e afirma que os médicos escondem a fórmula por interesse financeiro. Qual é o principal sinal de alerta?',
      opcoes: [
        'O vídeo ter milhares de curtidas e comentários elogiosos.',
        'A gravação mostrar gráficos coloridos e alguém usando jaleco.',
        'A promessa de cura milagrosa somada à narrativa conspiratória contra tratamentos estudados e comprovados.'
      ],
      correta: 2,
      explicacao: 'Promessas de cura rápida sem comprovação clínica e ataques gerais à medicina são marcas frequentes de charlatanismo. Confirme orientações no Saúde com Ciência e na Fiocruz.'
    },
    {
      eixo: 'FakeMed • Boato sobre vacina no grupo de família',
      pergunta: '6. Um parente encaminha uma mensagem alarmista dizendo que determinada vacina foi proibida por causar problemas graves, usando um recorte de tela sem data nem link. Qual é a melhor resposta?',
      opcoes: [
        'Deixar de tomar a vacina por precaução até aparecer outro vídeo.',
        'Consultar o portal Saúde com Ciência ou o site da Fiocruz e compartilhar a informação confirmada de forma respeitosa no grupo.',
        'Ignorar e sair do grupo sem esclarecer a dúvida para evitar conversa.'
      ],
      correta: 1,
      explicacao: 'Mensagens de saúde sem origem costumam circular com força em grupos familiares. Responder com fontes oficiais acessíveis ajuda a proteger quem confiou no repasse.'
    },
    {
      eixo: 'Desmache • Ataque de gênero e montagem íntima',
      pergunta: '7. Uma mulher passa a sofrer ataques coordenados com imagens íntimas ou falas manipuladas por computador para intimidá-la nas redes. Qual é a conduta correta?',
      opcoes: [
        'Não compartilhar o material, guardar provas (endereço da página, data, hora e capturas de tela) e denunciar em canais como a SaferNet Brasil e autoridades competentes.',
        'Repassar a montagem em outros grupos para mostrar o que está circulando.',
        'Apagar tudo sem registrar evidências porque "faz parte da internet".'
      ],
      correta: 0,
      explicacao: 'Encaminhar montagens não consensuais multiplica a violência de gênero. Preservar provas e denunciar pela SaferNet Brasil ou pelos meios previstos na Lei nº 14.192/2021 ajuda a responsabilizar os agressores.'
    },
    {
      eixo: 'Desmache • Misoginia disfarçada de humor',
      pergunta: '8. Canais de vídeo publicam ataques constantes contra mulheres usando tom de brincadeira e ironia enquanto vendem cursos e recebem doações em transmissões ao vivo. O que isso revela?',
      opcoes: [
        'Apenas entretenimento inofensivo sem consequências fora da tela.',
        'Que a hostilidade contra mulheres também opera como negócio rentável e usa o humor para driblar a moderação das plataformas.',
        'Que somente figuras políticas famosas são afetadas por campanhas digitais.'
      ],
      correta: 1,
      explicacao: 'Estudo do NetLab UFRJ com o Ministério das Mulheres mostrou que canais misóginos monetizam ataques em lives e cursos, usando ironia como disfarce para manter o alcance nas plataformas.'
    }
  ];

  const quizEl = document.getElementById('quiz');
  const resultadoEl = document.getElementById('quizResultado');
  const reiniciarBtn = document.getElementById('quizReiniciar');

  if (!quizEl || !resultadoEl || !reiniciarBtn) return;

  let acertos = 0;
  let respondidas = 0;

  function atualizarResultado() {
    if (respondidas < QUESTOES.length) {
      resultadoEl.textContent = `Respondidas: ${respondidas} de ${QUESTOES.length} questões.`;
      return;
    }

    let orientacao = 'Vale reler as orientações acima para reforçar os sinais de alerta antes de encaminhar conteúdos.';
    if (acertos === QUESTOES.length) {
      orientacao = 'Excelente atenção: você identificou todas as situações de manipulação.';
    } else if (acertos >= 5) {
      orientacao = 'Bom resultado: confira as explicações das questões que errou para fechar qualquer brecha.';
    }

    resultadoEl.textContent = `Você acertou ${acertos} de ${QUESTOES.length} questões. ${orientacao}`;
  }

  function responder(questao, bloco, botaoClicado, indiceEscolhido) {
    if (bloco.dataset.respondida === 'true') return;
    bloco.dataset.respondida = 'true';

    const botoes = bloco.querySelectorAll('button.op');
    botoes.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === questao.correta) {
        btn.classList.add('ok');
      }
    });

    const feedback = bloco.querySelector('.fb');
    const acertou = indiceEscolhido === questao.correta;

    if (acertou) {
      acertos += 1;
      feedback.textContent = `Correto: ${questao.explicacao}`;
    } else {
      botaoClicado.classList.add('erro');
      feedback.textContent = `Atenção: ${questao.explicacao}`;
    }

    respondidas += 1;
    atualizarResultado();
  }

  function renderizarQuiz() {
    acertos = 0;
    respondidas = 0;
    quizEl.innerHTML = '';
    resultadoEl.textContent = '';

    QUESTOES.forEach((questao, qIdx) => {
      const bloco = document.createElement('fieldset');
      bloco.className = 'quiz-pergunta';
      bloco.dataset.respondida = 'false';

      const legenda = document.createElement('legend');
      legenda.textContent = questao.pergunta;
      bloco.appendChild(legenda);

      const eixoInfo = document.createElement('p');
      eixoInfo.className = 'meta';
      eixoInfo.textContent = questao.eixo;
      bloco.appendChild(eixoInfo);

      const opcoesWrap = document.createElement('div');
      opcoesWrap.className = 'quiz-opcoes';

      questao.opcoes.forEach((textoOpcao, opIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'op';
        btn.textContent = textoOpcao;
        btn.addEventListener('click', () => responder(questao, bloco, btn, opIdx));
        opcoesWrap.appendChild(btn);
      });

      bloco.appendChild(opcoesWrap);

      const fb = document.createElement('p');
      fb.className = 'fb';
      fb.setAttribute('aria-live', 'polite');
      fb.id = `fb-q${qIdx + 1}`;
      bloco.appendChild(fb);

      quizEl.appendChild(bloco);
    });
  }

  reiniciarBtn.addEventListener('click', () => {
    renderizarQuiz();
    const primeiraOpcao = quizEl.querySelector('button.op');
    if (primeiraOpcao) primeiraOpcao.focus();
  });

  renderizarQuiz();
})();