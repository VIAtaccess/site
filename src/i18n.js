const LANG_KEY = 'taccess-lang';
const SUPPORTED = ['pt', 'en', 'es', 'fr'];

const messages = {
  pt: {
    skip: 'Pular para o conteúdo',
    brandHome: 't-access — página inicial',
    navSolutions: 'Soluções',
    navCredibility: 'Credibilidade',
    navAbout: 'Quem somos',
    navRanking: 'Ranking',
    navContact: 'Contato',
    navMenu: 'Menu',
    navOpen: 'Abrir menu',
    themeDark: 'Escuro',
    themeLight: 'Claro',
    themeToDark: 'Ativar tema escuro',
    themeToLight: 'Ativar tema claro',
    ctaDiag: 'Diagnóstico gratuito',
    langLabel: 'Idioma',
    heroEyebrow: 'Desde 2011 — Pioneiras em acessibilidade digital',
    heroTitleBefore: 'Acessibilidade digital ',
    heroTitleAccent: 'de verdade',
    heroLead:
      'A t-access ajuda empresas e instituições a tornar sites e aplicativos acessíveis para todas as pessoas. Nossos serviços seguem a ABNT NBR 17225 e as WCAG 2.2, com método ACTIVA e selo de acessibilidade.',
    heroCtaPrimary: 'Solicitar diagnóstico gratuito',
    heroCtaSolutions: 'Conhecer soluções',
    heroCtaRanking: 'Ver ranking de acessibilidade',
    metaWcag: 'WCAG 2.2',
    metaNbr: 'ABNT NBR 17225',
    metaActiva: 'Método ACTIVA',
    metaPcd: '230+ PcD capacitadas',
    whyKicker: 'Por que importa',
    whyTitle: 'Acessibilidade é estratégia, não custo',
    whyDesc:
      'Empresas que investem em acessibilidade digital alcançam mais pessoas, cumprem a legislação e constroem uma marca mais forte.',
    why1Title: 'Inclusão real',
    why1Desc:
      'Mais de 18 milhões de brasileiros com deficiência. Acessibilidade amplia seu público e demonstra responsabilidade social.',
    why2Title: 'Conformidade legal',
    why2Desc:
      'A Lei Brasileira de Inclusão (13.146/2015) exige acessibilidade digital. Evite riscos jurídicos e multas.',
    why3Title: 'Melhor SEO e UX',
    why3Desc:
      'Sites acessíveis têm melhor desempenho em buscadores, menor taxa de rejeição e maior conversão.',
    why4Title: 'Mercado global',
    why4Desc:
      'Conformidade com WCAG 2.2 e ABNT NBR 17225 abre portas para mercados e compras que exigem acessibilidade.',
    solKicker: 'Soluções',
    solTitle: 'Como tornamos seu digital acessível',
    solDesc:
      'Do diagnóstico inicial à certificação, acompanhamos cada etapa da jornada — alinhada à ABNT NBR 17225 e às WCAG 2.2, em linguagem clara para gestores e times técnicos.',
    solViaTitle: 'VIA — Verificação Inicial de Acessibilidade',
    solViaDesc:
      'Diagnóstico rápido que identifica as principais barreiras de acessibilidade do seu site ou aplicativo, com relatório executivo de prioridades.',
    solActivaTitle: 'ACTIVA — Auditoria Completa',
    solActivaDesc:
      'Auditoria aprofundada baseada nas diretrizes WCAG 2.2 e na ABNT NBR 17225, combinando testes automatizados, revisão manual por especialistas e testes com tecnologias assistivas.',
    solConsultTitle: 'Consultoria e Capacitação',
    solConsultDesc:
      'Acompanhamento da equipe de desenvolvimento na correção das barreiras. Treinamentos em acessibilidade para designers, devs e gestores.',
    'seal.title': 'Selo ACTIVA-S',
    'seal.desc':
      'Certificação de acessibilidade que atesta a conformidade do seu site ou app com as diretrizes WCAG 2.2 no nível certificado.',
    'seal.levelLabel': 'Nível',
    'seal.a': 'Barreiras críticas eliminadas',
    'seal.aa': 'Padrão recomendado pela legislação',
    'seal.aaa': 'Nível máximo de conformidade',
    'seal.pdf': 'Baixar documento do Selo ACTIVA-S (PDF)',
    levelsLabel: 'Níveis do Selo ACTIVA-S',
    stepsKicker: 'Processo',
    stepsTitle: 'Acessibilidade em 3 passos',
    stepsDesc: 'Um processo claro e estruturado do diagnóstico à certificação.',
    step1Title: 'Diagnóstico',
    step1Desc:
      'Avaliamos seu site ou app e entregamos um relatório com as barreiras de acessibilidade encontradas e as prioridades de correção.',
    step2Title: 'Correção assistida',
    step2Desc:
      'Acompanhamos sua equipe na implementação das melhorias, com consultoria técnica e validação contínua das correções.',
    step3Title: 'Certificação',
    step3Desc:
      'Após a conformidade, emitimos o Selo ACTIVA-S no nível alcançado (A, AA ou AAA), atestando a acessibilidade do seu produto digital.',
    credKicker: 'Credibilidade',
    credTitle: 'Por que a t-access',
    credDesc:
      'Mais de uma década de experiência transformando a acessibilidade digital no Brasil.',
    cred1Title: 'Especialistas dedicadas',
    cred1Desc:
      'Equipe com PhD e mestrado em acessibilidade digital, com mais de 25 anos de experiência combinada em STEM.',
    cred2Title: 'Testes reais',
    cred2Desc:
      'Combinamos testes automatizados com revisão manual e testes com tecnologias assistivas — leitores de tela, navegação por teclado e mais.',
    cred3Title: 'Impacto social',
    cred3Desc:
      'Mais de 230 pessoas com deficiência capacitadas em nossos programas de formação, com mentoria individual por 6 meses.',
    cred4Title: 'Reconhecimento internacional',
    cred4Desc:
      'Palestras em conferências internacionais, finalista do programa Accelerate 2030 da ONU e presença no VivaTech Paris.',
    clientsTitle: 'Quem confia na t-access',
    clientsDesc:
      'Empresas, governos e instituições de ensino que escolheram a t-access para tornar seus produtos digitais acessíveis.',
    academicTitle: 'Produção acadêmica',
    academicBook: 'Livro publicado',
    academicPapers: 'Artigos científicos',
    academicTalks: 'Palestras',
    academicNote:
      'Livro “Teste de Acessibilidade” (Virginia Chalegre) e publicações em Novas Edições Acadêmicas, além de conferências internacionais.',
    awardsTitle: 'Prêmios e reconhecimentos',
    aboutKicker: 'Quem somos',
    aboutTitle: 'Fundadoras e especialistas',
    aboutDesc:
      'Desde 2011 liderando a transformação da acessibilidade digital no Brasil.',
    roleCeo: 'CEO e fundadora',
    roleCto: 'CTO e fundadora',
    bioVc:
      'PhD em Acessibilidade Digital. Autora do livro “Teste de Acessibilidade”. 25 anos de experiência em STEM. Finalista Portuguese Women in Tech — Engineering 2023.',
    bioTk:
      'Mestre em testes de segurança baseados em requisitos. 19 anos de experiência em tecnologia. Especialista em testes de acessibilidade e arquiteta de testes de sistema.',
    faqKicker: 'FAQ',
    faqTitle: 'Perguntas frequentes',
    faqDesc:
      'Tire suas principais dúvidas sobre acessibilidade digital e nossos serviços.',
    faq1q: 'O que é acessibilidade digital?',
    faq1a:
      'Acessibilidade digital significa projetar e desenvolver sites, aplicativos e conteúdos digitais que possam ser utilizados por todas as pessoas, incluindo aquelas com deficiência visual, auditiva, motora ou cognitiva.',
    faq2q: 'A minha empresa é obrigada a ter um site acessível?',
    faq2a:
      'No Brasil, a Lei Brasileira de Inclusão (Lei 13.146/2015) determina que sites de empresas com atuação no território nacional devem ser acessíveis. Além disso, a acessibilidade é uma exigência para órgãos públicos e pode ser cobrada em licitações.',
    faq3q: 'O que é WCAG 2.2?',
    faq3a:
      'WCAG 2.2 (Web Content Accessibility Guidelines) é a versão mais recente das diretrizes internacionais de acessibilidade para conteúdo web, publicadas pelo W3C. Define critérios de sucesso em três níveis: A, AA e AAA.',
    faq4q: 'Como a ABNT NBR 17225 entra nos serviços da t-access?',
    faq4a:
      'A ABNT NBR 17225 é a norma brasileira de acessibilidade para conteúdo web. Usamos seus requisitos, junto com as WCAG 2.2, para orientar auditorias, priorizar correções e apoiar decisões de gestores com evidência técnica clara.',
    faq5q: 'Qual a diferença entre os selos A, AA e AAA?',
    faq5a:
      'O nível A cobre as barreiras mais críticas, o AA é o padrão recomendado para a maioria dos sites (exigido por lei em vários países), e o AAA é o nível mais elevado de conformidade, indicado para públicos específicos.',
    faq6q: 'Quanto tempo leva uma auditoria de acessibilidade?',
    faq6a:
      'Depende do tamanho e complexidade do site ou aplicativo. Em geral, uma auditoria completa leva de 2 a 6 semanas, incluindo testes automatizados, revisão manual e testes com tecnologias assistivas.',
    faq7q: 'Vocês corrigem os problemas encontrados?',
    faq7a:
      'Sim. Além de identificar as barreiras, oferecemos consultoria para correção e podemos acompanhar a equipe de desenvolvimento na implementação das melhorias necessárias.',
    faq8q: 'O que é o Selo ACTIVA-S?',
    faq8a:
      'O Selo ACTIVA-S é a certificação de acessibilidade da t-access, baseada no método ACTIVA. Ele atesta que o seu site ou app passou por auditoria completa e atende aos critérios de conformidade WCAG 2.2 no nível certificado.',
    contactKicker: 'Contato',
    contactTitle: 'Fale conosco',
    contactDesc:
      'Solicite um diagnóstico gratuito ou tire suas dúvidas. Respondemos em até 24 horas úteis.',
    labelName: 'Nome',
    labelEmail: 'E-mail',
    labelCompany: 'Empresa',
    labelMessage: 'Mensagem',
    required: '(obrigatório)',
    phName: 'Seu nome',
    phEmail: 'seu@email.com',
    phCompany: 'Nome da empresa',
    phMessage: 'Como podemos ajudar?',
    formHint: 'Campos marcados como obrigatórios precisam ser preenchidos.',
    formSend: 'Enviar mensagem',
    formSending: 'Enviando mensagem…',
    formSuccess:
      'Mensagem enviada! Obrigada pelo contato. Retornaremos em breve.',
    formError:
      'Não foi possível enviar agora. Tente novamente ou escreva para contato@taccess.com.br.',
    formOffline:
      'Falha de conexão. Verifique sua rede e tente novamente.',
    footerBlurb:
      'Acessibilidade digital para empresas e instituições. Auditoria WCAG 2.2, ABNT NBR 17225, método ACTIVA e selo de acessibilidade.',
    footerNav: 'Navegação',
    footerContact: 'Contato',
    footerPdf: 'Selo ACTIVA-S (PDF)',
    footerCopy:
      '© 2011–2026 t-access. Recife, PE — Brasil. Todos os direitos reservados.',
    vlibras: 'Widget VLibras — tradução em Libras',
  },

  en: {
    skip: 'Skip to content',
    brandHome: 't-access — home page',
    navSolutions: 'Solutions',
    navCredibility: 'Credibility',
    navAbout: 'About us',
    navRanking: 'Ranking',
    navContact: 'Contact',
    navMenu: 'Menu',
    navOpen: 'Open menu',
    themeDark: 'Dark',
    themeLight: 'Light',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    ctaDiag: 'Free assessment',
    langLabel: 'Language',
    heroEyebrow: 'Since 2011 — Pioneers in digital accessibility',
    heroTitleBefore: 'Digital accessibility ',
    heroTitleAccent: 'for real',
    heroLead:
      't-access helps companies and institutions make websites and apps accessible to everyone. Our services follow ABNT NBR 17225 and WCAG 2.2, with the ACTIVA method and an accessibility seal.',
    heroCtaPrimary: 'Request a free assessment',
    heroCtaSolutions: 'Explore solutions',
    heroCtaRanking: 'View accessibility ranking',
    metaWcag: 'WCAG 2.2',
    metaNbr: 'ABNT NBR 17225',
    metaActiva: 'ACTIVA method',
    metaPcd: '230+ people with disabilities trained',
    whyKicker: 'Why it matters',
    whyTitle: 'Accessibility is strategy, not cost',
    whyDesc:
      'Organizations that invest in digital accessibility reach more people, meet legal requirements, and build a stronger brand.',
    why1Title: 'Real inclusion',
    why1Desc:
      'More than 18 million Brazilians live with disabilities. Accessibility expands your audience and shows social responsibility.',
    why2Title: 'Legal compliance',
    why2Desc:
      'Brazil’s Inclusion Law (13.146/2015) requires digital accessibility. Reduce legal risk and avoid fines.',
    why3Title: 'Better SEO and UX',
    why3Desc:
      'Accessible sites perform better in search, lower bounce rates, and improve conversion.',
    why4Title: 'Global markets',
    why4Desc:
      'WCAG 2.2 and ABNT NBR 17225 compliance opens doors to markets and procurement that require accessibility.',
    solKicker: 'Solutions',
    solTitle: 'How we make your digital products accessible',
    solDesc:
      'From initial assessment to certification, we support every step — aligned with ABNT NBR 17225 and WCAG 2.2, in clear language for leaders and technical teams.',
    solViaTitle: 'VIA — Initial Accessibility Check',
    solViaDesc:
      'A fast assessment that identifies the main accessibility barriers on your site or app, with an executive priority report.',
    solActivaTitle: 'ACTIVA — Full Audit',
    solActivaDesc:
      'In-depth audit based on WCAG 2.2 and ABNT NBR 17225, combining automated tests, expert manual review, and assistive technology testing.',
    solConsultTitle: 'Consulting and Training',
    solConsultDesc:
      'Hands-on support for development teams fixing barriers. Accessibility training for designers, developers, and managers.',
    'seal.title': 'ACTIVA-S Seal',
    'seal.desc':
      'Accessibility certification confirming your site or app meets WCAG 2.2 at the certified level.',
    'seal.levelLabel': 'Level',
    'seal.a': 'Critical barriers removed',
    'seal.aa': 'Recommended legal standard',
    'seal.aaa': 'Highest conformance level',
    'seal.pdf': 'Download ACTIVA-S Seal document (PDF)',
    levelsLabel: 'ACTIVA-S Seal levels',
    stepsKicker: 'Process',
    stepsTitle: 'Accessibility in 3 steps',
    stepsDesc: 'A clear path from assessment to certification.',
    step1Title: 'Assessment',
    step1Desc:
      'We evaluate your site or app and deliver a report with accessibility barriers and fix priorities.',
    step2Title: 'Guided remediation',
    step2Desc:
      'We support your team while implementing improvements, with technical consulting and ongoing validation.',
    step3Title: 'Certification',
    step3Desc:
      'After conformance, we issue the ACTIVA-S Seal at the achieved level (A, AA, or AAA).',
    credKicker: 'Credibility',
    credTitle: 'Why t-access',
    credDesc:
      'More than a decade transforming digital accessibility in Brazil.',
    cred1Title: 'Dedicated specialists',
    cred1Desc:
      'A team with a PhD and a master’s in digital accessibility, and over 25 years of combined STEM experience.',
    cred2Title: 'Real-world testing',
    cred2Desc:
      'We combine automated tests with manual review and assistive technology testing — screen readers, keyboard navigation, and more.',
    cred3Title: 'Social impact',
    cred3Desc:
      'More than 230 people with disabilities trained in our programs, with six months of individual mentoring.',
    cred4Title: 'International recognition',
    cred4Desc:
      'Talks at international conferences, UN Accelerate 2030 finalist, and presence at VivaTech Paris.',
    clientsTitle: 'Who trusts t-access',
    clientsDesc:
      'Companies, governments, and education institutions that chose t-access to make their digital products accessible.',
    academicTitle: 'Academic output',
    academicBook: 'Published book',
    academicPapers: 'Scientific papers',
    academicTalks: 'Talks',
    academicNote:
      'Book “Teste de Acessibilidade” (Virginia Chalegre), academic publications, and international conferences.',
    awardsTitle: 'Awards and recognition',
    aboutKicker: 'About us',
    aboutTitle: 'Founders and specialists',
    aboutDesc:
      'Leading digital accessibility transformation in Brazil since 2011.',
    roleCeo: 'CEO and founder',
    roleCto: 'CTO and founder',
    bioVc:
      'PhD in Digital Accessibility. Author of “Teste de Acessibilidade”. 25 years in STEM. Portuguese Women in Tech — Engineering 2023 finalist.',
    bioTk:
      'Master’s in requirements-based security testing. 19 years in technology. Accessibility testing specialist and system test architect.',
    faqKicker: 'FAQ',
    faqTitle: 'Frequently asked questions',
    faqDesc: 'Answers to common questions about digital accessibility and our services.',
    faq1q: 'What is digital accessibility?',
    faq1a:
      'Digital accessibility means designing and building websites, apps, and digital content that everyone can use, including people with visual, hearing, motor, or cognitive disabilities.',
    faq2q: 'Is my company required to have an accessible website?',
    faq2a:
      'In Brazil, the Inclusion Law (13.146/2015) requires websites of companies operating nationally to be accessible. Accessibility is also required for public bodies and may be demanded in tenders.',
    faq3q: 'What is WCAG 2.2?',
    faq3a:
      'WCAG 2.2 (Web Content Accessibility Guidelines) is the latest international web accessibility standard from the W3C, with success criteria at levels A, AA, and AAA.',
    faq4q: 'How does ABNT NBR 17225 fit into t-access services?',
    faq4a:
      'ABNT NBR 17225 is Brazil’s web content accessibility standard. We use it with WCAG 2.2 to guide audits, prioritize fixes, and give decision-makers clear technical evidence.',
    faq5q: 'What is the difference between seals A, AA, and AAA?',
    faq5a:
      'Level A covers the most critical barriers, AA is the recommended standard for most sites (required by law in many countries), and AAA is the highest conformance level for specific audiences.',
    faq6q: 'How long does an accessibility audit take?',
    faq6a:
      'It depends on size and complexity. A full audit usually takes 2 to 6 weeks, including automated tests, manual review, and assistive technology testing.',
    faq7q: 'Do you fix the issues you find?',
    faq7a:
      'Yes. Beyond identifying barriers, we offer remediation consulting and can support your development team through implementation.',
    faq8q: 'What is the ACTIVA-S Seal?',
    faq8a:
      'The ACTIVA-S Seal is t-access certification based on the ACTIVA method. It confirms your site or app completed a full audit and meets WCAG 2.2 at the certified level.',
    contactKicker: 'Contact',
    contactTitle: 'Talk to us',
    contactDesc:
      'Request a free assessment or ask a question. We reply within 24 business hours.',
    labelName: 'Name',
    labelEmail: 'Email',
    labelCompany: 'Company',
    labelMessage: 'Message',
    required: '(required)',
    phName: 'Your name',
    phEmail: 'you@email.com',
    phCompany: 'Company name',
    phMessage: 'How can we help?',
    formHint: 'Fields marked as required must be filled in.',
    formSend: 'Send message',
    formSending: 'Sending message…',
    formSuccess: 'Message sent! Thank you. We will get back to you soon.',
    formError:
      'We could not send it now. Please try again or email contato@taccess.com.br.',
    formOffline: 'Connection failed. Check your network and try again.',
    footerBlurb:
      'Digital accessibility for companies and institutions. WCAG 2.2 audits, ABNT NBR 17225, ACTIVA method, and accessibility seal.',
    footerNav: 'Navigation',
    footerContact: 'Contact',
    footerPdf: 'ACTIVA-S Seal (PDF)',
    footerCopy:
      '© 2011–2026 t-access. Recife, PE — Brazil. All rights reserved.',
    vlibras: 'VLibras widget — Brazilian Sign Language translation',
  },

  es: {
    skip: 'Saltar al contenido',
    brandHome: 't-access — página de inicio',
    navSolutions: 'Soluciones',
    navCredibility: 'Credibilidad',
    navAbout: 'Quiénes somos',
    navRanking: 'Ranking',
    navContact: 'Contacto',
    navMenu: 'Menú',
    navOpen: 'Abrir menú',
    themeDark: 'Oscuro',
    themeLight: 'Claro',
    themeToDark: 'Activar tema oscuro',
    themeToLight: 'Activar tema claro',
    ctaDiag: 'Diagnóstico gratuito',
    langLabel: 'Idioma',
    heroEyebrow: 'Desde 2011 — Pioneras en accesibilidad digital',
    heroTitleBefore: 'Accesibilidad digital ',
    heroTitleAccent: 'de verdad',
    heroLead:
      't-access ayuda a empresas e instituciones a hacer sitios y aplicaciones accesibles para todas las personas. Nuestros servicios siguen la ABNT NBR 17225 y las WCAG 2.2, con el método ACTIVA y sello de accesibilidad.',
    heroCtaPrimary: 'Solicitar diagnóstico gratuito',
    heroCtaSolutions: 'Conocer soluciones',
    heroCtaRanking: 'Ver ranking de accesibilidad',
    metaWcag: 'WCAG 2.2',
    metaNbr: 'ABNT NBR 17225',
    metaActiva: 'Método ACTIVA',
    metaPcd: '230+ PcD capacitadas',
    whyKicker: 'Por qué importa',
    whyTitle: 'La accesibilidad es estrategia, no costo',
    whyDesc:
      'Las organizaciones que invierten en accesibilidad digital llegan a más personas, cumplen la normativa y fortalecen su marca.',
    why1Title: 'Inclusión real',
    why1Desc:
      'Más de 18 millones de brasileños con discapacidad. La accesibilidad amplía su público y demuestra responsabilidad social.',
    why2Title: 'Cumplimiento legal',
    why2Desc:
      'La Ley Brasileña de Inclusión (13.146/2015) exige accesibilidad digital. Evite riesgos jurídicos y multas.',
    why3Title: 'Mejor SEO y UX',
    why3Desc:
      'Los sitios accesibles rinden mejor en buscadores, reducen el rebote y mejoran la conversión.',
    why4Title: 'Mercado global',
    why4Desc:
      'Cumplir WCAG 2.2 y ABNT NBR 17225 abre mercados y compras que exigen accesibilidad.',
    solKicker: 'Soluciones',
    solTitle: 'Cómo hacemos accesible su digital',
    solDesc:
      'Del diagnóstico inicial a la certificación, acompañamos cada etapa — alineada con ABNT NBR 17225 y WCAG 2.2, en lenguaje claro para gestores y equipos técnicos.',
    solViaTitle: 'VIA — Verificación Inicial de Accesibilidad',
    solViaDesc:
      'Diagnóstico rápido que identifica las principales barreras de su sitio o app, con informe ejecutivo de prioridades.',
    solActivaTitle: 'ACTIVA — Auditoría Completa',
    solActivaDesc:
      'Auditoría profunda basada en WCAG 2.2 y ABNT NBR 17225, con pruebas automatizadas, revisión manual experta y tecnologías de apoyo.',
    solConsultTitle: 'Consultoría y Capacitación',
    solConsultDesc:
      'Acompañamiento al equipo de desarrollo en la corrección de barreras. Formación en accesibilidad para diseñadores, desarrolladores y gestores.',
    'seal.title': 'Sello ACTIVA-S',
    'seal.desc':
      'Certificación de accesibilidad que confirma que su sitio o app cumple WCAG 2.2 en el nivel certificado.',
    'seal.levelLabel': 'Nivel',
    'seal.a': 'Barreras críticas eliminadas',
    'seal.aa': 'Estándar recomendado por la legislación',
    'seal.aaa': 'Máximo nivel de conformidad',
    'seal.pdf': 'Descargar documento del Sello ACTIVA-S (PDF)',
    levelsLabel: 'Niveles del Sello ACTIVA-S',
    stepsKicker: 'Proceso',
    stepsTitle: 'Accesibilidad en 3 pasos',
    stepsDesc: 'Un camino claro del diagnóstico a la certificación.',
    step1Title: 'Diagnóstico',
    step1Desc:
      'Evaluamos su sitio o app y entregamos un informe con barreras y prioridades de corrección.',
    step2Title: 'Corrección asistida',
    step2Desc:
      'Acompañamos a su equipo en la implementación, con consultoría técnica y validación continua.',
    step3Title: 'Certificación',
    step3Desc:
      'Tras la conformidad, emitimos el Sello ACTIVA-S en el nivel alcanzado (A, AA o AAA).',
    credKicker: 'Credibilidad',
    credTitle: 'Por qué t-access',
    credDesc:
      'Más de una década transformando la accesibilidad digital en Brasil.',
    cred1Title: 'Especialistas dedicadas',
    cred1Desc:
      'Equipo con doctorado y maestría en accesibilidad digital, con más de 25 años de experiencia combinada en STEM.',
    cred2Title: 'Pruebas reales',
    cred2Desc:
      'Combinamos pruebas automatizadas con revisión manual y tecnologías de apoyo: lectores de pantalla, teclado y más.',
    cred3Title: 'Impacto social',
    cred3Desc:
      'Más de 230 personas con discapacidad formadas en nuestros programas, con mentoría individual durante 6 meses.',
    cred4Title: 'Reconocimiento internacional',
    cred4Desc:
      'Conferencias internacionales, finalista de Accelerate 2030 de la ONU y presencia en VivaTech París.',
    clientsTitle: 'Quién confía en t-access',
    clientsDesc:
      'Empresas, gobiernos e instituciones educativas que eligieron t-access para hacer accesibles sus productos digitales.',
    academicTitle: 'Producción académica',
    academicBook: 'Libro publicado',
    academicPapers: 'Artículos científicos',
    academicTalks: 'Charlas',
    academicNote:
      'Libro “Teste de Acessibilidade” (Virginia Chalegre), publicaciones académicas y conferencias internacionales.',
    awardsTitle: 'Premios y reconocimientos',
    aboutKicker: 'Quiénes somos',
    aboutTitle: 'Fundadoras y especialistas',
    aboutDesc:
      'Desde 2011 liderando la transformación de la accesibilidad digital en Brasil.',
    roleCeo: 'CEO y fundadora',
    roleCto: 'CTO y fundadora',
    bioVc:
      'Doctora en Accesibilidad Digital. Autora de “Teste de Acessibilidad”. 25 años en STEM. Finalista Portuguese Women in Tech — Engineering 2023.',
    bioTk:
      'Máster en pruebas de seguridad basadas en requisitos. 19 años en tecnología. Especialista en pruebas de accesibilidad y arquitecta de pruebas de sistema.',
    faqKicker: 'FAQ',
    faqTitle: 'Preguntas frecuentes',
    faqDesc:
      'Resuelva sus principales dudas sobre accesibilidad digital y nuestros servicios.',
    faq1q: '¿Qué es la accesibilidad digital?',
    faq1a:
      'Significa diseñar y desarrollar sitios, aplicaciones y contenidos digitales que todas las personas puedan usar, incluidas aquellas con discapacidad visual, auditiva, motora o cognitiva.',
    faq2q: '¿Mi empresa está obligada a tener un sitio accesible?',
    faq2a:
      'En Brasil, la Ley de Inclusión (13.146/2015) exige que los sitios de empresas con actuación nacional sean accesibles. También es exigencia para organismos públicos y puede pedirse en licitaciones.',
    faq3q: '¿Qué es WCAG 2.2?',
    faq3a:
      'WCAG 2.2 son las directrices internacionales más recientes de accesibilidad web del W3C, con criterios en niveles A, AA y AAA.',
    faq4q: '¿Cómo entra la ABNT NBR 17225 en los servicios de t-access?',
    faq4a:
      'La ABNT NBR 17225 es la norma brasileña de accesibilidad para contenido web. La usamos junto con WCAG 2.2 para orientar auditorías, priorizar correcciones y apoyar decisiones con evidencia técnica clara.',
    faq5q: '¿Cuál es la diferencia entre los sellos A, AA y AAA?',
    faq5a:
      'El nivel A cubre las barreras más críticas, el AA es el estándar recomendado para la mayoría de sitios, y el AAA es el nivel más alto, indicado para públicos específicos.',
    faq6q: '¿Cuánto dura una auditoría de accesibilidad?',
    faq6a:
      'Depende del tamaño y la complejidad. En general, una auditoría completa lleva de 2 a 6 semanas.',
    faq7q: '¿Corrigen los problemas encontrados?',
    faq7a:
      'Sí. Además de identificar barreras, ofrecemos consultoría de corrección y podemos acompañar al equipo de desarrollo.',
    faq8q: '¿Qué es el Sello ACTIVA-S?',
    faq8a:
      'Es la certificación de accesibilidad de t-access, basada en el método ACTIVA. Confirma que su sitio o app pasó por auditoría completa y cumple WCAG 2.2 en el nivel certificado.',
    contactKicker: 'Contacto',
    contactTitle: 'Hable con nosotros',
    contactDesc:
      'Solicite un diagnóstico gratuito o consulte sus dudas. Respondemos en hasta 24 horas hábiles.',
    labelName: 'Nombre',
    labelEmail: 'Correo',
    labelCompany: 'Empresa',
    labelMessage: 'Mensaje',
    required: '(obligatorio)',
    phName: 'Su nombre',
    phEmail: 'su@email.com',
    phCompany: 'Nombre de la empresa',
    phMessage: '¿Cómo podemos ayudar?',
    formHint: 'Los campos marcados como obligatorios deben completarse.',
    formSend: 'Enviar mensaje',
    formSending: 'Enviando mensaje…',
    formSuccess: '¡Mensaje enviado! Gracias. Responderemos pronto.',
    formError:
      'No fue posible enviar ahora. Intente de nuevo o escriba a contato@taccess.com.br.',
    formOffline: 'Fallo de conexión. Compruebe su red e intente de nuevo.',
    footerBlurb:
      'Accesibilidad digital para empresas e instituciones. Auditoría WCAG 2.2, ABNT NBR 17225, método ACTIVA y sello de accesibilidad.',
    footerNav: 'Navegación',
    footerContact: 'Contacto',
    footerPdf: 'Sello ACTIVA-S (PDF)',
    footerCopy:
      '© 2011–2026 t-access. Recife, PE — Brasil. Todos los derechos reservados.',
    vlibras: 'Widget VLibras — traducción en lengua de señas brasileña',
  },

  fr: {
    skip: 'Aller au contenu',
    brandHome: 't-access — page d’accueil',
    navSolutions: 'Solutions',
    navCredibility: 'Crédibilité',
    navAbout: 'Qui sommes-nous',
    navRanking: 'Classement',
    navContact: 'Contact',
    navMenu: 'Menu',
    navOpen: 'Ouvrir le menu',
    themeDark: 'Sombre',
    themeLight: 'Clair',
    themeToDark: 'Activer le thème sombre',
    themeToLight: 'Activer le thème clair',
    ctaDiag: 'Diagnostic gratuit',
    langLabel: 'Langue',
    heroEyebrow: 'Depuis 2011 — Pionnières de l’accessibilité numérique',
    heroTitleBefore: 'Accessibilité numérique ',
    heroTitleAccent: 'pour de vrai',
    heroLead:
      't-access aide les entreprises et institutions à rendre sites et applications accessibles à toutes les personnes. Nos services suivent l’ABNT NBR 17225 et les WCAG 2.2, avec la méthode ACTIVA et un sceau d’accessibilité.',
    heroCtaPrimary: 'Demander un diagnostic gratuit',
    heroCtaSolutions: 'Découvrir les solutions',
    heroCtaRanking: 'Voir le classement d’accessibilité',
    metaWcag: 'WCAG 2.2',
    metaNbr: 'ABNT NBR 17225',
    metaActiva: 'Méthode ACTIVA',
    metaPcd: '230+ personnes handicapées formées',
    whyKicker: 'Pourquoi c’est important',
    whyTitle: 'L’accessibilité est une stratégie, pas un coût',
    whyDesc:
      'Les organisations qui investissent dans l’accessibilité numérique touchent plus de personnes, respectent la réglementation et renforcent leur marque.',
    why1Title: 'Inclusion réelle',
    why1Desc:
      'Plus de 18 millions de Brésiliens en situation de handicap. L’accessibilité élargit votre public et montre votre responsabilité sociale.',
    why2Title: 'Conformité légale',
    why2Desc:
      'La loi brésilienne d’inclusion (13.146/2015) exige l’accessibilité numérique. Réduisez les risques juridiques et les amendes.',
    why3Title: 'Meilleur SEO et UX',
    why3Desc:
      'Les sites accessibles performent mieux dans les moteurs de recherche, réduisent le rebond et améliorent la conversion.',
    why4Title: 'Marché mondial',
    why4Desc:
      'La conformité WCAG 2.2 et ABNT NBR 17225 ouvre des marchés et des achats exigeant l’accessibilité.',
    solKicker: 'Solutions',
    solTitle: 'Comment nous rendons votre numérique accessible',
    solDesc:
      'Du diagnostic initial à la certification, nous accompagnons chaque étape — alignée sur ABNT NBR 17225 et WCAG 2.2, dans un langage clair pour dirigeants et équipes techniques.',
    solViaTitle: 'VIA — Vérification initiale d’accessibilité',
    solViaDesc:
      'Diagnostic rapide identifiant les principales barrières de votre site ou application, avec un rapport exécutif de priorités.',
    solActivaTitle: 'ACTIVA — Audit complet',
    solActivaDesc:
      'Audit approfondi basé sur WCAG 2.2 et ABNT NBR 17225, combinant tests automatisés, revue manuelle experte et technologies d’assistance.',
    solConsultTitle: 'Conseil et formation',
    solConsultDesc:
      'Accompagnement des équipes de développement pour corriger les barrières. Formations accessibilité pour designers, développeurs et managers.',
    'seal.title': 'Sceau ACTIVA-S',
    'seal.desc':
      'Certification d’accessibilité attestant que votre site ou application répond aux WCAG 2.2 au niveau certifié.',
    'seal.levelLabel': 'Niveau',
    'seal.a': 'Barrières critiques éliminées',
    'seal.aa': 'Standard recommandé par la législation',
    'seal.aaa': 'Niveau maximal de conformité',
    'seal.pdf': 'Télécharger le document du sceau ACTIVA-S (PDF)',
    levelsLabel: 'Niveaux du sceau ACTIVA-S',
    stepsKicker: 'Processus',
    stepsTitle: 'L’accessibilité en 3 étapes',
    stepsDesc: 'Un parcours clair du diagnostic à la certification.',
    step1Title: 'Diagnostic',
    step1Desc:
      'Nous évaluons votre site ou application et livrons un rapport avec les barrières et les priorités de correction.',
    step2Title: 'Correction assistée',
    step2Desc:
      'Nous accompagnons votre équipe dans la mise en œuvre, avec conseil technique et validation continue.',
    step3Title: 'Certification',
    step3Desc:
      'Après conformité, nous délivrons le sceau ACTIVA-S au niveau atteint (A, AA ou AAA).',
    credKicker: 'Crédibilité',
    credTitle: 'Pourquoi t-access',
    credDesc:
      'Plus d’une décennie à transformer l’accessibilité numérique au Brésil.',
    cred1Title: 'Spécialistes dédiées',
    cred1Desc:
      'Équipe avec doctorat et master en accessibilité numérique, et plus de 25 ans d’expérience STEM combinée.',
    cred2Title: 'Tests réels',
    cred2Desc:
      'Nous combinons tests automatisés, revue manuelle et technologies d’assistance — lecteurs d’écran, clavier, etc.',
    cred3Title: 'Impact social',
    cred3Desc:
      'Plus de 230 personnes handicapées formées dans nos programmes, avec mentorat individuel pendant 6 mois.',
    cred4Title: 'Reconnaissance internationale',
    cred4Desc:
      'Conférences internationales, finaliste Accelerate 2030 de l’ONU et présence au VivaTech Paris.',
    clientsTitle: 'Qui fait confiance à t-access',
    clientsDesc:
      'Entreprises, gouvernements et institutions éducatives qui ont choisi t-access pour rendre leurs produits numériques accessibles.',
    academicTitle: 'Production académique',
    academicBook: 'Livre publié',
    academicPapers: 'Articles scientifiques',
    academicTalks: 'Conférences',
    academicNote:
      'Livre « Teste de Acessibilidade » (Virginia Chalegre), publications académiques et conférences internationales.',
    awardsTitle: 'Prix et distinctions',
    aboutKicker: 'Qui sommes-nous',
    aboutTitle: 'Fondatrices et spécialistes',
    aboutDesc:
      'Depuis 2011 à la tête de la transformation de l’accessibilité numérique au Brésil.',
    roleCeo: 'PDG et fondatrice',
    roleCto: 'CTO et fondatrice',
    bioVc:
      'Docteure en accessibilité numérique. Auteure de « Teste de Acessibilidade ». 25 ans en STEM. Finaliste Portuguese Women in Tech — Engineering 2023.',
    bioTk:
      'Master en tests de sécurité basés sur les exigences. 19 ans en technologie. Spécialiste des tests d’accessibilité et architecte de tests système.',
    faqKicker: 'FAQ',
    faqTitle: 'Questions fréquentes',
    faqDesc:
      'Réponses aux principales questions sur l’accessibilité numérique et nos services.',
    faq1q: 'Qu’est-ce que l’accessibilité numérique ?',
    faq1a:
      'C’est concevoir et développer des sites, applications et contenus utilisables par toutes les personnes, y compris celles en situation de handicap visuel, auditif, moteur ou cognitif.',
    faq2q: 'Mon entreprise doit-elle avoir un site accessible ?',
    faq2a:
      'Au Brésil, la loi d’inclusion (13.146/2015) exige que les sites d’entreprises opérant sur le territoire soient accessibles. C’est aussi une exigence pour le secteur public et peut être demandée dans les appels d’offres.',
    faq3q: 'Qu’est-ce que WCAG 2.2 ?',
    faq3a:
      'WCAG 2.2 est la dernière version des lignes directrices internationales d’accessibilité web du W3C, avec des critères aux niveaux A, AA et AAA.',
    faq4q: 'Comment l’ABNT NBR 17225 s’inscrit-elle dans les services t-access ?',
    faq4a:
      'L’ABNT NBR 17225 est la norme brésilienne d’accessibilité du contenu web. Nous l’utilisons avec les WCAG 2.2 pour guider les audits, prioriser les corrections et éclairer les décisions avec des preuves techniques.',
    faq5q: 'Quelle différence entre les sceaux A, AA et AAA ?',
    faq5a:
      'Le niveau A couvre les barrières les plus critiques, AA est le standard recommandé pour la plupart des sites, et AAA est le niveau le plus élevé pour des publics spécifiques.',
    faq6q: 'Combien de temps dure un audit d’accessibilité ?',
    faq6a:
      'Cela dépend de la taille et de la complexité. En général, un audit complet prend de 2 à 6 semaines.',
    faq7q: 'Corrigez-vous les problèmes trouvés ?',
    faq7a:
      'Oui. Au-delà de l’identification des barrières, nous proposons du conseil de correction et pouvons accompagner l’équipe de développement.',
    faq8q: 'Qu’est-ce que le sceau ACTIVA-S ?',
    faq8a:
      'C’est la certification d’accessibilité de t-access, basée sur la méthode ACTIVA. Elle atteste qu’un audit complet a été réalisé et que le niveau WCAG 2.2 certifié est atteint.',
    contactKicker: 'Contact',
    contactTitle: 'Contactez-nous',
    contactDesc:
      'Demandez un diagnostic gratuit ou posez vos questions. Réponse sous 24 heures ouvrées.',
    labelName: 'Nom',
    labelEmail: 'E-mail',
    labelCompany: 'Entreprise',
    labelMessage: 'Message',
    required: '(obligatoire)',
    phName: 'Votre nom',
    phEmail: 'vous@email.com',
    phCompany: 'Nom de l’entreprise',
    phMessage: 'Comment pouvons-nous aider ?',
    formHint: 'Les champs obligatoires doivent être renseignés.',
    formSend: 'Envoyer le message',
    formSending: 'Envoi du message…',
    formSuccess: 'Message envoyé ! Merci. Nous vous répondrons bientôt.',
    formError:
      'Impossible d’envoyer maintenant. Réessayez ou écrivez à contato@taccess.com.br.',
    formOffline: 'Échec de connexion. Vérifiez votre réseau et réessayez.',
    footerBlurb:
      'Accessibilité numérique pour entreprises et institutions. Audits WCAG 2.2, ABNT NBR 17225, méthode ACTIVA et sceau d’accessibilité.',
    footerNav: 'Navigation',
    footerContact: 'Contact',
    footerPdf: 'Sceau ACTIVA-S (PDF)',
    footerCopy:
      '© 2011–2026 t-access. Recife, PE — Brésil. Tous droits réservés.',
    vlibras: 'Widget VLibras — traduction en langue des signes brésilienne',
  },
};

