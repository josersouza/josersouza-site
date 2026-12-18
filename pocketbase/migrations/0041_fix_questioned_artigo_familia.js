migrate(
  (app) => {
    // Correção pontual do artigo "Família e patrimônio" (mig. 0040):
    // a palavra em inglês "questioned" foi digitada por engano em texto
    // em português, no parágrafo "Vantagens e limites da via consensual".
    // Idempotente: se o trecho já estiver corrigido, nada é alterado.
    const slug =
      'familia-e-patrimonio-execucao-de-pensao-arranjos-familiares-e-solucoes-extrajudiciais'

    const errado = 'pode ser questioned pela fiscalização ministerial'
    const correto = 'pode ser questionado pela fiscalização ministerial'

    let records = []
    try {
      records = app.findRecordsByFilter('Artigos', "slug = '" + slug + "'", '', 10, 0)
    } catch (_) {
      records = []
    }

    records.forEach((record) => {
      const conteudo = record.getString('conteudo')
      if (conteudo.includes(errado)) {
        record.set('conteudo', conteudo.replace(errado, correto))
        app.save(record)
      }
    })
  },
  (app) => {
    // Reverte a correção (reinsere o trecho original com o erro de digitação)
    const slug =
      'familia-e-patrimonio-execucao-de-pensao-arranjos-familiares-e-solucoes-extrajudiciais'
    const errado = 'pode ser questioned pela fiscalização ministerial'
    const correto = 'pode ser questionado pela fiscalização ministerial'

    let records = []
    try {
      records = app.findRecordsByFilter('Artigos', "slug = '" + slug + "'", '', 10, 0)
    } catch (_) {
      records = []
    }

    records.forEach((record) => {
      const conteudo = record.getString('conteudo')
      if (conteudo.includes(correto)) {
        record.set('conteudo', conteudo.replace(correto, errado))
        app.save(record)
      }
    })
  },
)
