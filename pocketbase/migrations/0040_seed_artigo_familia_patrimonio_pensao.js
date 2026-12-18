migrate(
  (app) => {
    const slug =
      'familia-e-patrimonio-execucao-de-pensao-arranjos-familiares-e-solucoes-extrajudiciais'

    // Evitar duplicidade caso a migração seja reexecutada
    try {
      const existing = app.findFirstRecordByData('Artigos', 'slug', slug)
      if (existing) {
        return
      }
    } catch (_) {
      // Registro não existe, prosseguir com a inserção
    }

    const artigosCol = app.findCollectionByNameOrId('Artigos')

    // Localizar Dr. José Roberto de Souza como autor
    let autorId = ''
    try {
      const authorRecord = app.findFirstRecordByData(
        'Team_Members',
        'Nome',
        'José Roberto de Souza',
      )
      autorId = authorRecord.id
    } catch (_) {
      try {
        const fallback = app.findFirstRecordByData('Team_Members', 'Ordem', 1)
        autorId = fallback.id
      } catch (_) {}
    }

    const titulo =
      'Família e patrimônio: execução de pensão (inclusive via Pix), arranjos familiares e soluções extrajudiciais'
    const resumo =
      'Como funciona a execução de pensão alimentícia — inclusive o bloqueio de saldos e transferências Pix via BacenJud —, quais arranjos familiares podem ser formalizados por acordo e como a mediação e a homologação judicial resolvem conflitos sem guerra judicial.'

    const seoTitulo = 'Execução de Pensão Alimentícia: Bloqueio via Pix e Acordos Extrajudiciais'
    const seoDescricao =
      'Como o juiz bloqueia saldos e transferências Pix para cobrar pensão alimentícia (art. 528 CPC), quais arranjos familiares podem ser formalizados por acordo e como a mediação evita a guerra judicial.'

    const imageUrl =
      'https://img.usecurling.com/p/1200/600?q=family%20home%20justice%20scales&color=green'

    const conteudo = `
<p><strong>Resposta direta:</strong> A pensão alimentícia inadimplida pode ser cobrada pela via mais rigorosa do processo civil: a execução com possibilidade de prisão civil e de bloqueio de valores em contas bancárias, alcançando inclusive saldos movimentados por Pix. Ao mesmo tempo, a lei oferece caminhos de acordo — homologação judicial e mediação — que resolvem arranjos familiares sem desgaste desnecessário.</p>

<h2>Como funciona a execução de pensão alimentícia</h2>
<p><strong>Resposta direta:</strong> O credor de alimentos pode cobrar a dívida no mesmo processo em que a sentença foi proferida (cumprimento de sentença) ou em execução autônoma. Existem duas vias previstas no Código de Processo Civil: a que permite prisão civil e a que permite desconto direto na folha ou expropriação de bens.</p>
<p>O art. 528 do Código de Processo Civil (Lei 13.105/2015) disciplina a cumprimento de sentença que condena ao pagamento de prestação alimentícia. O juiz, ao despachar o pedido, mandará citar o executado para pagar em 3 dias, provar que pagou ou justificar a impossibilidade.</p>
<p>Não havendo pagamento nem justificativa, o juiz decretará a prisão civil pelo prazo de 1 a 3 meses, que o art. 5º, LXVII, da Constituição Federal autoriza expressamente para o devedor de alimentos, e ordenará a penhora de bens. O art. 528, § 3º, admite que a execução se processe pelo rito da expropriação se o credor não requerer a prisão ou se o devedor comprovar pagamento ou justificar a impossibilidade.</p>

<h3>As duas vias: art. 528 e art. 529</h3>
<p>O credor escolhe entre dois ritos, e não são excludentes:</p>
<ul>
  <li><strong>Art. 528 (prisão civil):</strong> focado nas três prestações anteriores ao ajuizamento e nas que vencerem no curso do processo. A prisão é civil, não penal: o executado não responde por crime, e o pagamento integral ou a justificativa podem afastar o decreto prisional.</li>
  <li><strong>Art. 529 (desconto em folha e expropriação):</strong> quando o devedor é funcionário público, militar, diretor ou gerente de empresa ou empregado sujeito à CLT, o juiz mandará descontar do salário a importância mensal. Na falta ou insuficiência de desconto em folha, a execução segue pelo rito comum da expropriação de bens (penhora, avaliação, leilão).</li>
</ul>
<p>O desconto em folha é o mecanismo preferível quando há vínculo empregatício formal, porque evita a cumulação de inadimplência e não prejudica o devedor na empresa. Não dependem da via do art. 529 as verbas de natureza alimentar sobre as quais a lei não permite desconto.</p>

<h3>O que entra na conta: prestações vencidas e vincendas</h3>
<p>A execução sob o rito do art. 528 abrange as prestações que venceram nos 3 meses anteriores ao ajuizamento e as que vencerem no curso do processo. Prestações mais antigas podem ser cobradas pelo rito do art. 529, com penhora de bens ou desconto em folha. Essa distinção é o que permite combinar as duas vias em proveito do alimentando.</p>

<h2>Bloqueio de valores pelo BacenJud: como o Pix entra na execução de alimentos</h2>
<p><strong>Resposta direta:</strong> O BacenJud é o sistema do Banco Central pelo qual o juiz envia ordens de bloqueio aos bancos participantes. Por ele, o magistrado consegue penhorar saldos em contas correntes, contas de pagamento e valores disponíveis para transferências Pix — desde que respeitado o limite legal sobre valores impenhoráveis.</p>
<p>O BacenJud/Sisbajud (Sistema de Busca de Ativos do Poder Judiciário) é operado pelo Banco Central do Brasil e permite ao juiz identificar e bloquear valores mantidos em contas nas instituições autorizadas a funcionar pelo BC. Contas de pagamento — aquelas vinculadas a bancos digitais e instituições de pagamento — e os valores disponíveis para transferência Pix estão alcançados pelo sistema, pois integram o passivo das instituições participantes. O bloqueio é on-line e atinge o saldo no momento da ordem.</p>
<p>Dois limites importantes que o próprio sistema e o CPC impõem:</p>
<ul>
  <li><strong>Saldo mínimo / valores impenhoráveis:</strong> o art. 528, § 8º, veda a penhora que comprometa a subsistência do devedor e de sua família, e o BacenJud permite ao juiz fixar valor mínimo a ser preservado na conta.</li>
  <li><strong>Alimentos são privilégio:</strong> em concorrência com outros créditos, os créditos alimentares têm preferência (art. 1.695 do Código Civil dispõe sobre alimentos; a preferência na ordem de pagamentos decorre do próprio regime protetivo dos alimentos, e o juiz coordena os bloqueios no processo).</li>
</ul>
<p>Na prática, a vantagem do BacenJud para o credor de alimentos é evitar a frustração de ordens de penhora que chegam depois de o devedor transferir o dinheiro. Como o bloqueio atinge o saldo disponível, inclusive o que está à disposição para operar via Pix, o devedor que mantém recursos em bancos digitais também é alcançado. Para o devedor, o ponto de atenção é outro: o bloqueio pode atingir saldos de terceiros movimentados na mesma conta, o que reforça a necessidade de apresentar contestação sobre a origem dos valores.</p>

<h2>Arranjos familiares: o que pode ser formalizado por acordo</h2>
<p><strong>Resposta direta:</strong> Guarda compartilhada, regime de convívio, alimentos e uso do imóvel familiar podem ser definidos por acordo entre os pais e homologados pelo juiz, com força de título executivo. O acordo evita a litigiosidade e permite ajustar a solução à realidade concreta da família.</p>
<p>O poder familiar é exercido por ambos os pais, em colaboração, nos termos do art. 1.630 e seguintes do Código Civil, e o art. 1.703 do mesmo código assegura que, na separação, os filhos ficam sob a responsabilidade de ambos. A guarda compartilhada é a regra preferencial quando há consenso (arts. 1.583 e 1.584 do Código Civil, com a redação da Lei 13.058/2014), e alimentos podem ser fixados por acordo, nos termos dos arts. 1.694 e seguintes do Código Civil.</p>

<h3>Guarda compartilhada e convívio</h3>
<p>Na guarda compartilhada, ambos os pais participam das decisões sobre a vida do filho e a guarda física pode se dar com tempo de convívio equilibrado ou não, conforme a rotina da família. O regime de convívio deve ser específico — datas, feriados, férias, aniversários —, porque termos vagos geram novos conflitos.</p>

<h3>Alimentos por acordo</h3>
<p>O acordo de alimentos homologado judicialmente é título executivo extrajudicial? Não: a homologação judicial converte o acordo em decisão judicial, que serve de título para a execução pelo art. 528 ou pelo art. 529. Por isso, o acordo deve fixar valor, forma e data de pagamento, e reajuste — geralmente por índice legal —, além de prever o destino em caso de inadimplemento.</p>

<h3>Outros arranjos possíveis</h3>
<ul>
  <li><strong>Uso do imóvel familiar:</strong> a destinação da residência onde moram os filhos pode ser ajustada por acordo, inclusive com prazo, sem depender de divórcio litigioso.</li>
  <li><strong>Partilha em vida e doações remuneratórias:</strong> podem ser instrumentos de organização patrimonial, mas exigem cautela para não prejudicar terceiros nem os próprios filhos.</li>
  <li><strong>Instrumento patrimonial:</strong> pactos antenupciais, união estável e cláusulas de inalienabilidade podem compor a proteção do patrimônio da família, sempre com assessoria jurídica.</li>
</ul>

<h2>Soluções extrajudiciais: mediação, acordo direto e homologação</h2>
<p><strong>Resposta direta:</strong> Mediação, acordo direto entre os pais e audiência de conciliação são os três caminhos de solução consensual. O acordo pode ser homologado judicialmente — e, uma vez homologado, tem força de decisão, podendo ser executado diretamente.</p>
<p>O Código de Processo Civil dedica os arts. 165 a 175 à conciliação e à mediação, e o art. 3º, § 2º e § 3º, determina que o Estado promova a autocomposição. A mediação é conduzida por mediador independente, que facilita o diálogo; a conciliação admite proposta concreta do conciliador. Nas ações de família, a tentativa de conciliação é etapa obrigatória do procedimento (art. 695, CPC), e o acordo ali celebrado é homologado por sentença.</p>
<ul>
  <li><strong>Mediação:</strong> ideal quando as partes manterão convivência continuada (coparentalidade), pois trabalha a comunicação e não apenas o objeto da disputa.</li>
  <li><strong>Acordo direto:</strong> os pais podem formalizar por escritura pública, quando não houver conflito — mas se houver interesse de menor em jogo, a homologação judicial é o caminho seguro para dar força executiva.</li>
  <li><strong>Audiência de conciliação:</strong> no processo, o acordo homologado por sentença tem eficácia de título executivo judicial.</li>
</ul>

<h3>Vantagens e limites da via consensual</h3>
<p>A via consensual preserva a relação entre os pais, reduz custo e tempo e permite soluções que o juiz não poderia impor. Tem limite: não se transige sobre o melhor interesse do menor, e o Ministério Público fiscaliza os atos que envolvem interesses de incapazes (art. 178, CPC). Por isso, um acordo aparentemente vantajoso pode ser questioned pela fiscalização ministerial se comprometer o sustento do filho.</p>

<h2>Quando a execução é inevitável — e como o advogado atua</h2>
<p><strong>Resposta direta:</strong> Recomenda-se a via consensual quando há diálogo mínimo; a execução entra quando o inadimplemento é persistente ou o diálogo fracassa. O advogado avalia o caso, escolhe o rito (art. 528 ou 529), requer bloqueio via BacenJud quando cabível e acompanha a execução até a satisfação do crédito.</p>
<p>Para o credor, a estratégia começa pela organização da prova do inadimplemento (comprovantes, extratos, comunicações) e pela escolha do rito. Para o devedor que atua de boa-fé mas perdeu renda, o caminho é a justificativa no art. 528, § 3º, ou a revisão dos alimentos (art. 1.699 do Código Civil), antes que a dívida se acumule e a prisão civil se torne risco real.</p>

<h2>Fale com o escritório sobre seu caso de família e patrimônio</h2>
<p><strong>Resposta direta:</strong> O escritório JOSÉ ROBERTO DE SOUZA Advogados Associados atua na cobrança e na defesa em execuções de alimentos, na formalização de arranjos familiares (guarda, convívio e alimentos por acordo) e na mediação de conflitos de família. Entre em contato para uma análise inicial.</p>
<p>Este conteúdo tem caráter informativo e não substitui a análise de um caso concreto. Cada execução, acordo ou arranjo familiar exige verificação própria, com atenção à situação patrimonial e ao melhor interesse do menor.</p>
<p><strong>Quer regularizar pensão, formalizar um arranjo familiar ou resolver um conflito sem litígio?</strong> Fale com a equipe de Direito de Família do escritório <strong>JOSÉ ROBERTO DE SOUZA Advogados Associados</strong> e agende uma consulta.</p>
`
    const record = new Record(artigosCol)
    record.set('titulo', titulo)
    record.set('slug', slug)
    record.set('resumo', resumo)
    record.set('conteudo', conteudo)
    record.set('imagem_url', imageUrl)
    record.set('seo_titulo', seoTitulo)
    record.set('seo_descricao', seoDescricao)
    record.set('data_publicacao', new Date().toISOString())

    if (autorId) {
      record.set('autor', autorId)
    }

    app.save(record)
  },
  (app) => {
    try {
      const record = app.findFirstRecordByData(
        'Artigos',
        'slug',
        'familia-e-patrimonio-execucao-de-pensao-arranjos-familiares-e-solucoes-extrajudiciais',
      )
      if (record) {
        app.delete(record)
      }
    } catch (_) {}
  },
)
