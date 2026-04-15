export const WHATSAPP_NUMBER = '5541985052040'
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20odontol%C3%B3gica%20domiciliar.`
export const PHONE = '(41) 98505-2040'
export const EMAIL = 'contato@pacinidental.com.br'
export const ADDRESS = 'Curitiba e Região Metropolitana — PR'

export const NAV_LINKS = [
  { label: 'Início', href: '/' },
  { label: 'Sobre', href: '/sobre' },
  {
    label: 'Home Care',
    href: '/home-care',
    sub: [
      { label: 'Pacientes idosos', href: '/home-care/idosos' },
      { label: 'Pacientes especiais', href: '/home-care/especiais' },
      { label: 'Clínicas de repouso', href: '/home-care/clinicas' },
      { label: 'Odontologia hospitalar', href: '/home-care/hospitalar' },
    ],
  },
  { label: 'Serviços', href: '/servicos' },
  { label: 'Contato', href: '/contato' },
]

export const IDENTIFICATION_ICONS = [
  { id: 'idoso', label: 'Idosos' },
  { id: 'acamado', label: 'Acamados' },
  { id: 'cadeirante', label: 'Cadeirantes' },
  { id: 'down', label: 'Síndrome de Down' },
  { id: 'autismo', label: 'Autismo' },
  { id: 'pcd', label: 'PCD' },
  { id: 'gestante', label: 'Gestantes' },
]

export const HOME_CARE_DATA = {
  idosos: {
    title: 'Pacientes idosos',
    subtitle: 'Odontologia domiciliar para quem tem dificuldade de locomoção',
    description: 'Próteses folgadas, dentes faltando, dor ao mastigar. Quando o idoso não consegue se alimentar direito, a saúde inteira é afetada. O estômago passa a fazer o trabalho dos dentes — gera azia, má digestão, perda de peso.',
    details: [
      'Adaptação e conserto de próteses no domicílio',
      'Tratamento de cáries e infecções sem deslocamento',
      'Orientação de higiene bucal para cuidadores',
      'Prevenção de pneumonia aspirativa por higiene oral',
      'Atendimento no leito quando necessário',
    ],
    conditions: 'Alzheimer, Parkinson, AVC, pós-cirúrgico, mobilidade reduzida, fragilidade senil.',
  },
  especiais: {
    title: 'Pacientes especiais',
    subtitle: 'Quem precisa de mais calma, mais tempo e mais paciência',
    description: 'Pacientes com condições neurológicas — congênitas ou adquiridas — precisam de um dentista que entenda o ritmo deles. O ambiente do consultório tradicional gera ansiedade, agitação e, na maioria das vezes, o tratamento nem acontece.',
    details: [
      'Atendimento no ambiente familiar, onde o paciente se sente seguro',
      'Tempo de consulta sem pressa — o ritmo é do paciente',
      'Experiência com Síndrome de Down, TEA, paralisia cerebral',
      'Pacientes com Esclerose Múltipla, ELA, sequelas de TCE',
      'Sedação consciente quando indicada',
    ],
    conditions: 'Síndrome de Down, TEA (autismo), paralisia cerebral, ELA, esclerose múltipla, AVC, Parkinson, deficiências neurológicas, odontofobia severa.',
  },
  clinicas: {
    title: 'Clínicas de repouso',
    subtitle: 'Atendimento odontológico para ILPIs e casas de repouso',
    description: 'A maioria das instituições de longa permanência não tem suporte odontológico. Transportar o idoso até um consultório é desgastante, caro e, em muitos casos, inviável. O Dr. Hélcio leva o consultório até a instituição.',
    details: [
      'Avaliação de todos os residentes com relatório individual',
      'Cronograma de atendimento periódico',
      'Orientação de higiene bucal para equipe de enfermagem',
      'Emergências odontológicas sem necessidade de transporte',
      'Documentação completa para prontuário da instituição',
    ],
    conditions: 'Casas de repouso, ILPIs, clínicas geriátricas, residenciais terapêuticos.',
  },
  hospitalar: {
    title: 'Odontologia hospitalar',
    subtitle: 'Saúde bucal do paciente internado ou em cuidados paliativos',
    description: 'Paciente internado com dor de dente não tem como esperar a alta. E a saúde bucal impacta diretamente a recuperação — sem mastigação adequada, a nutrição fica comprometida. Proteínas, fibras, alimentos sólidos deixam de fazer parte da dieta.',
    details: [
      'Atendimento odontológico no leito hospitalar',
      'Suporte a pacientes em cuidados paliativos',
      'Trabalho integrado com equipe médica do hospital',
      'Prevenção de infecções oportunistas na cavidade oral',
      'Adequação bucal pré-cirúrgica quando solicitada',
    ],
    conditions: 'Pacientes internados, UTI, cuidados paliativos, pré e pós-operatório, quimioterapia e radioterapia.',
  },
}

export const SERVICOS_DATA = [
  {
    title: 'Cirurgias',
    desc: 'Extrações simples e complexas, cirurgias de tecido mole, remoção de lesões. Realizadas com anestesia local e biossegurança completa no domicílio.',
  },
  {
    title: 'Próteses dentárias',
    desc: 'Próteses totais, parciais, removíveis. Moldagem, ajuste e conserto feitos em casa — o paciente não precisa sair.',
  },
  {
    title: 'Periodontia',
    desc: 'Tratamento de gengivas inflamadas, raspagem, controle de doença periodontal. Fundamental para idosos e pacientes com diabetes.',
  },
  {
    title: 'Endodontia',
    desc: 'Tratamento de canal com equipamento portátil. Remove a infecção, elimina a dor e preserva o dente.',
  },
  {
    title: 'Prevenção',
    desc: 'Limpeza profissional, aplicação de flúor, orientação de higiene. A prevenção evita que problemas pequenos virem urgências.',
  },
  {
    title: 'Diagnósticos',
    desc: 'Avaliação clínica completa no domicílio. Identificação de cáries, lesões, problemas periodontais e necessidade de tratamento.',
  },
  {
    title: 'Dentística',
    desc: 'Restaurações estéticas, tratamento de cáries, reconstrução de dentes fraturados. Mesmo padrão do consultório, na casa do paciente.',
  },
]

export const FAQ_DATA = [
  {
    q: 'Quais procedimentos podem ser feitos em casa?',
    a: 'Praticamente todos. Limpeza, restaurações, extrações, próteses, tratamento de canal, raspagem periodontal. Os equipamentos portáteis têm a mesma capacidade de um consultório fixo.',
  },
  {
    q: 'É seguro como em consultório?',
    a: 'Sim. Todo material é esterilizado em autoclave. Usamos EPIs completos e materiais descartáveis. O protocolo de biossegurança é o mesmo exigido pelo CRO.',
  },
  {
    q: 'Qual a região de atendimento?',
    a: 'Curitiba e região metropolitana — Colombo, São José dos Pinhais, Araucária, Campo Largo, Almirante Tamandaré e Pinhais.',
  },
  {
    q: 'E se o paciente for agitado ou não colaborar?',
    a: 'O Dr. Hélcio tem experiência com pacientes que precisam de mais tempo e paciência. O atendimento acontece no ritmo do paciente, no ambiente onde ele se sente seguro. Quando necessário, há opção de sedação consciente.',
  },
  {
    q: 'Atendem convênio?',
    a: 'O atendimento é particular. Emitimos nota fiscal e recibo para reembolso, caso seu plano tenha essa opção.',
  },
  {
    q: 'Quanto custa o atendimento domiciliar?',
    a: 'O valor varia conforme o procedimento e a região. A avaliação inicial define o que precisa ser feito e o investimento envolvido. Entre em contato para saber mais.',
  },
  {
    q: 'Preciso preparar algo em casa?',
    a: 'Só precisamos de um espaço com boa iluminação, uma mesa e uma tomada. Levamos toda a estrutura — cadeira portátil, compressor, instrumentos, materiais.',
  },
]

export const DEPOIMENTOS = [
  {
    nome: 'Mariana C.',
    relacao: 'Filha de paciente',
    texto: 'Meu pai tem 84 anos e não conseguia mais ir ao dentista. A prótese estava machucando, ele mal comia. O Dr. Hélcio veio em casa, resolveu em duas visitas. Meu pai voltou a comer carne.',
  },
  {
    nome: 'Roberto S.',
    relacao: 'Filho de paciente',
    texto: 'Minha mãe tem Alzheimer e qualquer mudança de ambiente deixa ela muito agitada. No consultório era impossível. Em casa, com o Dr. Hélcio, ela ficou calma. Ele teve toda a paciência que outros dentistas não tiveram.',
  },
  {
    nome: 'Fernanda L.',
    relacao: 'Gestora de ILPI',
    texto: 'Tínhamos 12 residentes sem acompanhamento odontológico porque nenhum dentista aceitava vir até aqui. O Dr. Hélcio montou um cronograma mensal. A diferença na qualidade de vida dos idosos foi visível em semanas.',
  },
]