const htmlLang = { pt: 'pt-BR', en: 'en', es: 'es', fr: 'fr' };

function t(lang, key) {
  return messages[lang]?.[key] ?? messages.pt[key] ?? key;
}

function applyTranslations(lang) {
  const dict = messages[lang] || messages.pt;
  document.documentElement.lang = htmlLang[lang] || 'pt-BR';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!key || dict[key] == null) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = dict[key];
      return;
    }
    el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (key && dict[key] != null) el.setAttribute('aria-label', dict[key]);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key && dict[key] != null) el.setAttribute('placeholder', dict[key]);
  });

  // Theme button labels depend on current theme
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.textContent = dark ? dict.themeLight : dict.themeDark;
    themeBtn.setAttribute(
      'aria-label',
      dark ? dict.themeToLight : dict.themeToDark,
    );
  }

  document.querySelectorAll('.lang-switch button').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  window.__taccessI18n = { lang, t: (key) => t(lang, key) };
  document.dispatchEvent(new CustomEvent('taccess:langchange', { detail: { lang } }));
}

export function initI18n() {
  const stored = localStorage.getItem(LANG_KEY);
  const lang = SUPPORTED.includes(stored) ? stored : 'pt';
  applyTranslations(lang);

  const group = document.getElementById('lang-switch');
  if (!group) return;

  group.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-lang]');
    if (!btn) return;
    const next = btn.dataset.lang;
    if (!SUPPORTED.includes(next)) return;
    localStorage.setItem(LANG_KEY, next);
    applyTranslations(next);
  });
}

export { t, messages, LANG_KEY };
