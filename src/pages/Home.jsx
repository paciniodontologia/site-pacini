import { useState } from 'react'
import { Link } from 'react-router-dom'
import { WHATSAPP_LINK, IDENTIFICATION_ICONS, HOME_CARE_DATA, FAQ_DATA, DEPOIMENTOS } from '../data'

const ICON_PATHS = {
  idoso: 'M12 2a4 4 0 100 8 4 4 0 000-8zm-2 10c-3.3 0-6 2.7-6 6v2h16v-2c0-3.3-2.7-6-6-6h-4z',
  acamado: 'M2 18h20v2H2v-2zm2-4h16v2H4v-2zM6 8c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2v4H6V8zm5-6a2 2 0 110 4 2 2 0 010-4z',
  cadeirante: 'M12 2a3 3 0 100 6 3 3 0 000-6zM9 10a4 4 0 00-4 4c0 2.2 1.8 4 4 4 .7 0 1.4-.2 2-.5M15 22l2-6h3l-3 6h-2zm-4-4a5 5 0 110-10 5 5 0 010 10z',
  down: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
  autismo: 'M21 3H3v18h18V3zm-2 16H5V5h14v14zm-4-6l-4 4-2-2-4 4h12l-2-6z',
  pcd: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 4a2 2 0 110 4 2 2 0 010-4zm2 12h-2v-1c-2.2 0-4-1.8-4-4h2c0 1.1.9 2 2 2h2c1.1 0 2-.9 2-2s-.9-2-2-2h-2c-2.2 0-4-1.8-4-4s1.8-4 4-4v-1h2v1c2.2 0 4 1.8 4 4h-2c0-1.1-.9-2-2-2z',
  gestante: 'M12 2a3 3 0 100 6 3 3 0 000-6zm3 8h-6a3 3 0 00-3 3v2c0 .6.2 1.1.5 1.5C7.8 19 10 22 12 22s4.2-3 5.5-5.5c.3-.4.5-.9.5-1.5v-2a3 3 0 00-3-3z',
}

