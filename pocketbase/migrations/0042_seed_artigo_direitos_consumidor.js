migrate(
  (app) => {
    const slug = 'direitos-do-consumidor-atrasos-aereos-fraudes-bancarias-e-compras-online'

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
      'Direitos do consumidor: atrasos e cancelamentos no transporte aéreo, fraudes bancárias e compras online'
    const resumo =
      'O que a empresa aérea deve fazer em caso de atraso ou cancelamento, quem responde por fraude bancária e golpe digital, e como exigir reembolso, troca ou devolução em dobro nas compras online — com base no Código de Defesa do Consumidor e nas regras oficiais da ANAC.'

    const seoTitulo =
      'Atraso de Voo, Fraude Bancária e Compras Online: O Que o Consumidor Pode Exigir'
    const seoDescricao =
      'Guia prático dos direitos do consumidor em atrasos e cancelamentos de voo (assistência da ANAC), fraudes bancárias e golpes em compras online: reembolso, devolução em dobro e responsabilidade das empresas segundo o CDC.'

    const imageUrl =
      'https://img.usecurling.com/p/1200/600?q=consumer%20rights%20airport%20delay&color=orange'

    const conteudo = `
<p><strong>Resposta direta:</strong> O passageiro atingido por atraso ou cancelamento de voo tem direito a assistência material da empresa aérea, à reacomodação, ao reembolso integral ou ao transporte por outro meio. A vítima de fraude bancária ou de golpe em compra online tem direito à restituição dos valores e à reparação dos prejuízos, com inversão do ônus da prova quando cabível. Em todos esses casos, o Código de Defesa do Consumidor é a base da proteção.</p>

<h2>Atrasos e cancelamentos de voo: o que a empresa aérea deve fazer</h2>
<p><strong>Resposta direta:</strong> A empresa aérea deve comunicar o problema de forma clara e manter o passageiro informado, prestar assistência material gratuita conforme o tempo de espera e, diante de atraso superior a 4 horas, de cancelamento ou de interrupção, oferecer à escolha do passageiro reacomodação, reembolso integral ou execução do serviço por outra modalidade de transporte.</p>
<p>As regras de assistência material estão confirmadas na página oficial da ANAC sobre atrasos, cancelamentos, negativa de embarque e assistências. Segundo a orientação oficial, a assistência é devida independentemente do motivo da ocorrência — inclusive quando a empresa alega fato de terceiro ou problema climático — e obedece ao tempo de espera:</p>
<ul>
  <li><strong>A partir de 2 horas:</strong> alimentação adequada, por meio de crédito para alimentação, refeição ou outra solução equivalente.</li>
  <li><strong>A partir de 4 horas:</strong> serviço de hospedagem, em caso de pernoite, e transporte de ida e volta ao local da hospedagem.</li>
</ul>
<p>Quando o atraso ultrapassa 4 horas, o voo é cancelado ou o serviço é interrompido, a ANAC determina que a empresa ofereça ao passageiro, à sua escolha: reacomodação em outro voo (gratuita, na primeira oportunidade, em voo próprio ou de outra empresa); reembolso integral; ou execução do serviço por outra modalidade de transporte, como ônibus. A escolha é do consumidor, não da empresa.</p>

<h3>Negativa de embarque (overbooking)</h3>
<p>Quando o passageiro comparece no prazo e ainda assim não embarca, a empresa deve buscar voluntários com oferta de vantagens negociadas livremente. Se não houver voluntários em número suficiente, deve pagar imediatamente compensação financeira de 250 DES (Direitos Especiais de Saque) por passageiro em voos domésticos, ou de 500 DES em voos internacionais, além de oferecer reacomodação, reembolso integral ou outro meio de transporte.</p>

<h3>Danos extras: o que o CDC acrescenta à assistência da ANAC</h3>
<p>A assistência material cobre o essencial durante a espera, mas não repara o prejuízo que o problema causou: reunião perdida, hospedagem desperdiçada no destino, diárias adicionais, passeios comprados antecipadamente. Essas perdas são reparáveis pelo Código de Defesa do Consumidor. O art. 14 do CDC (Lei 8.078/1990) estabelece que o fornecedor de serviços responde, independentemente de culpa, pelos danos causados por defeitos relativos à prestação do serviço — e o transporte aéreo é serviço, nos termos do art. 3º, § 2º, do mesmo código.</p>
<p>Na prática, isso significa que o consumidor pode pleitear, além da assistência obrigatória, a reparação dos danos materiais comprovados (despesas extras, valores pagos e não usufruídos) e dos danos morais quando o transtorno ultrapassar o mero aborrecimento. A responsabilidade do fornecedor é objetiva: para ter direito à reparação, o consumidor não precisa provar que a empresa agiu com negligência — basta demonstrar o defeito no serviço e o prejuízo sofrido.</p>

<h2>Fraudes bancárias e golpes financeiros: quem responde pelo prejuízo</h2>
<p><strong>Resposta direta:</strong> As instituições financeiras prestam serviços de consumo e respondem pelo dever de segurança do sistema que operam. Quando a fraude decorre de falha desse sistema — ataque de engenharia social, golpe do falso funcionário, transferência induzida por fraude que o banco poderia ter barrado —, a vítima pode exigir a restituição dos valores e a reparação dos danos, e o juiz pode inverter o ônus da prova.</p>
<p>O art. 3º, § 2º, do CDC inclui expressamente entre os serviços sujeitos ao código as atividades de natureza bancária, financeira, de crédito e securitária. Isso faz do correntista, do investidor e do tomador de crédito consumidores plenos, com todos os direitos do código — inclusive o da inversão do ônus da prova, previsto no art. 6º, VIII, quando a alegação for verossímil ou o consumidor for hipossuficiente.</p>
<p>Na fraude bancária, a discussão central costuma ser a demonstração da falha do serviço. É o banco, e não o cliente, quem detém os registros das transações, os logs de acesso, os dados do dispositivo utilizado e o histórico de atendimentos — informação que está sob controle exclusivo do fornecedor. Daí a importância da inversão do ônus da prova: comprovado o golpe e a saída dos valores, é a instituição que deve demonstrar que atuou com o padrão de segurança devido e que a perda decorreu de culpa exclusiva do consumidor, única hipótese de exclusão da responsabilidade prevista no art. 14, § 3º, do CDC.</p>

<h3>Passo a passo imediato para a vítima de fraude</h3>
<ul>
  <li><strong>Reúna as provas:</strong> extratos, comprovantes de transferência, conversas (inclusive as que mostram o golpe), número do atendimento ao banco e registro de boletim de ocorrência.</li>
  <li><strong>Notifique o banco imediatamente:</strong> a comunicação formal rápida é essencial — tanto para tentar o bloqueio dos valores quanto para marcar o momento em que o fornecedor ficou ciente da fraude.</li>
  <li><strong>Registre reclamação oficial:</strong> ouvidoria do banco, Procon e plataforma de reclamação do Banco Central; o protocolo documenta a recusa ou a omissão do fornecedor.</li>
  <li><strong>Avalie a via judicial:</strong> se a restituição for negada ou o valor for relevante, a ação de restituição e reparação é o caminho — com pedido de inversão do ônus da prova e de tutela de urgência quando cabível.</li>
</ul>

<h2>Compras online: vício do produto, reembolso e direito de arrependimento</h2>
<p><strong>Resposta direta:</strong> Produto com defeito, diferente do anunciado, avariado ou que não chega é vício sanável: o consumidor pode exigir a substituição, a restituição imediata do valor pago corrigido ou o abatimento proporcional do preço. Nas compras feitas fora do estabelecimento comercial — o que inclui a contratação por internet e telefone —, existe ainda o direito de arrependimento em 7 dias, com devolução integral dos valores pagos.</p>
<p>As duas bases legais estão no próprio CDC. O art. 18 estabelece que os fornecedores respondem solidariamente pelos vícios de qualidade ou quantidade do produto e que, não sanado o vício no prazo máximo de 30 dias, o consumidor pode exigir, alternativamente e à sua escolha: a substituição do produto, a restituição imediata da quantia paga monetariamente atualizada, ou o abatimento proporcional do preço. O art. 49 assegura o direito de desistir do contrato no prazo de 7 dias a contar do recebimento do produto, sempre que a contratação ocorrer fora do estabelecimento comercial, especialmente por telefone ou a domicílio — e, se o consumidor desistir, os valores pagos serão devolvidos monetariamente atualizados, sem prejuízo do transporte de retorno.</p>

<h3>Produto que não chegou, chegou errado ou chegou quebrado</h3>
<p>Quando o fornecedor não entrega o produto, entrega outro diferente do anunciado ou entrega a mercadoria avariada, a discussão é de vício ou de inadimplemento — e a consequência é a mesma: restituição integral, substituição ou abatimento, além de perdas e danos quando houver prejuízo além do valor pago. O pagamento pode ser contestado junto à administradora do cartão; a própria lei assegura que o consumidor pode contestar a compra e ter o valor deduzido da fatura enquanto a controvérsia é apurada.</p>

<h3>Publicidade enganosa e oferta não cumprida</h3>
<p>A oferta com preço errado, foto que não corresponde ao produto ou condição promocional esvaziada sem justa causa também gera direitos. O consumidor pode exigir o cumprimento da oferta nos termos anunciados, aceitar produto ou serviço equivalente ou rescindir o contrato com restituição e eventual perdas e danos. Guarde prints da página e do anúncio: a oferta é parte do contrato na relação de consumo.</p>

<h2>Indébito em dobro: quando o consumidor paga algo que não devia</h2>
<p><strong>Resposta direta:</strong> O consumidor cobrado em quantia indevida tem direito à repetição do indébito, por valor igual ao dobro do que pagou em excesso, acrescido de correção monetária e juros legais, salvo hipótese de engano justificável.</p>
<p>A regra do art. 42, parágrafo único, do CDC (Lei 8.078/1990) é um dos instrumentos mais úteis nas relações de consumo: cobrança de produto não recebido, desconto duplicado no cartão, tarifa indevida, valor cobrado após o cancelamento. Em qualquer dessas situações, além de receber de volta o que pagou a mais, o consumidor pode pleitear o mesmo valor novamente a título de sanção pela cobrança indevida — salvo se o fornecedor comprovar engano justificável.</p>
<p>Por outro lado, a própria lei protege o consumidor de cobranças abusivas: ele não pode ser exposto a ridículo nem submetido a constrangimento ou ameaça na cobrança de débitos. O registro dessa conduta — ligações, mensagens, ameaças de exposição — é prova importante para pedido de danos morais.</p>

<h2>Como agir na prática: canais, prazos e quando ir ao Judiciário</h2>
<p><strong>Resposta direta:</strong> O caminho recomendado é escalonar: reclamação direta ao fornecedor, depois órgãos de defesa do consumidor (Procon, ANAC para voos, plataforma de reclamação do Banco Central para instituições financeiras) e, persistindo o prejuízo, a via judicial — muitas vezes pelo Juizado Especial Cível, que dispensa advogado nas causas de menor valor.</p>
<ul>
  <li><strong>Documente tudo:</strong> comprovantes, protocolos, conversas, prints dos anúncios, bilhete aéreo e registros de ocorrência. A inversão do ônus da prova facilita a defesa, mas não dispensa a prova do fato e do prejuízo.</li>
  <li><strong>Atenção aos prazos:</strong> os prazos para reclamar de vício variam conforme o produto ou serviço; nas reclamações perante o fornecedor, o prazo geral do art. 26 do CDC é de 30 dias para serviços e produtos não duráveis e de 90 dias para os duráveis, contados a partir da entrega efetiva ou do término da execução do serviço. Os prazos para reparação por fato do serviço são maiores, e a contagem só se inicia com o conhecimento do dano e de sua autoria.</li>
  <li><strong>Procure orientação especializada:</strong> casos de valor relevante, fraude complexa ou dano moral pedem análise individualizada — a estratégia correta na primeira petição costuma decidir o resultado.</li>
</ul>

<h2>Fale com o escritório sobre seu caso de consumo</h2>
<p><strong>Resposta direta:</strong> O escritório JOSÉ ROBERTO DE SOUZA Advogados Associados atua na reparação de danos em relações de consumo — atrasos e cancelamentos no transporte aéreo, fraudes bancárias e golpes de compras online —, desde a reclamação administrativa até a ação judicial. Entre em contato para uma análise inicial do seu caso.</p>
<p>Este conteúdo tem caráter informativo e não substitui a análise de um caso concreto. Cada situação exige verificação própria, com atenção aos prazos, às provas disponíveis e às particularidades do contrato.</p>
<p><strong>Sofreu atraso de voo, fraude bancária ou problema em compra online?</strong> Fale com a equipe do escritório <strong>JOSÉ ROBERTO DE SOUZA Advogados Associados</strong> e agende uma consulta.</p>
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
        'direitos-do-consumidor-atrasos-aereos-fraudes-bancarias-e-compras-online',
      )
      if (record) {
        app.delete(record)
      }
    } catch (_) {}
  },
)
