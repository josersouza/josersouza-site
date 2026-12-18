migrate(
  (app) => {
    const slug = 'transacao-tributaria-negociacao-prazos-descontos-regularizacao-passivos'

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
      'Transação tributária e negociação: prazos, descontos e estratégias para regularização de passivos'
    const resumo =
      'Como funciona a transação tributária federal e estadual, quais são os prazos, os limites legais de desconto e as estratégias para escolher entre transação, parcelamento e discussão judicial.'

    const seoTitulo = 'Transação Tributária: Prazos, Descontos e Regularização de Passivos'
    const seoDescricao =
      'Transação tributária na prática: prazos, limites de desconto da Lei 13.988/2020, estratégias para regularizar passivos fiscais e os erros que levam à rescisão do acordo.'

    const imageUrl =
      'https://img.usecurling.com/p/1200/600?q=tax%20negotiation%20documents&color=blue'

    const conteudo = `
<p><strong>Resposta direta:</strong> A transação tributária é um acordo em que o Fisco e o contribuinte fazem concessões mútuas para encerrar um litígio ou uma cobrança de crédito tributário. Ela está prevista no art. 171 do Código Tributário Nacional e, na esfera federal, é regulada pela Lei 13.988/2020, alterada pela Lei 14.375/2022.</p>

<h2>O que é transação tributária e o que muda para o devedor</h2>
<p><strong>Resposta direta:</strong> Pela transação, o devedor reconhece parte da dívida e aceita condições de pagamento, e o Fisco aceita reduzir encargos e alongar prazos. A dívida só se extingue quando todas as condições do termo são cumpridas, e não pela simples assinatura do acordo.</p>
<p>O art. 171 do CTN autoriza a lei a permitir que a autoridade administrativa celebre transação que, mediante concessões mútuas, importe em terminação do litígio e consequente extinção do crédito tributário. Sem lei autorizadora do ente federativo, não há transação válida.</p>
<p>Na prática, o devedor precisa conhecer três consequências centrais da Lei 13.988/2020:</p>
<ul>
  <li><strong>Confissão irrevogável:</strong> a proposta deferida constitui confissão dos créditos abrangidos (art. 3º, § 1º).</li>
  <li><strong>Extinção condicionada:</strong> os créditos só se extinguem quando integralmente cumpridas as condições do termo (art. 3º, § 3º).</li>
  <li><strong>Exigibilidade mantida:</strong> a proposta não suspende a exigibilidade dos créditos nem o andamento das execuções fiscais (art. 12). A suspensão do processo depende de convenção entre as partes, nos termos do art. 12, § 1º.</li>
</ul>

<h2>Modalidades: transação na esfera federal, estadual e municipal</h2>
<p><strong>Resposta direta:</strong> Na União, a transação pode ser individual ou por adesão, inclusive em contencioso administrativo fiscal. Estados e municípios não são alcançados pela lei federal: cada ente precisa de lei própria, com regras de desconto, prazo e garantia que podem ser diferentes das federais.</p>

<h3>Transação federal: PGFN e Receita Federal</h3>
<p>O art. 2º da Lei 13.988/2020 prevê três modalidades: proposta individual ou por adesão para créditos inscritos em dívida ativa da União ou em contencioso administrativo fiscal; adesão no contencioso judicial ou administrativo tributário; e adesão no contencioso tributário de pequeno valor. A Procuradoria-Geral da Fazenda Nacional (PGFN) propõe a transação de dívida ativa (art. 10), e a Receita Federal pode propor a transação em contencioso administrativo fiscal (art. 10-A).</p>
<p>Na adesão, o devedor aceita todas as condições do edital (art. 2º, parágrafo único). Por isso, a leitura do edital vigente é tão importante quanto a lei.</p>

<h3>Transação estadual e municipal</h3>
<p>O art. 171 do CTN vale para todos os entes federativos, mas a transação depende de lei específica de cada um deles. Não há uma regra nacional única para esses entes: o desconto máximo, o número de parcelas e as garantias exigidas variam conforme a legislação e o regulamento de cada um. Antes de aderir, confirme a lei e o edital do ente credor, junto à procuradoria ou à secretaria de Fazenda competente.</p>

<h2>Prazos: janelas de adesão, parcelas e prazos de defesa</h2>
<p><strong>Resposta direta:</strong> Os prazos variam conforme o edital ou a proposta. A lei federal fixa o teto de quitação em 120 meses e, para pessoa natural, microempresa e empresa de pequeno porte, em 145 meses. As janelas de adesão e as datas de vencimento constam no edital vigente, que deve ser consultado antes de qualquer pedido.</p>

<h3>Janelas de adesão</h3>
<p>A PGFN e os demais entes costumam publicar editais com períodos determinados para adesão. Fora da janela, o devedor deve apresentar proposta individual, quando a modalidade estiver prevista. Verifique sempre a data de publicação e o prazo final do edital antes de montar a documentação.</p>

<h3>Entrada, parcelas e vencimentos</h3>
<p>O acordo costuma prever entrada seguida de parcelas mensais. O limite de quitação de 120 meses (art. 11, § 2º, III) e de 145 meses para pessoa natural, microempresa e empresa de pequeno porte (art. 11, § 3º), ambos na redação da Lei 14.375/2022, é o teto legal, e o edital pode fixar prazo menor. O atraso de uma parcela já é hipótese de rescisão (art. 4º, I).</p>

<h3>Prazos de defesa e de nova adesão</h3>
<p>Quando há notificação de rescisão, o devedor pode impugnar o ato no prazo de 30 dias, nos termos da Lei 9.784/1999 (art. 4º, § 1º). Além disso, o contribuinte com transação rescindida fica impedido, por 2 anos contados da rescisão, de formalizar nova transação (art. 4º, § 4º).</p>

<h2>Descontos e limites legais: o que a lei permite</h2>
<p><strong>Resposta direta:</strong> A lei permite descontos sobre multas, juros e encargos legais de créditos irrecuperáveis ou de difícil recuperação, além de prazos especiais, garantias e uso de prejuízo fiscal. O valor principal do crédito não pode ser reduzido, e a redução total está limitada a 65%, ou a 70% para pessoa natural, ME e EPP.</p>

<h3>O que pode e o que não pode ser reduzido</h3>
<ul>
  <li><strong>Permitido:</strong> descontos nas multas, nos juros e nos encargos legais de créditos classificados como irrecuperáveis ou de difícil recuperação (art. 11, I).</li>
  <li><strong>Vedado:</strong> reduzir o montante principal, ou seja, o valor originário do crédito (art. 11, § 2º, I).</li>
  <li><strong>Vedado:</strong> reduzir multas de natureza penal (art. 5º, I).</li>
  <li><strong>Vedado:</strong> conceder descontos a créditos do Simples Nacional, enquanto não editada lei complementar autorizativa, e a créditos do FGTS, enquanto não autorizado pelo seu Conselho Curador (art. 5º, II).</li>
  <li><strong>Encargos do Decreto-Lei 1.025/1969:</strong> quando há redução do crédito, esses encargos devem ser reduzidos em percentual não inferior ao aplicado às multas e aos juros de mora (art. 5º, § 2º).</li>
</ul>

<h3>Limites de redução e de prazo</h3>
<p>A redução total do valor dos créditos não pode superar 65% (art. 11, § 2º, II). Para pessoa natural, microempresa e empresa de pequeno porte, o limite chega a 70% (art. 11, § 3º). Também é vedado acumular as reduções do edital com outras reduções previstas na legislação sobre os mesmos créditos (art. 5º, § 1º).</p>

<h3>Outros benefícios previstos na lei</h3>
<p>A transação pode incluir prazos e formas de pagamento especiais, com diferimento e moratória (art. 11, II). Também pode envolver oferecimento, substituição ou alienação de garantias (art. 11, III), uso de prejuízo fiscal e de base de cálculo negativa da CSLL até o limite de 70% do saldo remanescente após os descontos (art. 11, IV) e uso de precatórios ou de direito creditório com sentença transitada em julgado (art. 11, V).</p>
<p>Pelo § 12 do art. 11, os descontos concedidos na transação de cobrança não integram a base de cálculo do IRPJ, da CSLL, do PIS/Pasep e da Cofins.</p>

<h2>Estratégias para regularizar passivos fiscais</h2>
<p><strong>Resposta direta:</strong> A escolha entre transação, parcelamento e discussão judicial depende do valor da dívida, da força da defesa, das garantias disponíveis e do caixa da empresa. Um diagnóstico completo do passivo deve preceder qualquer adesão, para evitar acordos que o fluxo de caixa não sustenta.</p>

<h3>Diagnóstico do passivo</h3>
<p>O diagnóstico reúne a lista de débitos inscritos e não inscritos, a fase de cada processo administrativo ou judicial, os prazos em curso, as garantias já dadas, os parcelamentos vigentes e eventual saldo de prejuízo fiscal. Sem esse mapeamento, não é possível comparar as alternativas.</p>

<h3>Quando a transação vale mais a pena</h3>
<p>A transação tende a compensar quando multas e encargos pesam mais que o principal, quando há risco real de penhora ou de bloqueio de atividades e quando a empresa consegue sustentar as parcelas. Lembre que a adesão exige a desistência de impugnações e recursos e a renúncia a alegações de direito sobre os mesmos créditos (art. 3º, IV e V). Por isso, uma tese forte pode valer mais que o desconto.</p>

<h3>Quando o parcelamento é o caminho</h3>
<p>O parcelamento comum faz sentido quando a empresa tem caixa para pagar sem depender de desconto e não há discussão relevante sobre o crédito. Nessa hipótese, o foco é organizar o fluxo de pagamento e evitar a inadimplência das parcelas.</p>

<h3>Quando a discussão judicial é o caminho</h3>
<p>A discussão judicial se justifica quando há fundamento jurídico consistente para questionar a cobrança. Nenhum resultado pode ser garantido, e o custo do processo, a exigibilidade do crédito e a eventual necessidade de garantia precisam entrar na conta. Como a transação exige desistência das ações sobre os mesmos créditos, a escolha entre as vias deve ser feita com cuidado.</p>

<h3>Documentação e representação</h3>
<p>Reúna contrato social e alterações, procuração com poderes específicos, certidões de regularidade, demonstrações contábeis, comprovantes de pagamento e o histórico dos parcelamentos. A representação deve ser feita por advogado habilitado, que acompanha o edital, a proposta, a assinatura do termo e o cumprimento das condições.</p>

<h2>Erros comuns que levam à exclusão ou à rescisão do acordo</h2>
<p><strong>Resposta direta:</strong> Os erros mais frequentes são atrasar parcelas, descumprir condições do edital, alienar bens sem comunicação ao Fisco e manter ações sobre os mesmos créditos. Qualquer um deles pode levar à rescisão, com a cobrança integral do saldo, deduzidos os valores já pagos.</p>
<ul>
  <li><strong>Atraso de parcelas:</strong> o descumprimento das condições é hipótese de rescisão (art. 4º, I).</li>
  <li><strong>Alienação de bens sem comunicação:</strong> alienar ou onerar bens sem a devida comunicação ao órgão competente, quando exigido, descumpre um compromisso da proposta (art. 3º, III).</li>
  <li><strong>Esvaziamento patrimonial:</strong> praticar atos para esvaziar o patrimônio e fraudar o cumprimento da transação é causa de rescisão (art. 4º, II).</li>
  <li><strong>Ações mantidas:</strong> não desistir das impugnações, recursos ou processos sobre os créditos incluídos (art. 3º, IV e V).</li>
  <li><strong>Erro sobre o edital:</strong> descumprir a lei ou o edital, que na adesão são aceitos integralmente, pode ser causa de rescisão (art. 4º, VII).</li>
  <li><strong>Achar que a adesão suspende a cobrança:</strong> a proposta não suspende a exigibilidade nem as execuções (art. 12).</li>
</ul>
<p>Após a rescisão, o contribuinte fica impedido de firmar nova transação por 2 anos (art. 4º, § 4º). Por isso, o acompanhamento contínuo do cumprimento do termo é tão importante quanto a negociação inicial.</p>

<h2>Fale com o escritório sobre a regularização do seu passivo</h2>
<p><strong>Resposta direta:</strong> O escritório JOSÉ ROBERTO DE SOUZA Advogados Associados analisa o passivo fiscal da sua empresa ou da sua pessoa, compara transação, parcelamento e discussão judicial e acompanha a negociação até o cumprimento do termo. Entre em contato para uma análise inicial.</p>
<p>Este conteúdo tem caráter informativo e não substitui a análise de um caso concreto. Cada edital, lei estadual ou municipal e situação de contencioso exige verificação própria.</p>
<p><strong>Quer avaliar a melhor saída para o seu passivo fiscal?</strong> Fale com a equipe de Direito Tributário do escritório <strong>JOSÉ ROBERTO DE SOUZA Advogados Associados</strong> e agende uma consulta.</p>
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
        'transacao-tributaria-negociacao-prazos-descontos-regularizacao-passivos',
      )
      if (record) {
        app.delete(record)
      }
    } catch (_) {}
  },
)