function IconBadge({ id, label }) {
  return (
    <div className="flex flex-col items-center gap-2 group">
      <div className="w-14 h-14 rounded-2xl bg-gold-50 border border-gold-100 flex items-center justify-center group-hover:bg-gold-100 group-hover:border-gold-200 transition-all duration-300">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D4A94D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d={ICON_PATHS[id] || ICON_PATHS.idoso} />
        </svg>
      </div>
      <span className="text-xs text-warm-500 font-body text-center leading-tight">{label}</span>
    </div>
  )
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-warm-100">
      <button onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center py-5 text-left gap-4">
        <span className="font-display font-medium text-warm-800 text-sm md:text-base">{q}</span>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#B8B3A6" strokeWidth="1.5"
          className={`shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>
          <line x1="10" y1="4" x2="10" y2="16" /><line x1="4" y1="10" x2="16" y2="10" />
        </svg>
      </button>
      {open && <p className="pb-5 text-sm text-warm-500 leading-relaxed pr-8">{a}</p>}
    </div>
  )
}

export default function Home() {
  const [activeTab, setActiveTab] = useState('idosos')
  const tabData = HOME_CARE_DATA[activeTab]
  const tabs = [
    { key: 'idosos', label: 'Pacientes idosos' },
    { key: 'especiais', label: 'Pacientes especiais' },
    { key: 'clinicas', label: 'Clínicas de repouso' },
    { key: 'hospitalar', label: 'Odontologia hospitalar' },
  ]

  return (
    <>
      {/* 01 — HERO */}
      <section className="pt-28 pb-20 md:pt-36 md:pb-28 px-5 md:px-8 bg-warm-50">
        <div className="container-site">
          <div className="max-w-3xl">
            <p className="label-small mb-4">Odontologia domiciliar em Curitiba</p>
            <h1 className="font-display font-semibold text-3xl md:text-5xl lg:text-6xl text-warm-900 leading-tight tracking-tight text-balance">
              O dentista vai até<br />
              quem não pode ir<br />
              ao consultório<span className="text-gold-400">.</span>
            </h1>
            <p className="mt-6 text-warm-500 text-lg md:text-xl font-body max-w-xl leading-relaxed">
              Atendimento odontológico na casa do paciente — para idosos, acamados
              e pessoas que precisam de mais calma, tempo e paciência.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-gold">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Agendar avaliação
              </a>
              <Link to="/sobre" className="btn-outline">Conhecer o Dr. Hélcio</Link>
            </div>
          </div>
          <div className="mt-14 flex flex-wrap gap-5 md:gap-8">
            {IDENTIFICATION_ICONS.map((icon) => (
              <IconBadge key={icon.id} {...icon} />
            ))}
          </div>
        </div>
      </section>

      {/* 02 — PROBLEMA / IDENTIFICAÇÃO */}
      <section className="section-padding bg-white">
        <div className="container-site max-w-4xl">
          <p className="label-small mb-4">Você se reconhece?</p>
          <h2 className="font-display font-semibold text-2xl md:text-3xl text-warm-900 leading-tight">
            Quando levar ao consultório deixou de ser uma opção
          </h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'O desgaste do transporte',
                text: 'Tirar o idoso de casa, colocar no carro, enfrentar sala de espera, cadeira do dentista. Quando voltam, estão exaustos. E o tratamento mal começou.',
              },
              {
                title: 'A recusa do consultório',
                text: 'O paciente fica agitado, não abre a boca, chora, se debate. O dentista pede pra voltar outro dia. Outro dia que nunca chega.',
              },
              {
                title: 'A dor que ninguém resolve',
                text: 'Prótese machucando, cárie avançando, gengiva sangrando. O familiar vê o sofrimento e não encontra quem aceite ir até o paciente.',
              },
            ].map((card, i) => (
              <div key={i} className="bg-warm-50 rounded-2xl p-6 border border-warm-100">
                <h3 className="font-display font-medium text-warm-800 mb-3">{card.title}</h3>
                <p className="text-sm text-warm-500 leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — MECANISMO ÚNICO */}
      <section className="section-padding bg-warm-50">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div>
              <p className="label-small mb-4">O que muda com a Pacini</p>
              <h2 className="font-display font-semibold text-2xl md:text-3xl text-warm-900 leading-tight">
                O consultório vai até o paciente. Com tudo que um consultório fixo tem.
              </h2>
              <p className="mt-6 text-warm-500 leading-relaxed">
                O Dr. Hélcio leva equipamentos portáteis completos — compressor, instrumentos, autoclave, raio-X — direto
                para a casa, hospital ou clínica de repouso. O atendimento acontece no ritmo do paciente, sem pressa de agenda.
              </p>
              <p className="mt-4 text-warm-500 leading-relaxed">
                A diferença não é só o local. É a forma: tempo de consulta sem limite fixo, experiência com pacientes
                que outros dentistas recusam, integração com a equipe médica que já acompanha o paciente.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-warm-100 shadow-sm">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { n: 'Equipamento completo', d: 'Mesma capacidade de um consultório fixo' },
                  { n: 'Material esterilizado', d: 'Autoclave + descartáveis em cada atendimento' },
                  { n: 'Sem limite de tempo', d: 'O ritmo é do paciente, não da agenda' },
                  { n: 'Atende quem outros recusam', d: 'Down, autismo, Alzheimer, acamados' },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <span className="text-3xl font-display font-light text-gold-300">0{i + 1}</span>
                    <span className="font-display font-medium text-warm-800 text-sm">{item.n}</span>
                    <span className="text-xs text-warm-400 leading-relaxed">{item.d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — QUEM ATENDEMOS (ABAS) */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <p className="label-small mb-4">Quem atendemos</p>
          <h2 className="font-display font-semibold text-2xl md:text-3xl text-warm-900 leading-tight max-w-2xl">
            Odontologia domiciliar para diferentes necessidades
          </h2>
          <div className="mt-10 flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2.5 rounded-full text-sm font-display font-medium transition-all duration-300 ${
                  activeTab === tab.key
                    ? 'bg-gold-400 text-white shadow-sm'
                    : 'bg-warm-100 text-warm-600 hover:bg-warm-200'
                }`}>
                {tab.label}
              </button>
            ))}
          </div>
          <div className="mt-8 grid md:grid-cols-2 gap-8 items-start">
            <div>
              <h3 className="font-display font-semibold text-xl text-warm-900 mb-2">{tabData.title}</h3>
              <p className="text-sm text-gold-500 font-display mb-4">{tabData.subtitle}</p>
              <p className="text-warm-500 leading-relaxed">{tabData.description}</p>
              <p className="mt-4 text-xs text-warm-400">
                <span className="font-medium text-warm-600">Condições atendidas:</span> {tabData.conditions}
              </p>
              <Link to={`/home-care/${activeTab}`} className="btn-outline mt-6 text-sm">
                Ver detalhes
              </Link>
            </div>
            <div className="bg-warm-50 rounded-2xl p-6 border border-warm-100">
              <p className="text-xs font-display font-medium text-warm-400 uppercase tracking-wider mb-4">O que fazemos</p>
              <ul className="space-y-3">
                {tabData.details.map((d, i) => (
                  <li key={i} className="flex gap-3 text-sm text-warm-600">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5">
                      <circle cx="8" cy="8" r="8" fill="#D4A94D" opacity="0.15"/>
                      <path d="M5 8l2 2 4-4" stroke="#D4A94D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — COMO FUNCIONA */}
      <section className="section-padding bg-warm-800">
        <div className="container-site">
          <p className="label-small mb-4 text-gold-300">Como funciona</p>
          <h2 className="font-display font-semibold text-2xl md:text-3xl text-white leading-tight">
            Três passos entre o contato e o tratamento
          </h2>
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {[
              { n: '01', title: 'Você entra em contato', desc: 'Pelo WhatsApp ou telefone. Conta a situação do paciente — onde ele está, o que está sentindo, qual a dificuldade.' },
              { n: '02', title: 'Avaliação no local', desc: 'O Dr. Hélcio vai até o paciente com os equipamentos. Examina, conversa com a família e apresenta as opções de tratamento.' },
              { n: '03', title: 'Tratamento em casa', desc: 'O procedimento acontece no domicílio, com biossegurança completa. Sem transporte, sem sala de espera, sem pressa.' },
            ].map((step) => (
              <div key={step.n} className="group">
                <span className="font-display text-5xl font-light text-gold-400/40 group-hover:text-gold-400/70 transition-colors">{step.n}</span>
                <h3 className="mt-3 font-display font-medium text-white text-lg">{step.title}</h3>
                <p className="mt-2 text-warm-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — PROVA SOCIAL */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <p className="label-small mb-4">Quem já cuidou com a gente</p>
          <h2 className="font-display font-semibold text-2xl md:text-3xl text-warm-900 leading-tight max-w-2xl">
            O que os familiares dizem
          </h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {DEPOIMENTOS.map((dep, i) => (
              <div key={i} className="bg-warm-50 rounded-2xl p-6 border border-warm-100 flex flex-col">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#D4A94D" opacity="0.3" className="mb-4">
                  <path d="M6 17h3l2-4V7H5v6h3l-2 4zm8 0h3l2-4V7h-6v6h3l-2 4z"/>
                </svg>
                <p className="text-sm text-warm-600 leading-relaxed flex-1">{dep.texto}</p>
                <div className="mt-4 pt-4 border-t border-warm-100">
                  <p className="font-display font-medium text-warm-800 text-sm">{dep.nome}</p>
                  <p className="text-xs text-warm-400">{dep.relacao}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 — O QUE ESTÁ INCLUSO */}
      <section className="section-padding bg-warm-50">
        <div className="container-site max-w-4xl">
          <p className="label-small mb-4">O que o atendimento domiciliar inclui</p>
          <h2 className="font-display font-semibold text-2xl md:text-3xl text-warm-900 leading-tight">
            Tudo que o paciente precisa, sem sair de casa
          </h2>
          <div className="mt-10 space-y-4">
            {[
              { title: 'Avaliação completa no domicílio', desc: 'Exame clínico, diagnóstico e plano de tratamento apresentados na hora. Você não precisa deslocar o paciente pra saber o que precisa ser feito.' },
              { title: 'Equipamento portátil com autonomia de consultório', desc: 'Compressor, sugador, fotopolimerizador, instrumentais esterilizados. O mesmo padrão do consultório fixo, montado em minutos na casa do paciente.' },
              { title: 'Biossegurança hospitalar', desc: 'Materiais esterilizados em autoclave, descartáveis em cada atendimento, EPIs completos. O protocolo segue as normas do CRO-PR.' },
              { title: 'Integração com a equipe médica', desc: 'Se o paciente já tem acompanhamento home care, o Dr. Hélcio trabalha junto com a equipe de enfermagem e médica. Troca informações, alinha condutas.' },
              { title: 'Orientação para cuidadores', desc: 'Depois do atendimento, a família ou o cuidador recebe orientação prática de higiene bucal — o que usar, como fazer, com que frequência.' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-warm-100 flex gap-4">
                <div className="w-8 h-8 rounded-lg bg-gold-50 border border-gold-100 flex items-center justify-center shrink-0 mt-0.5">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 7l3 3 5-5" stroke="#D4A94D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-display font-medium text-warm-800">{item.title}</h3>
                  <p className="mt-1 text-sm text-warm-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 08 — ANCORAGEM + CTA */}
      <section className="section-padding bg-gold-50 border-y border-gold-100">
        <div className="container-site text-center max-w-2xl">
          <h2 className="font-display font-semibold text-2xl md:text-3xl text-warm-900 leading-tight">
            O custo de não tratar é sempre maior
          </h2>
          <p className="mt-4 text-warm-500 leading-relaxed">
            Dor não tratada vira infecção. Infecção vira internação. Prótese que machuca
            impede a alimentação e acelera a perda de peso. Cada semana sem cuidado é uma semana
            de sofrimento que podia ter sido evitada.
          </p>
          <p className="mt-4 text-warm-600 font-medium">
            A avaliação é o primeiro passo. Sem compromisso.
          </p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-gold mt-8 text-lg px-8 py-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Agendar avaliação do meu familiar
          </a>
        </div>
      </section>

      {/* 09 — GARANTIA */}
      <section className="section-padding bg-white">
        <div className="container-site max-w-3xl text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold-50 border border-gold-100 mb-6">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#D4A94D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="M9 12l2 2 4-4"/>
            </svg>
          </div>
          <h2 className="font-display font-semibold text-2xl md:text-3xl text-warm-900 leading-tight">
            Avaliação sem compromisso
          </h2>
          <p className="mt-4 text-warm-500 leading-relaxed max-w-xl mx-auto">
            O Dr. Hélcio vai até o paciente, examina com calma, conversa com a família e apresenta
            as opções. Você decide se quer seguir com o tratamento. Sem pressão, sem obrigação.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            {['Material 100% esterilizado', 'EPIs descartáveis', 'Protocolo CRO-PR'].map((item) => (
              <span key={item} className="flex items-center gap-2 text-sm text-warm-600">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="7" fill="#D4A94D" opacity="0.15"/>
                  <path d="M4 7l2 2 4-4" stroke="#D4A94D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 10 — FAQ */}
      <section className="section-padding bg-warm-50">
        <div className="container-site max-w-3xl">
          <p className="label-small mb-4">Dúvidas frequentes</p>
          <h2 className="font-display font-semibold text-2xl md:text-3xl text-warm-900 leading-tight mb-10">
            O que você precisa saber antes de agendar
          </h2>
          {FAQ_DATA.map((faq, i) => <FaqItem key={i} {...faq} />)}
        </div>
      </section>

      {/* 11 — CTA FINAL */}
      <section className="section-padding bg-warm-800">
        <div className="container-site text-center max-w-2xl">
          <h2 className="font-display font-semibold text-2xl md:text-3xl text-white leading-tight">
            Seu familiar não precisa continuar sem cuidado
          </h2>
          <p className="mt-4 text-warm-400 leading-relaxed">
            A agenda domiciliar tem vagas limitadas por semana — cada atendimento leva o tempo
            que o paciente precisa, sem correria. Quanto antes o contato, antes o alívio.
          </p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
            className="btn-gold mt-8 text-lg px-8 py-4 bg-gold-400 hover:bg-gold-300">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Agendar pelo WhatsApp
          </a>
          <p className="mt-4 text-warm-500 text-sm">(41) 98505-2040 — Dr. Hélcio</p>
        </div>
      </section>
    </>
  )
}
