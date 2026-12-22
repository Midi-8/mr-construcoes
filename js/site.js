/**
 * MR CONSTRUÇÕES - Script unificado (js/site.js)
 * Sem dependências: i18n PT/EN/DE, navegação, comparador antes/depois,
 * carrossel interativo de projetos (auto + dedo + rato + trackpad), lightbox,
 * mapa interativo da Alemanha e formulários (Orçamento + Emprego).
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     CONFIGURAÇÃO - editar aqui
     ------------------------------------------------------------------ */
  // Cole os IDs dos formulários criados em https://formspree.io (ex.: https://formspree.io/f/abcdwxyz)
  var FORM_ENDPOINT_ORCAMENTO = 'https://formspree.io/f/SEU_ID_AQUI';
  var FORM_ENDPOINT_CANDIDATURA = 'https://formspree.io/f/SEU_ID_AQUI';
  var CONTACT_EMAIL = 'geral@marcoribeiroconstrucoes.pt';
  var WHATSAPP = '351915680947';

  /* ------------------------------------------------------------------
     TRADUÇÕES (EN e DE: REVER POR NATIVO)
     ------------------------------------------------------------------ */
  var T = {
    pt: {
      'meta.home.title': 'MR Construções',
      'meta.home.desc': 'Construção e reabilitação de moradias em Portugal e carpintaria de cofragem na Alemanha. MR Construções, Vila Nova de Famalicão, alvará IMPIC n.º 113987.',
      'meta.privacy.title': 'MR Construções',
      'meta.privacy.desc': 'Política de Privacidade e tratamento de dados pessoais da MR Construções - Marco Paulo Ribeiro Unipessoal, Lda.',
      'meta.terms.title': 'MR Construções',
      'meta.terms.desc': 'Termos e Condições de utilização, aviso legal e Resolução Alternativa de Litígios (RAL) da MR Construções - Marco Paulo Ribeiro Unipessoal, Lda.',
      'n.empresa': 'Empresa', 'n.servicos': 'Serviços', 'n.projetos': 'Projetos', 'n.alemanha': 'Alemanha', 'n.emprego': 'Recrutamento', 'n.orcamento': 'Orçamento',
      'burger': 'Abrir menu', 'burger.x': 'Fechar menu', 'menu.aria': 'Navegação principal',
      'h.title': 'Moradias em Portugal. Cofragem na Alemanha.',
      'h.tag': 'Construir com rigor. Criar com propósito.',
      'e.title': 'Construção e reabilitação de moradias', 'e.sub': 'Acompanhamos a obra do primeiro passo à entrega das chaves.',
      'e.body': 'Temos sede em Vila Nova de Famalicão. Em Portugal, construímos de raiz e reabilitamos moradias. Na Alemanha, integramos equipas de carpintaria de cofragem em obras de betão armado.',
      'e.id1': 'Desde', 'e.id2': 'Atuação', 'e.id2v': 'Portugal e Alemanha', 'e.id3': 'Alvará IMPIC',
      'e.de': 'Ver o trabalho na Alemanha',
      'ba.aria': 'Comparar antes e depois', 'ba.cap': 'Reabilitação de moradia em Vila Nova de Famalicão. Arraste para ver o antes e o depois.',
      's.title': 'Serviços',
      's1.n': 'Construção de raiz', 's1.d': 'Moradias unifamiliares completas, do primeiro passo à entrega das chaves.',
      's2.n': 'Reabilitação e remodelação', 's2.d': 'Recuperação e renovação de edifícios e habitações existentes.',
      's3.n': 'Estruturas e construção civil', 's3.d': 'Execução estrutural em betão armado e trabalhos gerais de construção civil.',
      's4.n': 'Fachadas e isolamento térmico', 's4.d': 'Sistemas ETICS, revestimentos e proteção da envolvente exterior.',
      's5.n': 'Acabamentos e revestimentos', 's5.d': 'Alvenarias, revestimentos cerâmicos, pinturas e trabalhos complementares.',
      's6.n': 'Espaços exteriores', 's6.d': 'Piscinas, pavimentos cerâmicos ou em pedra e arranjos exteriores.',
      'p.title': 'Obras em Portugal e na Alemanha', 'p.sub': 'Arraste para o lado para ver mais. Toque numa fotografia para a ampliar.',
      'p1.n': 'Reabilitação de fachadas', 'p2.n': 'Aplicação de sistema ETICS', 'p3.n': 'Reabilitação integral de moradia', 'p4.n': 'Reabilitação de instalação sanitária', 'p5.n': 'Piscina e pavimentação exterior', 'p6.n': 'Fachada e isolamento térmico', 'p7.n': 'Acabamentos e revestimentos', 'p8.n': 'Reabilitação exterior de moradia', 'p9.n': 'Estruturas e cofragem em betão', 'p9.m': 'Alemanha',
      'p.close': 'Fechar', 'p.lb.aria': 'Fotografia ampliada', 'p.prev': 'Projeto anterior', 'p.next': 'Próximo projeto',
      'c.title': 'Peça o seu orçamento', 'c.lead': 'Diga-nos onde fica a obra e o que pretende fazer.',
      'c.tel': 'Telefone', 'c.mail': 'Email', 'c.loc': 'Localização', 'c.soc': 'Redes', 'c.addr': 'Rua do Casino n.º 94 E, 4765-063 Bairro, Vila Nova de Famalicão', 'c.wa': 'WhatsApp',
      'c.place': 'Localização da obra', 'c.subj': 'Tipo de intervenção',
      'c.s1': 'Construção de raiz', 'c.s2': 'Reabilitação e remodelação', 'c.s3': 'Fachadas e isolamento térmico', 'c.s5': 'Outro',
      'c.msg': 'Descrição do projeto', 'c.send': 'Pedir orçamento', 'c.ok': 'Pedido enviado. Entraremos em contacto brevemente.',
      'd1.title': 'Equipas de cofragem para obras na Alemanha', 'd1.lead': 'Integramos as nossas equipas em obras de estruturas em betão armado, de diferentes dimensões e exigências técnicas.',
      'd1.1': 'Carpintaria de cofragem', 'd1.2': 'Execução de cofragem em obra', 'd1.3': 'Estruturas em betão armado', 'd1.4': 'Serviços a empresas e parceiros do setor',
      'd2.title': 'O que fazemos em obra', 'd2.lead': 'Executamos cofragem, coordenamos o trabalho em estaleiro e integramos equipas que já estão em obra.',
      'de.map.title': 'Onde trabalhamos na Alemanha', 'de.map.desc': 'Trabalhamos nestas seis cidades e podemos integrar obras em qualquer outro ponto do país.',
      'de.gal.title': 'As nossas equipas em obra', 'de.gal.sub': 'Fotografias e vídeos de estaleiros de cofragem e betão armado na Alemanha.',
      'de.gal.p1': 'Cofragem de muro', 'de.gal.p2': 'Obra de grande escala', 'de.gal.p3': 'Estruturas em betão armado', 'de.gal.p4': 'Equipa MR em obra', 'de.gal.p5': 'Estaleiro em betão armado',
      'city.dortmund': 'Dortmund', 'city.munich': 'Munique', 'city.berlin': 'Berlim', 'city.hamburg': 'Hamburgo', 'city.bremen': 'Brémen', 'city.dusseldorf': 'Düsseldorf',
      'reg.nrw': 'Renânia do Norte-Vestfália', 'reg.bavaria': 'Baviera',
      'd1.b2b': 'Precisa de uma equipa de cofragem?', 'de.b2b.desc': 'Trabalhamos com empresas de construção na Alemanha. Indique a cidade, as datas e o tipo de obra.',
      'd1.b2bl': 'Pedir uma equipa', 'de.b2b.email': 'Enviar email', 'b2b.subj': 'Parceria - Carpintaria de Cofragem na Alemanha',
      'wa.b2b.text': 'Olá! Represento uma empresa e gostaria de falar sobre serviços de carpintaria de cofragem na Alemanha.',
      'de.jobs.link': 'Recrutamento',
      'o.title': 'Trabalhe connosco em Portugal ou na Alemanha', 'j.lead': 'Procuramos profissionais para as equipas de construção em Portugal e de carpintaria de cofragem na Alemanha.',
      'j.sk.aria': 'Competências humanas valorizadas em obra', 'j.sk.kicker': 'O que valorizamos', 'j.sk.list': 'Competências valorizadas',
      'j.sk1.t': 'Rigor no detalhe', 'j.sk1.d': 'Medidas, alinhamentos e acabamentos verificados antes de avançar.',
      'j.sk2.t': 'Espírito de equipa', 'j.sk2.d': 'Coordenação e entreajuda diária em estaleiro.',
      'j.sk3.t': 'Compromisso e pontualidade', 'j.sk3.d': 'Presença assídua e responsabilidade pelo trabalho assumido.',
      'j.sk4.t': 'Segurança e método', 'j.sk4.d': 'Obra organizada e cuidado constante com toda a equipa.',
      'j.sk5.t': 'Autonomia e iniciativa', 'j.sk5.d': 'Capacidade prática para antecipar e resolver imprevistos.',
      'j.sk6.t': 'Vontade de evoluir', 'j.sk6.d': 'Abertura para aprender novas técnicas.',
      'j.side.desc': 'Analisamos todas as candidaturas, mesmo sem vaga aberta.',
      'a.title': 'Envie a sua candidatura',
      'a.name': 'Nome', 'a.phone': 'Telefone / WhatsApp', 'a.spec': 'Especialidade', 'a.res': 'Local de residência',
      'a.exp': 'Anos de experiência', 'a.exp.1': 'Menos de 1 ano', 'a.exp.2': '1-3 anos', 'a.exp.3': '3-5 anos', 'a.exp.4': '5-10 anos', 'a.exp.5': '10+ anos',
      'a.av': 'Disponibilidade para início', 'a.av.1': 'Imediata', 'a.av.2': 'Até 1 mês', 'a.av.3': 'Mais de 1 mês',
      'a.mk': 'Mercado de interesse', 'a.mk.1': 'Portugal', 'a.mk.2': 'Alemanha', 'a.mk.3': 'Indiferente', 'a.sel': 'Selecionar',
      'a.deexp': 'Já trabalhou na Alemanha?', 'a.yes': 'Sim', 'a.no': 'Não', 'a.notes': 'Notas / Experiência (opcional)',
      'a.c1': 'Usamos os seus dados apenas para responder a este pedido, nos termos da', 'a.c2': '.', 'a.send': 'Enviar candidatura', 'a.sending': 'A enviar…',
      'a.ok': 'Candidatura enviada. Entraremos em contacto brevemente.', 'a.err': 'Não foi possível enviar. Tente por WhatsApp ou geral@marcoribeiroconstrucoes.pt.',
      'a.val': 'Preencha todos os campos obrigatórios.', 'a.mail': 'O seu email vai abrir com o pedido preenchido. Falta só enviar.',
      'f.nav': 'Navegação', 'f.ct': 'Contactos', 'f.legal': 'Dados legais', 'f.seat': 'Sede: Rua do Casino n.º 94 E, 4765-063 Bairro, V. N. Famalicão', 'f.priv': 'Política de Privacidade', 'f.terms': 'Termos e Condições', 'f.compl': 'Livro de Reclamações Eletrónico', 'f.rights': 'Todos os direitos reservados.', 'f.credit': 'Desenvolvido por', 'f.top': 'Topo',
      'wa.text': 'Olá! Gostaria de falar com a MR Construções.', 'wa.float.aria': 'Contactar via WhatsApp',
      'priv.back': 'Voltar ao site', 'priv.title': 'Política de Privacidade',
      'priv.lead': 'Esta Política de Privacidade explica como a Marco Paulo Ribeiro Unipessoal, Lda. (MR Construções) recolhe e trata os dados pessoais submetidos através deste website, em conformidade com o Regulamento Geral sobre a Proteção de Dados (RGPD).',
      'priv.s1.title': 'Responsável pelo tratamento', 'priv.s1.body': 'Marco Paulo Ribeiro Unipessoal, Lda., NIF / NIPC 516590022, titular do Alvará IMPIC n.º 113987, com sede na Rua do Casino n.º 94 E, 4765-063 Bairro, Vila Nova de Famalicão, Portugal. Contacto para questões de privacidade: geral@marcoribeiroconstrucoes.pt.',
      'priv.s2.title': 'Finalidades do tratamento', 'priv.s2.body': 'Os dados pessoais recolhidos através dos formulários do website destinam-se exclusivamente a: (a) analisar e responder a pedidos de orçamento e contacto comercial; (b) avaliar e dar seguimento a candidaturas para integração nas nossas equipas em Portugal ou na Alemanha.',
      'priv.s3.title': 'Base legal', 'priv.s3.body': 'O tratamento dos dados assenta na execução de diligências pré-contratuais a pedido do titular (artigo 6.º, n.º 1, alínea b) do RGPD), no interesse legítimo de resposta a pedidos de contacto e no consentimento livremente prestado ao submeter voluntariamente os formulários (artigo 6.º, n.º 1, alínea a) do RGPD).',
      'priv.s4.title': 'Dados pessoais recolhidos', 'priv.s4.body': 'No formulário de pedido de orçamento são recolhidos: nome, email, telefone, localização da obra, tipo de intervenção e descrição do projeto. No formulário de recrutamento são recolhidos: nome, telefone ou WhatsApp, local de residência, especialidade, anos de experiência, disponibilidade, mercado de interesse e notas opcionais.',
      'priv.s5.title': 'Destinatários dos dados', 'priv.s5.body': 'Os dados são tratados internamente pelos responsáveis pela orçamentação e recursos humanos da MR Construções. Para o encaminhamento técnico das mensagens enviadas pelos formulários, o website utiliza o serviço de processamento Formspree na qualidade de subcontratante técnico, com salvaguardas adequadas ao abrigo do RGPD. Os dados não são vendidos nem cedidos a terceiros para fins publicitários.',
      'priv.s6.title': 'Prazo de conservação', 'priv.s6.body': 'Os dados relativos a pedidos de orçamento são conservados durante o período necessário ao tratamento da solicitação ou até 24 meses caso não resulte na celebração de contrato. Os dados de candidaturas espontâneas são conservados pelo prazo máximo de 12 meses após a receção, salvo retirada prévia do consentimento.',
      'priv.s7.title': 'Direitos dos titulares dos dados', 'priv.s7.body': 'O titular pode exercer a qualquer momento os direitos de acesso, retificação, apagamento, limitação do tratamento, portabilidade, oposição e retirada do consentimento (sem comprometer a licitude do tratamento efetuado até então), enviando pedido para geral@marcoribeiroconstrucoes.pt.',
      'priv.s8.title': 'Autoridade de controlo', 'priv.s8.body': 'Caso considere que o tratamento dos seus dados viola o RGPD, assiste-lhe o direito de apresentar reclamação junto da Comissão Nacional de Proteção de Dados (CNPD), através de www.cnpd.pt.',
      'priv.s9.title': 'Cookies e armazenamento local', 'priv.s9.body': 'Este website não utiliza cookies de analítica, estatística, publicidade ou rastreio de terceiros, e aloja localmente a sua tipografia sem ligações a servidores externos de fontes. Apenas é utilizado armazenamento técnico local do navegador (localStorage) para memorizar a preferência de idioma (PT, EN ou DE) escolhida pelo visitante.',
      'terms.title': 'Termos e Condições',
      'terms.lead': 'Estes Termos e Condições regulam o acesso e a utilização do website institucional da Marco Paulo Ribeiro Unipessoal, Lda. (MR Construções), bem como a informação legal obrigatória aplicável.',
      'terms.s1.title': 'Identificação da entidade', 'terms.s1.body': 'Marco Paulo Ribeiro Unipessoal, Lda., com a marca comercial MR Construções, NIF / NIPC 516590022, titular do Alvará de Empreiteiro de Obras Particulares IMPIC n.º 113987, com sede na Rua do Casino n.º 94 E, 4765-063 Bairro, Vila Nova de Famalicão, Portugal. Contactos: +351 915 680 947 e geral@marcoribeiroconstrucoes.pt.',
      'terms.s2.title': 'Conteúdos e pedidos de orçamento', 'terms.s2.body': 'A informação, fotografias e vídeos apresentados neste website têm carácter estritamente informativo e demonstrativo da atividade da MR Construções. O envio de pedidos de orçamento ou contactos não constitui proposta vinculativa nem celebração de contrato, ficando qualquer execução de obra sujeita a análise técnica, medição e acordo escrito entre as partes.',
      'terms.s3.title': 'Propriedade intelectual', 'terms.s3.body': 'Todos os textos, fotografias de obras, vídeos, elementos gráficos, marcas e logótipos presentes neste website são propriedade da MR Construções ou utilizados com a devida autorização, sendo proibida a sua reprodução, cópia ou utilização comercial sem consentimento prévio por escrito.',
      'terms.s4.title': 'Responsabilidade e ligações externas', 'terms.s4.body': 'A MR Construções procura manter a informação do website atualizada e acessível, mas não garante a ausência absoluta de interrupções técnicas. As ligações para serviços externos (como WhatsApp, Instagram, Facebook ou Livro de Reclamações Eletrónico) regem-se pelos termos e políticas de privacidade das respetivas entidades.',
      'terms.s5.title': 'Resolução Alternativa de Litígios (RAL)', 'terms.s5.body': 'Nos termos da Lei n.º 144/2015, em caso de litígio de consumo em Portugal, o consumidor pode recorrer ao TRIAVE - Centro de Arbitragem de Conflitos de Consumo do Ave, Tâmega e Sousa (www.triave.pt) ou ao CNIACC - Centro Nacional de Informação e Arbitragem de Conflitos de Consumo (www.cniacc.pt). Mais informações no Portal do Consumidor em www.consumidor.gov.pt.',
      'terms.s6.title': 'Livro de Reclamações Eletrónico', 'terms.s6.body': 'A MR Construções disponibiliza acesso direto ao Livro de Reclamações Eletrónico através da plataforma oficial em www.livroreclamacoes.pt.',
      'terms.s7.title': 'Lei aplicável e atualizações', 'terms.s7.body': 'Estes Termos e Condições regem-se pela legislação portuguesa. A MR Construções reserva-se o direito de atualizar o presente documento sempre que necessário, produzindo efeitos a partir da respetiva publicação nesta página.'
    },
    en: {
      'meta.home.title': 'MR Construções',
      'meta.home.desc': 'Home building and renovation in Portugal, formwork carpentry in Germany. MR Construções, Vila Nova de Famalicão, IMPIC licence no. 113987.',
      'meta.privacy.title': 'MR Construções',
      'meta.privacy.desc': 'Privacy Policy and personal data processing of MR Construções - Marco Paulo Ribeiro Unipessoal, Lda.',
      'meta.terms.title': 'MR Construções',
      'meta.terms.desc': 'Terms and Conditions of use, legal notice and Alternative Dispute Resolution (ADR) of MR Construções - Marco Paulo Ribeiro Unipessoal, Lda.',
      'n.empresa': 'Company', 'n.servicos': 'Services', 'n.projetos': 'Projects', 'n.alemanha': 'Germany', 'n.emprego': 'Careers', 'n.orcamento': 'Quote',
      'burger': 'Open menu', 'burger.x': 'Close menu', 'menu.aria': 'Main navigation',
      'h.title': 'Homes in Portugal. Formwork in Germany.',
      'h.tag': 'Build with rigour. Create with purpose.',
      'e.title': 'Home building and renovation', 'e.sub': 'We follow the job from the first step to handing over the keys.',
      'e.body': 'We are based in Vila Nova de Famalicão. In Portugal we build and renovate homes. In Germany our formwork carpentry crews work on reinforced concrete sites.',
      'e.id1': 'Since', 'e.id2': 'Operating in', 'e.id2v': 'Portugal and Germany', 'e.id3': 'IMPIC licence',
      'e.de': 'See our work in Germany',
      'ba.aria': 'Compare before and after', 'ba.cap': 'House renovation in Vila Nova de Famalicão. Drag to see before and after.',
      's.title': 'Services',
      's1.n': 'New build', 's1.d': 'Complete single-family homes, from the first step to the handover of the keys.',
      's2.n': 'Renovation and remodelling', 's2.d': 'Restoration and renovation of existing buildings and homes.',
      's3.n': 'Structures and building works', 's3.d': 'Reinforced concrete structures and general building works.',
      's4.n': 'Façades and thermal insulation', 's4.d': 'ETICS systems, claddings and protection of the building envelope.',
      's5.n': 'Finishes and coverings', 's5.d': 'Masonry, ceramic tiling, painting and related works.',
      's6.n': 'Outdoor spaces', 's6.d': 'Swimming pools, ceramic or stone paving and exterior landscaping.',
      'p.title': 'Projects in Portugal and Germany', 'p.sub': 'Drag sideways to see more. Tap a photo to enlarge it.',
      'p1.n': 'Façade renovation', 'p2.n': 'ETICS system application', 'p3.n': 'Full house renovation', 'p4.n': 'Bathroom renovation', 'p5.n': 'Swimming pool and exterior paving', 'p6.n': 'Façade and thermal insulation', 'p7.n': 'Finishes and coverings', 'p8.n': 'Exterior house renovation', 'p9.n': 'Concrete structures & formwork', 'p9.m': 'Germany',
      'p.close': 'Close', 'p.lb.aria': 'Enlarged photograph', 'p.prev': 'Previous project', 'p.next': 'Next project',
      'c.title': 'Request your quote', 'c.lead': 'Tell us where the site is and what you want done.',
      'c.tel': 'Phone', 'c.mail': 'Email', 'c.loc': 'Location', 'c.soc': 'Social', 'c.addr': 'Rua do Casino n.º 94 E, 4765-063 Bairro, Vila Nova de Famalicão, Portugal', 'c.wa': 'WhatsApp',
      'c.place': 'Project location', 'c.subj': 'Type of work',
      'c.s1': 'New build', 'c.s2': 'Renovation and remodelling', 'c.s3': 'Façades and thermal insulation', 'c.s5': 'Other',
      'c.msg': 'Project description', 'c.send': 'Request a quote', 'c.ok': 'Request sent. We will be in touch shortly.',
      'd1.title': 'Formwork crews for sites in Germany', 'd1.lead': 'Our crews join reinforced concrete projects of different sizes and technical demands.',
      'd1.1': 'Formwork carpentry', 'd1.2': 'Formwork on site', 'd1.3': 'Reinforced concrete structures', 'd1.4': 'Services to companies and sector partners',
      'd2.title': 'What we do on site', 'd2.lead': 'We build formwork, coordinate the work on site and join crews already working there.',
      'de.map.title': 'Where we work in Germany', 'de.map.desc': 'We work in these six cities and can join projects anywhere else in the country.',
      'de.gal.title': 'Our crews on site', 'de.gal.sub': 'Photos and videos from formwork and reinforced concrete sites in Germany.',
      'de.gal.p1': 'Wall formwork', 'de.gal.p2': 'Large-scale structure', 'de.gal.p3': 'Reinforced concrete structures', 'de.gal.p4': 'MR team on site', 'de.gal.p5': 'Reinforced concrete site',
      'city.dortmund': 'Dortmund', 'city.munich': 'Munich', 'city.berlin': 'Berlin', 'city.hamburg': 'Hamburg', 'city.bremen': 'Bremen', 'city.dusseldorf': 'Düsseldorf',
      'reg.nrw': 'North Rhine-Westphalia', 'reg.bavaria': 'Bavaria',
      'd1.b2b': 'Need a formwork crew?', 'de.b2b.desc': 'We work with construction companies in Germany. Tell us the city, the dates and the type of job.',
      'd1.b2bl': 'Request a crew', 'de.b2b.email': 'Send email', 'b2b.subj': 'Partnership - Formwork Carpentry in Germany',
      'wa.b2b.text': 'Hello! I represent a company and would like to discuss formwork carpentry services in Germany.',
      'de.jobs.link': 'Careers',
      'o.title': 'Work with us in Portugal or Germany', 'j.lead': 'We are looking for people for our construction crews in Portugal and our formwork carpentry crews in Germany.',
      'j.sk.aria': 'Valued soft skills on site', 'j.sk.kicker': 'What we value', 'j.sk.list': 'Valued soft skills',
      'j.sk1.t': 'Attention to detail', 'j.sk1.d': 'Measurements, alignment and finishes checked before moving on.',
      'j.sk2.t': 'Team spirit', 'j.sk2.d': 'Coordinating and helping each other on site every day.',
      'j.sk3.t': 'Commitment & punctuality', 'j.sk3.d': 'Turning up on time and owning the work you take on.',
      'j.sk4.t': 'Safety & method', 'j.sk4.d': 'A tidy site and constant care for the whole crew.',
      'j.sk5.t': 'Autonomy & initiative', 'j.sk5.d': 'Spotting problems early and solving them on site.',
      'j.sk6.t': 'Drive to grow', 'j.sk6.d': 'Willing to learn new techniques.',
      'j.side.desc': 'We read every application, even when no position is open.',
      'a.title': 'Send your application',
      'a.name': 'Name', 'a.phone': 'Phone / WhatsApp', 'a.spec': 'Trade / specialty', 'a.res': 'Place of residence',
      'a.exp': 'Years of experience', 'a.exp.1': 'Under 1 year', 'a.exp.2': '1-3 years', 'a.exp.3': '3-5 years', 'a.exp.4': '5-10 years', 'a.exp.5': '10+ years',
      'a.av': 'Availability to start', 'a.av.1': 'Immediate', 'a.av.2': 'Within 1 month', 'a.av.3': 'More than 1 month',
      'a.mk': 'Market of interest', 'a.mk.1': 'Portugal', 'a.mk.2': 'Germany', 'a.mk.3': 'Either', 'a.sel': 'Select',
      'a.deexp': 'Worked in Germany before?', 'a.yes': 'Yes', 'a.no': 'No', 'a.notes': 'Notes / Experience (optional)',
      'a.c1': 'We use your details only to respond to this enquiry, under our', 'a.c2': '.', 'a.send': 'Send application', 'a.sending': 'Sending…',
      'a.ok': 'Application sent. We will be in touch shortly.', 'a.err': 'Could not send. Please try WhatsApp or geral@marcoribeiroconstrucoes.pt.',
      'a.val': 'Please fill in all required fields.', 'a.mail': 'Your email app will open with the message filled in. You only need to send it.',
      'f.nav': 'Navigation', 'f.ct': 'Contact', 'f.legal': 'Legal information', 'f.seat': 'Registered office: Rua do Casino n.º 94 E, 4765-063 Bairro, V. N. Famalicão', 'f.priv': 'Privacy Policy', 'f.terms': 'Terms & Conditions', 'f.compl': 'Electronic Complaints Book', 'f.rights': 'All rights reserved.', 'f.credit': 'Developed by', 'f.top': 'Top',
      'wa.text': 'Hello! I would like to talk to MR Construções.', 'wa.float.aria': 'Contact via WhatsApp',
      'priv.back': 'Back to website', 'priv.title': 'Privacy Policy',
      'priv.lead': 'This Privacy Policy explains how Marco Paulo Ribeiro Unipessoal, Lda. (MR Construções) collects and processes personal data submitted through this website, in accordance with the General Data Protection Regulation (GDPR).',
      'priv.s1.title': 'Data Controller', 'priv.s1.body': 'Marco Paulo Ribeiro Unipessoal, Lda., Tax ID (NIF/NIPC) 516590022, IMPIC License No. 113987, headquartered at Rua do Casino n.º 94 E, 4765-063 Bairro, Vila Nova de Famalicão, Portugal. Privacy contact: geral@marcoribeiroconstrucoes.pt.',
      'priv.s2.title': 'Purposes of Processing', 'priv.s2.body': 'Personal data collected through website forms are used exclusively to: (a) analyze and respond to quote and business inquiries; (b) evaluate and follow up on applications to join our teams in Portugal or Germany.',
      'priv.s3.title': 'Legal Basis', 'priv.s3.body': 'Data processing is based on pre-contractual steps taken at the request of the data subject (Article 6(1)(b) GDPR), our legitimate interest in answering inquiries, and freely given consent upon voluntarily submitting our forms (Article 6(1)(a) GDPR).',
      'priv.s4.title': 'Personal Data Collected', 'priv.s4.body': 'The quote form collects: name, email, phone, project location, type of work and description. The careers form collects: name, phone or WhatsApp, place of residence, trade specialty, years of experience, start availability, market of interest and optional notes.',
      'priv.s5.title': 'Data Recipients', 'priv.s5.body': 'Data are processed internally by MR Construções estimating and human resources staff. For technical routing of form submissions, the website uses Formspree as a technical data processor under appropriate GDPR safeguards. Personal data are never sold or shared with third parties for marketing.',
      'priv.s6.title': 'Retention Period', 'priv.s6.body': 'Quote inquiry data are kept for the period required to process the request or up to 24 months if no contract is concluded. Unsolicited job application data are retained for up to 12 months from receipt, unless consent is withdrawn earlier.',
      'priv.s7.title': 'Data Subject Rights', 'priv.s7.body': 'You may at any time exercise your rights of access, rectification, erasure, restriction, portability, objection and withdrawal of consent (without affecting the lawfulness of prior processing) by emailing geral@marcoribeiroconstrucoes.pt.',
      'priv.s8.title': 'Supervisory Authority', 'priv.s8.body': 'If you believe the processing of your data infringes the GDPR, you have the right to lodge a complaint with the Portuguese Data Protection Authority (CNPD) at www.cnpd.pt.',
      'priv.s9.title': 'Cookies and Local Storage', 'priv.s9.body': 'This website does not use third-party analytics, advertising or tracking cookies, and self-hosts its typography locally with zero requests to external font servers. Only browser local storage (localStorage) is used technically to remember the visitor’s selected language (PT, EN or DE).',
      'terms.title': 'Terms & Conditions',
      'terms.lead': 'These Terms and Conditions govern access to and use of the institutional website of Marco Paulo Ribeiro Unipessoal, Lda. (MR Construções), along with mandatory legal disclosures.',
      'terms.s1.title': 'Company identification', 'terms.s1.body': 'Marco Paulo Ribeiro Unipessoal, Lda., trading as MR Construções, Tax ID (NIF/NIPC) 516590022, IMPIC Construction License No. 113987, registered office at Rua do Casino n.º 94 E, 4765-063 Bairro, Vila Nova de Famalicão, Portugal. Contact: +351 915 680 947 and geral@marcoribeiroconstrucoes.pt.',
      'terms.s2.title': 'Content and quote requests', 'terms.s2.body': 'All information, photography and video shown on this website are strictly informative and showcase MR Construções’ work. Submitting a quote inquiry does not constitute a binding offer or contract; all works are subject to technical evaluation, site inspection and written agreement.',
      'terms.s3.title': 'Intellectual property', 'terms.s3.body': 'All texts, project photographs, videos, graphic assets, trademarks and logos on this website belong to MR Construções or are used with authorization. Reproduction, copying or commercial use without prior written consent is prohibited.',
      'terms.s4.title': 'Liability and external links', 'terms.s4.body': 'MR Construções strives to keep website information accurate and available, without guaranteeing uninterrupted operation. Links to third-party services (such as WhatsApp, Instagram, Facebook or the Electronic Complaints Book) are governed by their respective terms and privacy policies.',
      'terms.s5.title': 'Alternative Dispute Resolution (ADR)', 'terms.s5.body': 'Under Portuguese Law No. 144/2015, in the event of a consumer dispute in Portugal, consumers may resort to TRIAVE - Centro de Arbitragem de Conflitos de Consumo do Ave, Tâmega e Sousa (www.triave.pt) or CNIACC (www.cniacc.pt). Further information is available at www.consumidor.gov.pt.',
      'terms.s6.title': 'Electronic Complaints Book', 'terms.s6.body': 'MR Construções provides direct access to the Portuguese Electronic Complaints Book via the official platform at www.livroreclamacoes.pt.',
      'terms.s7.title': 'Governing law and updates', 'terms.s7.body': 'These Terms and Conditions are governed by Portuguese law. MR Construções reserves the right to update this document whenever necessary, taking effect upon publication on this page.'
    },
    de: {
      'meta.home.title': 'MR Construções',
      'meta.home.desc': 'Wohnhausbau und Sanierung in Portugal, Schalungsbau in Deutschland. MR Construções, Vila Nova de Famalicão, IMPIC-Zulassung Nr. 113987.',
      'meta.privacy.title': 'MR Construções',
      'meta.privacy.desc': 'Datenschutzerklärung und Verarbeitung personenbezogener Daten von MR Construções - Marco Paulo Ribeiro Unipessoal, Lda.',
      'meta.terms.title': 'MR Construções',
      'meta.terms.desc': 'Nutzungsbedingungen, rechtliche Hinweise und Streitbeilegung von MR Construções - Marco Paulo Ribeiro Unipessoal, Lda.',
      'n.empresa': 'Unternehmen', 'n.servicos': 'Leistungen', 'n.projetos': 'Projekte', 'n.alemanha': 'Deutschland', 'n.emprego': 'Karriere', 'n.orcamento': 'Angebot',
      'burger': 'Menü öffnen', 'burger.x': 'Menü schließen', 'menu.aria': 'Hauptnavigation',
      'h.title': 'Wohnhäuser in Portugal. Schalungen in Deutschland.',
      'h.tag': 'Mit Präzision bauen. Mit Haltung gestalten.',
      'e.title': 'Wohnhausbau und Sanierung', 'e.sub': 'Wir begleiten den Bau vom ersten Schritt bis zur Schlüsselübergabe.',
      'e.body': 'Unser Sitz ist in Vila Nova de Famalicão. In Portugal bauen und sanieren wir Wohnhäuser. In Deutschland arbeiten unsere Schalungsteams auf Stahlbetonbaustellen.',
      'e.id1': 'Seit', 'e.id2': 'Tätig in', 'e.id2v': 'Portugal und Deutschland', 'e.id3': 'IMPIC-Zulassung',
      'e.de': 'Unsere Arbeit in Deutschland',
      'ba.aria': 'Vorher und Nachher vergleichen', 'ba.cap': 'Haussanierung in Vila Nova de Famalicão. Ziehen, um Vorher und Nachher zu sehen.',
      's.title': 'Leistungen',
      's1.n': 'Neubau', 's1.d': 'Komplette Einfamilienhäuser, vom ersten Schritt bis zur Schlüsselübergabe.',
      's2.n': 'Sanierung und Umbau', 's2.d': 'Instandsetzung und Erneuerung bestehender Gebäude und Wohnhäuser.',
      's3.n': 'Rohbau und Hochbau', 's3.d': 'Stahlbetonbau und allgemeine Hochbauarbeiten.',
      's4.n': 'Fassaden und Wärmedämmung', 's4.d': 'WDVS (ETICS), Verkleidungen und Schutz der Gebäudehülle.',
      's5.n': 'Ausbau und Beläge', 's5.d': 'Mauerwerk, Fliesenarbeiten, Malerarbeiten und ergänzende Arbeiten.',
      's6.n': 'Außenanlagen', 's6.d': 'Pools, Keramik- oder Natursteinbeläge und Gestaltung des Außenbereichs.',
      'p.title': 'Projekte in Portugal und Deutschland', 'p.sub': 'Seitlich ziehen, um mehr zu sehen. Foto antippen, um es zu vergrößern.',
      'p1.n': 'Fassadensanierung', 'p2.n': 'WDVS-Fassadendämmung (ETICS)', 'p3.n': 'Komplettsanierung eines Wohnhauses', 'p4.n': 'Sanierung einer Sanitäranlage', 'p5.n': 'Poolbau und Außenpflasterung', 'p6.n': 'Fassade und Wärmedämmung', 'p7.n': 'Ausbau und Beläge', 'p8.n': 'Außensanierung eines Wohnhauses', 'p9.n': 'Stahlbeton & Schalungsbau', 'p9.m': 'Deutschland',
      'p.close': 'Schließen', 'p.lb.aria': 'Vergrößerte Aufnahme', 'p.prev': 'Vorheriges Projekt', 'p.next': 'Nächstes Projekt',
      'c.title': 'Fordern Sie Ihr Angebot an', 'c.lead': 'Sagen Sie uns, wo die Baustelle liegt und was gemacht werden soll.',
      'c.tel': 'Telefon', 'c.mail': 'E-Mail', 'c.loc': 'Standort', 'c.soc': 'Soziale Medien', 'c.addr': 'Rua do Casino n.º 94 E, 4765-063 Bairro, Vila Nova de Famalicão, Portugal', 'c.wa': 'WhatsApp',
      'c.place': 'Bauort', 'c.subj': 'Art der Maßnahme',
      'c.s1': 'Neubau', 'c.s2': 'Sanierung und Umbau', 'c.s3': 'Fassaden und Wärmedämmung', 'c.s5': 'Sonstiges',
      'c.msg': 'Projektbeschreibung', 'c.send': 'Angebot anfragen', 'c.ok': 'Anfrage gesendet. Wir melden uns in Kürze.',
      'd1.title': 'Schalungsteams für Baustellen in Deutschland', 'd1.lead': 'Unsere Teams arbeiten auf Stahlbetonbaustellen unterschiedlicher Größe und technischer Anforderung.',
      'd1.1': 'Schalungsbau', 'd1.2': 'Schalungsarbeiten auf der Baustelle', 'd1.3': 'Stahlbetonkonstruktionen', 'd1.4': 'Leistungen für Unternehmen und Partner der Branche',
      'd2.title': 'Was wir auf der Baustelle machen', 'd2.lead': 'Wir schalen, koordinieren die Arbeit auf der Baustelle und verstärken vorhandene Teams.',
      'de.map.title': 'Wo wir in Deutschland arbeiten', 'de.map.desc': 'Wir arbeiten in diesen sechs Städten und können Projekte im ganzen Land unterstützen.',
      'de.gal.title': 'Unsere Teams auf der Baustelle', 'de.gal.sub': 'Fotos und Videos von Schalungs- und Stahlbetonbaustellen in Deutschland.',
      'de.gal.p1': 'Wandschalung', 'de.gal.p2': 'Großprojekt im Hochbau', 'de.gal.p3': 'Stahlbetonkonstruktionen', 'de.gal.p4': 'MR-Team im Einsatz', 'de.gal.p5': 'Stahlbetonbaustelle',
      'city.dortmund': 'Dortmund', 'city.munich': 'München', 'city.berlin': 'Berlin', 'city.hamburg': 'Hamburg', 'city.bremen': 'Bremen', 'city.dusseldorf': 'Düsseldorf',
      'reg.nrw': 'Nordrhein-Westfalen', 'reg.bavaria': 'Bayern',
      'd1.b2b': 'Benötigen Sie ein Schalungsteam?', 'de.b2b.desc': 'Wir arbeiten mit Bauunternehmen in Deutschland. Nennen Sie uns Stadt, Termine und Art des Projekts.',
      'd1.b2bl': 'Team anfragen', 'de.b2b.email': 'E-Mail senden', 'b2b.subj': 'Partnerschaft - Schalungsbau in Deutschland',
      'wa.b2b.text': 'Hallo! Ich vertrete ein Unternehmen und möchte über Schalungsbauleistungen in Deutschland sprechen.',
      'de.jobs.link': 'Karriere',
      'o.title': 'Arbeiten Sie mit uns in Portugal oder Deutschland', 'j.lead': 'Wir suchen Fachkräfte für unsere Bauteams in Portugal und unsere Schalungsteams in Deutschland.',
      'j.sk.aria': 'Geschätzte Soft Skills auf der Baustelle', 'j.sk.kicker': 'Was wir schätzen', 'j.sk.list': 'Geschätzte Soft Skills',
      'j.sk1.t': 'Präzision im Detail', 'j.sk1.d': 'Maße, Ausrichtung und Oberflächen prüfen, bevor es weitergeht.',
      'j.sk2.t': 'Teamgeist auf der Baustelle', 'j.sk2.d': 'Sich täglich abstimmen und sich auf der Baustelle gegenseitig helfen.',
      'j.sk3.t': 'Verlässlichkeit & Pünktlichkeit', 'j.sk3.d': 'Pünktlich da sein und für die eigene Arbeit einstehen.',
      'j.sk4.t': 'Sicherheit & Struktur', 'j.sk4.d': 'Eine geordnete Baustelle und Rücksicht auf das ganze Team.',
      'j.sk5.t': 'Eigeninitiative vor Ort', 'j.sk5.d': 'Probleme früh erkennen und vor Ort lösen.',
      'j.sk6.t': 'Wille zur Weiterentwicklung', 'j.sk6.d': 'Bereit, neue Techniken zu lernen.',
      'j.side.desc': 'Wir prüfen jede Bewerbung, auch wenn keine Stelle offen ist.',
      'a.title': 'Senden Sie Ihre Bewerbung',
      'a.name': 'Name', 'a.phone': 'Telefon / WhatsApp', 'a.spec': 'Fachgebiet / Beruf', 'a.res': 'Wohnort',
      'a.exp': 'Jahre Berufserfahrung', 'a.exp.1': 'Unter 1 Jahr', 'a.exp.2': '1-3 Jahre', 'a.exp.3': '3-5 Jahre', 'a.exp.4': '5-10 Jahre', 'a.exp.5': '10+ Jahre',
      'a.av': 'Verfügbarkeit', 'a.av.1': 'Sofort', 'a.av.2': 'Innerhalb eines Monats', 'a.av.3': 'Mehr als 1 Monat',
      'a.mk': 'Gewünschter Markt', 'a.mk.1': 'Portugal', 'a.mk.2': 'Deutschland', 'a.mk.3': 'Egal', 'a.sel': 'Auswählen',
      'a.deexp': 'Bereits in Deutschland gearbeitet?', 'a.yes': 'Ja', 'a.no': 'Nein', 'a.notes': 'Hinweise / Erfahrung (optional)',
      'a.c1': 'Wir verwenden Ihre Angaben ausschließlich zur Beantwortung dieser Anfrage gemäß unserer', 'a.c2': '.', 'a.send': 'Bewerbung senden', 'a.sending': 'Wird gesendet…',
      'a.ok': 'Bewerbung gesendet. Wir melden uns in Kürze.', 'a.err': 'Senden nicht möglich. Bitte WhatsApp oder geral@marcoribeiroconstrucoes.pt nutzen.',
      'a.val': 'Bitte füllen Sie alle Pflichtfelder aus.', 'a.mail': 'Ihr E-Mail-Programm öffnet sich mit der ausgefüllten Nachricht. Sie müssen sie nur noch senden.',
      'f.nav': 'Navigation', 'f.ct': 'Kontakt', 'f.legal': 'Rechtliche Angaben', 'f.seat': 'Sitz: Rua do Casino n.º 94 E, 4765-063 Bairro, V. N. Famalicão', 'f.priv': 'Datenschutzerklärung', 'f.terms': 'Nutzungsbedingungen & Impressum', 'f.compl': 'Elektronisches Beschwerdebuch', 'f.rights': 'Alle Rechte vorbehalten.', 'f.credit': 'Entwickelt von', 'f.top': 'Oben',
      'wa.text': 'Hallo! Ich möchte mit MR Construções sprechen.', 'wa.float.aria': 'Über WhatsApp kontaktieren',
      'priv.back': 'Zurück zur Website', 'priv.title': 'Datenschutzerklärung',
      'priv.lead': 'Diese Datenschutzerklärung erläutert, wie die Marco Paulo Ribeiro Unipessoal, Lda. (MR Construções) personenbezogene Daten über diese Website gemäß der Datenschutz-Grundverordnung (DSGVO) erhebt und verarbeitet.',
      'priv.s1.title': 'Verantwortlicher', 'priv.s1.body': 'Marco Paulo Ribeiro Unipessoal, Lda., Steuernummer (NIF/NIPC) 516590022, IMPIC-Zulassung Nr. 113987, mit Sitz in der Rua do Casino n.º 94 E, 4765-063 Bairro, Vila Nova de Famalicão, Portugal. Kontakt für Datenschutzfragen: geral@marcoribeiroconstrucoes.pt.',
      'priv.s2.title': 'Zwecke der Verarbeitung', 'priv.s2.body': 'Die über die Formulare dieser Website erhobenen personenbezogenen Daten dienen ausschließlich: (a) der Bearbeitung und Beantwortung von Angebots- und Geschäftsanfragen; (b) der Prüfung und Bearbeitung von Bewerbungen für unsere Teams in Portugal oder Deutschland.',
      'priv.s3.title': 'Rechtsgrundlage', 'priv.s3.body': 'Die Datenverarbeitung erfolgt zur Durchführung vorvertraglicher Maßnahmen auf Anfrage der betroffenen Person (Art. 6 Abs. 1 lit. b DSGVO), auf Basis unseres berechtigten Interesses an der Beantwortung von Anfragen sowie Ihrer freiwilligen Einwilligung beim Absenden eines Formulars (Art. 6 Abs. 1 lit. a DSGVO).',
      'priv.s4.title': 'Erhobene personenbezogene Daten', 'priv.s4.body': 'Im Angebotsformular werden erhoben: Name, E-Mail, Telefon, Bauort, Art der Maßnahme und Projektbeschreibung. Im Karriereportal werden erhoben: Name, Telefon/WhatsApp, Wohnort, Fachgebiet, Berufserfahrung, Verfügbarkeit, gewünschter Markt sowie optionale Hinweise.',
      'priv.s5.title': 'Empfänger der Daten', 'priv.s5.body': 'Die Daten werden intern von den zuständigen Mitarbeitern für Kalkulation und Personalwesen bei MR Construções verarbeitet. Für die technische Übermittlung der Formularnachrichten nutzen wir den Dienst Formspree als Auftragsverarbeiter mit geeigneten DSGVO-Schutzgarantien. Eine Weitergabe oder ein Verkauf an Dritte zu Werbezwecken findet nicht statt.',
      'priv.s6.title': 'Speicherdauer', 'priv.s6.body': 'Daten zu Angebotsanfragen werden für den zur Bearbeitung erforderlichen Zeitraum bzw. bis zu 24 Monate aufbewahrt, sofern kein Vertrag zustande kommt. Bewerbungsdaten werden höchstens 12 Monate nach Eingang gespeichert, sofern die Einwilligung nicht zuvor widerrufen wird.',
      'priv.s7.title': 'Rechte der betroffenen Personen', 'priv.s7.body': 'Sie können jederzeit Ihre Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit, Widerspruch sowie Widerruf der Einwilligung (ohne die Rechtmäßigkeit der bis dahin erfolgten Verarbeitung zu berühren) per E-Mail an geral@marcoribeiroconstrucoes.pt ausüben.',
      'priv.s8.title': 'Aufsichtsbehörde', 'priv.s8.body': 'Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer Daten gegen die DSGVO verstößt, haben Sie das Recht auf Beschwerde bei der portugiesischen Datenschutzbehörde (CNPD) unter www.cnpd.pt.',
      'priv.s9.title': 'Cookies und lokale Speicherung', 'priv.s9.body': 'Diese Website verwendet keine Analyse-, Statistik-, Werbe- oder Tracking-Cookies von Drittanbietern und hostet ihre Schriftarten lokal ohne Verbindung zu externen Schriftservern. Es wird lediglich technisch der lokale Browser-Speicher (localStorage) genutzt, um Ihre Sprachauswahl (PT, EN oder DE) zu speichern.',
      'terms.title': 'Nutzungsbedingungen & Impressum',
      'terms.lead': 'Diese Nutzungsbedingungen regeln den Zugang und die Nutzung der Website der Marco Paulo Ribeiro Unipessoal, Lda. (MR Construções) sowie die gesetzlichen Pflichtangaben.',
      'terms.s1.title': 'Unternehmensangaben', 'terms.s1.body': 'Marco Paulo Ribeiro Unipessoal, Lda., Geschäftsbezeichnung MR Construções, Steuernummer (NIF/NIPC) 516590022, IMPIC-Bauzulassung Nr. 113987, Sitz: Rua do Casino n.º 94 E, 4765-063 Bairro, Vila Nova de Famalicão, Portugal. Kontakt: +351 915 680 947 und geral@marcoribeiroconstrucoes.pt.',
      'terms.s2.title': 'Inhalte und Angebotsanfragen', 'terms.s2.body': 'Alle Texte, Fotos und Videos auf dieser Website dienen ausschließlich Informations- und Referenzzwecken. Das Absenden einer Anfrage stellt kein verbindliches Angebot und keinen Vertragsschluss dar; Bauleistungen bedürfen stets einer technischen Prüfung und schriftlichen Vereinbarung.',
      'terms.s3.title': 'Urheberrecht', 'terms.s3.body': 'Sämtliche Texte, Projektfotos, Videos, Grafiken, Marken und Logos auf dieser Website sind Eigentum von MR Construções oder werden mit entsprechender Genehmigung verwendet. Eine Vervielfältigung oder kommerzielle Nutzung ohne vorherige schriftliche Zustimmung ist untersagt.',
      'terms.s4.title': 'Haftung und externe Links', 'terms.s4.body': 'MR Construções bemüht sich um aktuelle und verfügbare Inhalte, übernimmt jedoch keine Gewähr für eine unterbrechungsfreie Erreichbarkeit. Für externe Dienste (wie WhatsApp, Instagram, Facebook oder das elektronische Beschwerdebuch) gelten die jeweiligen Bedingungen und Datenschutzrichtlinien der Anbieter.',
      'terms.s5.title': 'Alternative Streitbeilegung (RAL)', 'terms.s5.body': 'Gemäß portugiesischem Gesetz Nr. 144/2015 können sich Verbraucher in Portugal im Streitfall an das Schiedszentrum TRIAVE (www.triave.pt) oder an CNIACC (www.cniacc.pt) wenden. Weitere Informationen unter www.consumidor.gov.pt.',
      'terms.s6.title': 'Elektronisches Beschwerdebuch', 'terms.s6.body': 'MR Construções bietet direkten Zugang zum offiziellen portugiesischen elektronischen Beschwerdebuch unter www.livroreclamacoes.pt.',
      'terms.s7.title': 'Anwendbares Recht und Änderungen', 'terms.s7.body': 'Diese Bedingungen unterliegen portugiesischem Recht. MR Construções behält sich vor, dieses Dokument bei Bedarf anzupassen; Änderungen gelten ab Veröffentlichung auf dieser Seite.'
    }
  };
  var CITY_COORDS = {
    dortmund: '51.51° N · 7.46° E',
    munich: '48.14° N · 11.58° E',
    berlin: '52.52° N · 13.40° E',
    hamburg: '53.55° N · 9.99° E',
    bremen: '53.08° N · 8.80° E',
    dusseldorf: '51.23° N · 6.78° E'
  };

  var doc = document, root = doc.documentElement, body = doc.body;
  var page = body.getAttribute('data-page') || 'home';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = 'pt';
  var activeCity = 'hamburg';
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var t = function (k) { return (T[lang] && T[lang][k]) || T.pt[k] || ''; };

  /* ------------------------------ Comparador Antes / Depois (arrasto fluido com inércia) ------------------------------ */
  $$('[data-ba]').forEach(function (box) {
    var range = $('.ba-range', box);
    if (!range) return;
    var cur = parseFloat(range.value) || 50;
    var target = cur;
    var raf = 0;
    var dragging = false;
    var pid = null, sx = 0, sy = 0, locked = null;

    function setPos(p) {
      box.style.setProperty('--pos', p.toFixed(3) + '%');
      range.value = p.toFixed(1);
    }
    function tick() {
      raf = 0;
      cur += (target - cur) * (dragging ? 0.28 : 0.16);
      if (Math.abs(target - cur) < 0.02) cur = target;
      else raf = requestAnimationFrame(tick);
      setPos(cur);
    }
    function moveTo(pct) {
      target = Math.max(2, Math.min(98, pct));
      if (reduce) { cur = target; setPos(cur); return; }
      if (!raf) raf = requestAnimationFrame(tick);
    }
    function pctFromX(clientX) {
      var r = box.getBoundingClientRect();
      return r.width ? ((clientX - r.left) / r.width) * 100 : 50;
    }

    box.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      pid = e.pointerId; sx = e.clientX; sy = e.clientY;
      locked = e.pointerType === 'mouse' ? 'x' : null;
      if (locked === 'x') {
        dragging = true;
        box.classList.add('is-drag');
        try { box.setPointerCapture(pid); } catch (err) {}
        moveTo(pctFromX(e.clientX));
      }
    });
    box.addEventListener('pointermove', function (e) {
      if (pid === null || e.pointerId !== pid) return;
      if (!locked) {
        var dx = Math.abs(e.clientX - sx), dy = Math.abs(e.clientY - sy);
        if (dx < 4 && dy < 4) return;
        locked = dx >= dy ? 'x' : 'y';
        if (locked === 'x') {
          dragging = true;
          box.classList.add('is-drag');
          try { box.setPointerCapture(pid); } catch (err) {}
        }
      }
      if (locked === 'x') moveTo(pctFromX(e.clientX));
    });
    function endBa(e) {
      if (pid === null || (e && e.pointerId !== pid)) return;
      if (!locked && e && e.type === 'pointerup') moveTo(pctFromX(e.clientX));
      dragging = false; locked = null;
      box.classList.remove('is-drag');
      try { box.releasePointerCapture(pid); } catch (err) {}
      pid = null;
    }
    box.addEventListener('pointerup', endBa);
    box.addEventListener('pointercancel', endBa);

    range.addEventListener('input', function () {
      moveTo(parseFloat(range.value) || 50);
    });
  });

  /* ------------------------------ Carrossel contínuo de projetos (auto + rato + dedo + trackpad) ------------------------------ */
  var walls = $$('[data-prj-wall]');
  var wallDragged = false;
  walls.forEach(function (wall) {
    var rowStates = [];
    var wallVisible = true;

    function wrapOffset(x, half) {
      if (!half) return 0;
      x = x % half;
      return x < 0 ? x + half : x;
    }

    $$('.prj-row', wall).forEach(function (rowEl) {
      var track = $('.prj-track', rowEl);
      if (!track) return;
      $$('.prj-card', track).forEach(function (card) {
        var clone = card.cloneNode(true);
        clone.classList.add('prj-clone');
        clone.setAttribute('aria-hidden', 'true');
        clone.setAttribute('tabindex', '-1');
        $$('video', clone).forEach(function (v) {
          v.muted = true;
          v.defaultMuted = true;
          v.playsInline = true;
        });
        track.appendChild(clone);
      });

      var dir = rowEl.getAttribute('data-dir');
      var speed = dir === 'right' ? -0.4 : (dir === 'left-alt' ? 0.5 : 0.44);
      var st = {
        el: rowEl, track: track, speed: reduce ? 0 : speed, curSpeed: reduce ? 0 : speed,
        sign: dir === 'right' ? -1 : 1,
        x: 0, half: 0, vel: 0, wheelTarget: 0, hover: false, dragging: false,
        pointerId: null, startX: 0, startY: 0, lastX: 0, locked: null
      };

      st.measure = function () {
        st.half = track.scrollWidth / 2;
        if (st.half && dir === 'right' && st.x === 0) st.x = st.half * 0.5;
        st.x = wrapOffset(st.x, st.half);
        track.style.transform = 'translate3d(' + (-st.x).toFixed(2) + 'px,0,0)';
      };
      rowStates.push(st);

      rowEl.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') st.hover = true; });
      rowEl.addEventListener('pointerleave', function () { st.hover = false; });

      rowEl.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        st.dragging = true; st.pointerId = e.pointerId;
        st.startX = st.lastX = e.clientX; st.startY = e.clientY;
        st.vel = 0; st.wheelTarget = 0; st.locked = e.pointerType === 'mouse' ? 'x' : null;
        wallDragged = false;
      });

      rowEl.addEventListener('pointermove', function (e) {
        if (!st.dragging || e.pointerId !== st.pointerId) return;
        var dxTotal = e.clientX - st.startX, dyTotal = e.clientY - st.startY;
        if (!st.locked) {
          if (Math.abs(dxTotal) < 5 && Math.abs(dyTotal) < 5) return;
          st.locked = Math.abs(dxTotal) >= Math.abs(dyTotal) ? 'x' : 'y';
        }
        if (st.locked !== 'x') return;
        var dx = e.clientX - st.lastX;
        st.lastX = e.clientX;
        if (Math.abs(dxTotal) > 6 && !wallDragged) {
          wallDragged = true;
          rowEl.classList.add('is-drag');
          try { rowEl.setPointerCapture(e.pointerId); } catch (err) {}
        }
        st.vel = st.vel * 0.62 + (-dx) * 0.38;
        st.x = wrapOffset(st.x - dx, st.half);
        track.style.transform = 'translate3d(' + (-st.x).toFixed(2) + 'px,0,0)';
      });

      function endDrag(e) {
        if (!st.dragging || (e && e.pointerId !== st.pointerId)) return;
        st.dragging = false; st.locked = null;
        rowEl.classList.remove('is-drag');
        try { rowEl.releasePointerCapture(st.pointerId); } catch (err) {}
        st.pointerId = null;
        if (wallDragged) setTimeout(function () { wallDragged = false; }, 80);
      }
      rowEl.addEventListener('pointerup', endDrag);
      rowEl.addEventListener('pointercancel', endDrag);

      rowEl.addEventListener('wheel', function (e) {
        var useX = Math.abs(e.deltaX) > Math.abs(e.deltaY);
        var useShift = e.shiftKey && Math.abs(e.deltaY) > 0;
        if (!useX && !useShift) return;
        e.preventDefault();
        var delta = useX ? e.deltaX : e.deltaY;
        st.vel = 0;
        st.wheelTarget += delta;
      }, { passive: false });
    });

    function measureAll() { rowStates.forEach(function (st) { st.measure(); }); }
    measureAll();
    window.addEventListener('load', measureAll);
    window.addEventListener('resize', measureAll);

    var lastScrollY = window.scrollY || window.pageYOffset;
    if (!reduce) {
      window.addEventListener('scroll', function () {
        var sy = window.scrollY || window.pageYOffset;
        var dy = sy - lastScrollY;
        lastScrollY = sy;
        if (!wallVisible || Math.abs(dy) > 220) return;
        rowStates.forEach(function (st) {
          if (!st.dragging && !st.hover) st.wheelTarget += dy * 0.16 * st.sign;
        });
      }, { passive: true });
    }

    var lastTs = 0;
    function tickWall(ts) {
      if (!lastTs) lastTs = ts;
      var dt = Math.min(36, ts - lastTs) / 16.667;
      lastTs = ts;
      if (wallVisible) {
        rowStates.forEach(function (st) {
          if (!st.half || st.dragging) return;
          var targetSpeed = st.hover ? 0 : st.speed;
          st.curSpeed += (targetSpeed - st.curSpeed) * Math.min(1, 0.08 * dt);
          var step = st.curSpeed * dt;
          if (Math.abs(st.wheelTarget) > 0.05) {
            var pull = st.wheelTarget * Math.min(1, 0.13 * dt);
            st.wheelTarget -= pull;
            step += pull;
          } else {
            st.wheelTarget = 0;
          }
          if (Math.abs(st.vel) > 0.04) {
            step += st.vel * dt;
            st.vel *= Math.pow(0.945, dt);
          } else {
            st.vel = 0;
          }
          if (Math.abs(step) > 0.001) {
            st.x = wrapOffset(st.x + step, st.half);
            st.track.style.transform = 'translate3d(' + (-st.x).toFixed(2) + 'px,0,0)';
          }
        });
      }
      requestAnimationFrame(tickWall);
    }
    requestAnimationFrame(tickWall);

    if ('IntersectionObserver' in window) {
      var wallIo = new IntersectionObserver(function (es) {
        wallVisible = es[0].isIntersecting;
      }, { rootMargin: '140px 0px' });
      wallIo.observe(wall);
    }
  });

  /* ------------------------------ Ponte com o Mapa 3D/2D (React Three Fiber) ------------------------------ */
  var cityBtns = $$('[data-city]');

  function setCity(id, fromMap) {
    if (!CITY_COORDS[id]) return;
    activeCity = id;
    cityBtns.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-city') === id); });
    if (!fromMap) {
      window.dispatchEvent(new CustomEvent('mr:city', { detail: id }));
    }
  }

  cityBtns.forEach(function (b) {
    var id = b.getAttribute('data-city');
    b.addEventListener('mouseenter', function () { setCity(id, false); });
    b.addEventListener('focus', function () { setCity(id, false); });
    b.addEventListener('click', function () { setCity(id, false); });
  });
  window.addEventListener('mr:map-city', function (e) {
    if (e && e.detail) setCity(e.detail, true);
  });

  /* O mapa pesa ~280 KB: só carrega quando a secção se aproxima do ecrã */
  var mapRoot = $('#germany-map-root');
  if (mapRoot) {
    var loadMap = function () {
      var s = doc.createElement('script');
      s.src = 'js/germany-map.js';
      s.onerror = function () { mapRoot.parentNode.hidden = true; };
      doc.head.appendChild(s);
    };
    if ('IntersectionObserver' in window) {
      var mapIo = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { mapIo.disconnect(); loadMap(); }
      }, { rootMargin: '900px 0px' });
      mapIo.observe(mapRoot.parentNode);
    } else loadMap();
  }

  /* ------------------------------ i18n ------------------------------ */
  var metaDesc = $('meta[name="description"]');
  function applyLang(l, persist) {
    lang = T[l] ? l : 'pt';
    if (persist) {
      try { localStorage.setItem('mr_lang', lang); } catch (e) {}
      try {
        var u = new URL(location.href);
        if (lang === 'pt') u.searchParams.delete('lang'); else u.searchParams.set('lang', lang);
        history.replaceState(null, '', u.pathname + u.search + u.hash);
      } catch (e) {}
    }
    root.lang = lang === 'pt' ? 'pt-PT' : lang;
    doc.title = t('meta.' + page + '.title') || doc.title;
    if (metaDesc) metaDesc.setAttribute('content', t('meta.' + page + '.desc') || metaDesc.getAttribute('content'));
    $$('[data-i18n]').forEach(function (el) { var v = t(el.getAttribute('data-i18n')); if (v) el.textContent = v; });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    var wa = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(t('wa.text'));
    $$('[data-wa]').forEach(function (a) { a.href = wa; });
    var waB2b = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(t('wa.b2b.text'));
    $$('[data-wa-b2b]').forEach(function (a) { a.href = waB2b; });
    var b2b = $('[data-b2b]');
    if (b2b) b2b.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(t('b2b.subj'));
    if (cityBtns.length) setCity(activeCity, true);
    window.dispatchEvent(new CustomEvent('mr:lang', { detail: lang }));
    syncBurger();
  }
  (function initLang() {
    var q = null;
    try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
    var saved = null; try { saved = localStorage.getItem('mr_lang'); } catch (e) {}
    applyLang(T[q] ? q : (T[saved] ? saved : 'pt'), false);
    $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang'), true); }); });
  })();

  /* ------------------------------ Menu mobile ------------------------------ */
  var burger = $('#burger');
  function syncBurger() { if (burger) burger.setAttribute('aria-label', t(body.classList.contains('menu-open') ? 'burger.x' : 'burger')); }
  function setMenu(open) {
    body.classList.toggle('menu-open', open);
    if (burger) burger.setAttribute('aria-expanded', String(open));
    syncBurger();
  }
  if (burger) burger.addEventListener('click', function () { setMenu(!body.classList.contains('menu-open')); });
  $$('.menu a').forEach(function (a, i) { a.style.setProperty('--i', i); a.addEventListener('click', function () { setMenu(false); }); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });

  /* ------------------------------ Scroll: cabeçalho e secção ativa ------------------------------ */
  var nav = $('.nav');
  var secs = $$('main > section[id]');
  var links = $$('[data-sec]');
  var ticking = false;

  function frame() {
    ticking = false;
    if (nav) nav.classList.toggle('solid', page !== 'home' || window.scrollY > 60);
    if (!links.length || !secs.length) return;
    var cur = secs[0].id;
    secs.forEach(function (s) { if (s.getBoundingClientRect().top <= window.innerHeight * 0.42) cur = s.id; });
    links.forEach(function (a) {
      if (a.getAttribute('data-sec') === cur) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', req);
  frame();

  /* ------------------------------ Vídeos em obra (reprodução inteligente no viewport) ------------------------------ */
  var autoVids = $$('video[data-auto-video]');
  if (autoVids.length && !reduce && 'IntersectionObserver' in window) {
    var vidIo = new IntersectionObserver(function (es) {
      es.forEach(function (entry) {
        var v = entry.target;
        if (v.getAttribute('data-user-paused') === 'true') return;
        if (entry.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.2 });
    autoVids.forEach(function (v) { vidIo.observe(v); });
  }

  /* ------------------------------ Lightbox de projetos e galeria Alemanha ------------------------------ */
  var lb = $('#lb');
  if (lb && lb.showModal) {
    var lbImg = $('img', lb), lbCap = $('.lb-cap', lb), lbCount = $('.lb-count', lb);
    function clearLbImgDims() {
      if (!lbImg) return;
      lbImg.removeAttribute('width');
      lbImg.removeAttribute('height');
      lbImg.style.removeProperty('width');
      lbImg.style.removeProperty('height');
    }
    clearLbImgDims();
    var projects = [];
    /* Cada galeria tem a sua sequência: data-idx só é único dentro dela */
    function photosOf(wall) {
      var seen = {};
      return $$('a.prj-card:not(.prj-clone)', wall).filter(function (el) {
        var id = el.getAttribute('data-idx');
        if (seen[id]) return false;
        seen[id] = true;
        return true;
      }).sort(function (a, b) {
        return Number(a.getAttribute('data-idx')) - Number(b.getAttribute('data-idx'));
      });
    }
    var lbIdx = 0;

    function renderLb(i) {
      if (!projects.length || !lbImg) return;
      lbIdx = (i + projects.length) % projects.length;
      var a = projects[lbIdx];
      var title = $('h3', a) ? $('h3', a).textContent.trim() : '';
      var meta = $('.micro', a) ? $('.micro', a).textContent.trim() : '';
      clearLbImgDims();
      lbImg.src = a.getAttribute('href');
      lbImg.alt = a.getAttribute('data-alt') || title;
      lbCap.textContent = title && meta ? title + ' - ' + meta : title;
      if (lbCount) lbCount.textContent = String(lbIdx + 1).padStart(2, '0') + ' / ' + String(projects.length).padStart(2, '0');
    }

    function openCard(card, wall) {
      projects = photosOf(wall);
      renderLb(Number(card.getAttribute('data-idx')) || 0);
      lb.showModal();
      body.classList.add('dlg-open');
    }

    walls.forEach(function (wall) {
      wall.addEventListener('click', function (e) {
        var card = e.target.closest('a.prj-card');
        if (!card) return;
        e.preventDefault();
        if (wallDragged) return;
        openCard(card, wall);
      });
    });

    var prevBtn = $('[data-lb-prev]', lb), nextBtn = $('[data-lb-next]', lb), closeBtn = $('[data-lb-close]', lb);
    if (prevBtn) prevBtn.addEventListener('click', function (e) { e.stopPropagation(); renderLb(lbIdx - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function (e) { e.stopPropagation(); renderLb(lbIdx + 1); });
    if (closeBtn) closeBtn.addEventListener('click', function () { lb.close(); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); renderLb(lbIdx - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); renderLb(lbIdx + 1); }
    });
    lb.addEventListener('close', function () { body.classList.remove('dlg-open'); });
  }

  /* ------------------------------ Índice Brutalista de Soft Skills (Recrutamento) ------------------------------ */
  var skillsStage = $('[data-skills-stage]');
  if (skillsStage) {
    var skRows = $$('[data-skill-idx]', skillsStage);
    var skTotal = skRows.length;
    var skCur = -1;
    var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var isMobileSkills = function () { return window.matchMedia && window.matchMedia('(max-width: 900px)').matches; };

    function setSkill(idx) {
      var mobile = isMobileSkills();
      if (idx < 0 || idx >= skTotal) {
        skCur = -1;
      } else {
        skCur = mobile ? Math.floor(idx / 2) * 2 : idx;
      }
      skRows.forEach(function (row, i) {
        var active = skCur !== -1 && (mobile ? (i === skCur || i === skCur + 1) : i === skCur);
        row.classList.toggle('is-active', active);
        row.setAttribute('aria-selected', String(active));
      });
    }

    skRows.forEach(function (row) {
      var i = Number(row.getAttribute('data-skill-idx')) || 0;
      row.addEventListener('click', function () {
        if (isMobileSkills()) {
          var pairStart = Math.floor(i / 2) * 2;
          if (skCur === pairStart) setSkill(-1);
          else setSkill(pairStart);
        } else {
          setSkill(i);
        }
      });
      if (finePointer) {
        row.addEventListener('mouseenter', function () {
          if (!isMobileSkills()) setSkill(i);
        });
      }
      row.addEventListener('focus', function () { if (!isMobileSkills()) setSkill(i); });
      row.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          var ni = (i + 1) % skTotal;
          setSkill(ni);
          skRows[ni].focus();
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          var pi = (i + skTotal - 1) % skTotal;
          setSkill(pi);
          skRows[pi].focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          setSkill(0);
          skRows[0].focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          setSkill(skTotal - 1);
          skRows[skTotal - 1].focus();
        }
      });
    });

    /* Estado inicial sem animação: a altura não pode mudar depois de o browser saltar para uma âncora */
    var skBodies = $$('.sk-row-body', skillsStage);
    skBodies.forEach(function (el) { el.style.transition = 'none'; });
    setSkill(isMobileSkills() ? -1 : 0);
    void skillsStage.offsetHeight;
    skBodies.forEach(function (el) { el.style.transition = ''; });
  }

  /* ------------------------------ Submissão genérica (Formspree + fallback) ------------------------------ */
  function bindForm(form, statusEl, cfg) {
    if (!form || !statusEl) return;
    var btn = $('button[type=submit]', form);
    var submitting = false;

    if (!statusEl.hasAttribute('tabindex')) statusEl.setAttribute('tabindex', '-1');

    // Garante compatibilidade nativa com o honeypot _gotcha do Formspree sem alterar o HTML
    if (!$('[name=_gotcha]', form)) {
      var gotcha = doc.createElement('input');
      gotcha.type = 'text';
      gotcha.name = '_gotcha';
      gotcha.className = 'hp';
      gotcha.tabIndex = -1;
      gotcha.autocomplete = 'off';
      gotcha.setAttribute('aria-hidden', 'true');
      form.insertBefore(gotcha, form.firstChild);
    }

    var setStatus = function (k, cls, focusStatus) {
      statusEl.className = 'status ' + (cls || '');
      statusEl.setAttribute('role', cls === 'err' ? 'alert' : 'status');
      statusEl.setAttribute('aria-live', cls === 'err' ? 'assertive' : 'polite');
      statusEl.textContent = k ? t(k) : '';
      if (focusStatus && k) {
        try { statusEl.focus({ preventScroll: true }); } catch (err) { statusEl.focus(); }
      }
    };

    form.addEventListener('input', function (e) {
      if (e.target && e.target.removeAttribute) e.target.removeAttribute('aria-invalid');
    });
    form.addEventListener('change', function (e) {
      if (e.target && e.target.removeAttribute) e.target.removeAttribute('aria-invalid');
      var group = e.target && e.target.closest ? e.target.closest('[data-multi-group]') : null;
      if (group && $$('input[type=checkbox]:checked', group).length) {
        group.removeAttribute('aria-invalid');
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (submitting) return;

      var hpHoney = $('[name=_honey]', form);
      var hpGotcha = $('[name=_gotcha]', form);
      if ((hpHoney && hpHoney.value) || (hpGotcha && hpGotcha.value)) return;

      $$('input[required], textarea[required]', form).forEach(function (el) {
        if (el.type !== 'checkbox' && el.type !== 'radio' && el.type !== 'file' && !el.value.trim()) {
          el.value = '';
        }
      });

      if (!form.checkValidity()) {
        $$(':invalid', form).forEach(function (el) { el.setAttribute('aria-invalid', 'true'); });
        var firstInvalid = $(':invalid', form);
        if (firstInvalid) firstInvalid.focus();
        form.reportValidity();
        setStatus('a.val', 'err', false);
        return;
      }

      var multi = $('[data-multi-group]', form);
      if (multi && !$$('input[type=checkbox]:checked', multi).length) {
        multi.setAttribute('aria-invalid', 'true');
        setStatus('a.val', 'err', false);
        var first = $('input[type=checkbox]', multi);
        if (first) first.focus();
        return;
      }

      var fd = new FormData(form), data = {};
      fd.forEach(function (v, k) {
        if (k === '_honey' || k === '_gotcha') return;
        if (typeof File !== 'undefined' && v instanceof File) return;
        var val = String(v).trim();
        if (!val) return;
        data[k] = data[k] ? data[k] + ', ' + val : val;
      });
      data.origem = cfg.origin;
      data._subject = cfg.subject(data);
      if (data.email) data._replyto = data.email;
      data.politica_privacidade = 'Aceite';

      if (cfg.endpoint.indexOf('SEU_ID') !== -1) {
        var lines = Object.keys(data).filter(function (k) { return k[0] !== '_'; }).map(function (k) { return k + ': ' + data[k]; });
        setStatus('a.mail', 'ok', false);
        location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(data._subject) + '&body=' + encodeURIComponent(lines.join('\n'));
        return;
      }

      data._gotcha = '';

      submitting = true;
      var label = btn ? (btn.firstElementChild || btn) : null;
      if (btn) {
        btn.disabled = true;
        btn.setAttribute('aria-busy', 'true');
      }
      if (label) label.textContent = t('a.sending');
      setStatus('', '', false);

      var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, 15000) : 0;

      fetch(cfg.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
        signal: controller ? controller.signal : undefined
      })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (payload) {
            if (!r.ok || (payload && payload.errors && payload.errors.length)) {
              throw new Error(String(r.status || 'server'));
            }
            return payload;
          });
        })
        .then(function () {
          form.reset();
          $$('[aria-invalid]', form).forEach(function (el) { el.removeAttribute('aria-invalid'); });
          setStatus(cfg.okKey, 'ok', false);
        })
        .catch(function () {
          setStatus('a.err', 'err', true);
        })
        .then(function () {
          if (timer) clearTimeout(timer);
          submitting = false;
          if (btn) {
            btn.disabled = false;
            btn.removeAttribute('aria-busy');
          }
          if (label) label.textContent = t(cfg.sendKey);
        });
    });
  }

  /* Formulário de orçamento (página principal) */
  bindForm($('#quote-form'), $('#quote-status'), {
    endpoint: FORM_ENDPOINT_ORCAMENTO,
    origin: 'Pedido de orçamento - página principal',
    subject: function (d) { return 'Pedido de orçamento - site: ' + (d.tipo_obra || 'Geral') + ' (' + (d.nome || 'Sem nome') + ')'; },
    okKey: 'c.ok',
    sendKey: 'c.send'
  });

  /* Formulário de candidatura (recrutamento) */
  bindForm($('#apply-form'), $('#apply-status'), {
    endpoint: FORM_ENDPOINT_CANDIDATURA,
    origin: 'Candidatura - recrutamento',
    subject: function (d) { return 'Candidatura - site: ' + (d.especialidade || 'Geral') + ' (' + (d.nome || 'Sem nome') + ')'; },
    okKey: 'a.ok',
    sendKey: 'a.send'
  });

  var yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();
})();
