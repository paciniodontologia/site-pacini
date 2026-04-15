import { useState } from 'react'
import { Link } from 'react-router-dom'
import { WHATSAPP_LINK, IDENTIFICATION_ICONS, HOME_CARE_DATA, FAQ_DATA, DEPOIMENTOS } from '../data'
import { Accessibility, BedDouble } from 'lucide-react'

const IdosoIcon = ({ size = 28, color = '#9A7025' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <circle cx="38" cy="10" r="7" fill={color}/>
    <path d="M36 20c-2 0-4 1-5 3l-8 16c-1 2 0 4 2 5s4 0 5-2l5-10 0 12-10 14c-1 2-1 4 1 5 2 1 4 1 5-1l12-16c1-1 1-3 1-4l0-18c0-2-2-4-4-4z" fill={color}/>
    <path d="M20 58l0-28c0-2-2-4-4-4s-4 2-4 4l0 28" stroke={color} strokeWidth="5" strokeLinecap="round"/>
    <circle cx="16" cy="60" r="3" fill={color}/>
  </svg>
)

const AcamadoIcon = ({ size = 28, color = '#9A7025' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <circle cx="12" cy="24" r="6" fill={color}/>
    <rect x="4" y="32" width="56" height="4" rx="2" fill={color}/>
    <path d="M18 28h30c2 0 4 2 4 4v0H18v-4z" fill={color} opacity="0.6"/>
    <line x1="8" y1="36" x2="8" y2="52" stroke={color} strokeWidth="4" strokeLinecap="round"/>
    <line x1="56" y1="36" x2="56" y2="52" stroke={color} strokeWidth="4" strokeLinecap="round"/>
    <circle cx="8" cy="54" r="3" fill={color}/>
    <circle cx="56" cy="54" r="3" fill={color}/>
  </svg>
)

const CadeiraIcon = ({ size = 28, color = '#9A7025' }) => (
  <Accessibility size={size} color={color} strokeWidth={2} />
)

const DownIcon = ({ size = 28 }) => (
  <img src="/icons/down.png" alt="Síndrome de Down" width={size} height={size} style={{ objectFit: 'contain' }} />
)

const AutismoIcon = ({ size = 28 }) => (
  <img src="/icons/autismo.png" alt="Autismo" width={size} height={size} style={{ objectFit: 'contain' }} />
)

const PcdIcon = ({ size = 28 }) => (
  <img src="/icons/pcd.png" alt="PCD" width={size} height={size} style={{ objectFit: 'contain' }} />
)

const ICON_COMPONENTS = {
  idoso: IdosoIcon,
  acamado: AcamadoIcon,
  cadeirante: CadeiraIcon,
  down: DownIcon,
  autismo: AutismoIcon,
  pcd: PcdIcon,
}

function IconBadge({ id, label }) {
  const IconComp = ICON_COMPONENTS[id] || IdosoIcon
  return (
    <div className="flex flex-col items-center gap-2.5 group">
      <div className="w-20 h-20 rounded-2xl bg-gold-50 border border-gold-200 flex items-center justify-center group-hover:bg-gold-100 group-hover:border-gold-300 transition-all duration-300">
        <IconComp size={36} color="#9A7025" />
      </div>
      <span className="text-base text-warm-700 font-body text-center leading-tight font-medium">{label}</span>
    </div>
  )
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-warm-100">
      <button onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center py-5 text-left gap-4">
        <span className="font-display font-medium text-warm-800 text-lg md:text-xl">{q}</span>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#B8B3A6" strokeWidth="1.5"
          className={`shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>
          <line x1="10" y1="4" x2="10" y2="16" /><line x1="4" y1="10" x2="16" y2="10" />
        </svg>
      </button>
      {open && <p className="pb-5 text-lg text-warm-600 leading-relaxed pr-8">{a}</p>}
    </div>
  )
}

export default function Home() {
  const [activeTab, setActiveTab] = useState('idosos')
  const tabData = HOME_CARE_DATA[activeTab]
  const tabImages = {
    idosos: '/img/tab-idosos.jpg',
    especiais: '/img/tab-especiais.jpg',
    clinicas: '/img/tab-clinicas.jpg',
    hospitalar: '/img/tab-hospitalar.jpg',
  }

  const tabs = [
    { key: 'idosos', label: 'Pacientes idosos' },
    { key: 'especiais', label: 'Pacientes especiais' },
    { key: 'clinicas', label: 'Clínicas de repouso' },
    { key: 'hospitalar', label: 'Odontologia hospitalar' },
  ]

  return (
    <>
      {/* 01 HERO */}
      <section className="pt-28 pb-20 md:pt-36 md:pb-28 px-5 md:px-8 bg-warm-50">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="label-small mb-4">Odontologia domiciliar em Curitiba</p>
              <h1 className="font-display font-semibold text-4xl md:text-5xl lg:text-6xl text-warm-900 leading-tight tracking-tight text-balance">
                O dentista vai até<br />
                quem não pode ir<br />
                ao consultório<span className="text-gold-600">.</span>
              </h1>
              <p className="mt-6 text-warm-600 text-xl md:text-2xl font-body max-w-xl leading-relaxed">
                Atendimento odontológico na casa do paciente. Para idosos, acamados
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
            <div className="rounded-3xl overflow-hidden shadow-lg shadow-warm-900/10">
              <img src="/img/hero-idoso.jpg" alt="Dr. Hélcio atendendo paciente idosa com carinho" className="w-full h-auto object-cover" loading="eager" />
            </div>
          </div>
          <div className="mt-14 flex flex-wrap gap-5 md:gap-8">
            {IDENTIFICATION_ICONS.map((icon) => (
              <IconBadge key={icon.id} {...icon} />
            ))}
          </div>
        </div>
      </section>

      {/* 02 PROBLEMA / IDENTIFICAÇÃO */}
      <section className="section-padding bg-white">
        <div className="container-site max-w-4xl">
          <p className="label-small mb-4">Você se reconhece?</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-warm-900 leading-tight">
            Quando levar ao consultório deixou de ser uma opção
          </h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'O desgaste do transporte',
                text: 'Tirar o idoso de casa, enfrentar sala de espera. Voltam exaustos e o tratamento mal começou.',
              },
              {
                title: 'A recusa do consultório',
                text: 'O paciente fica agitado, não colabora. O dentista pede pra voltar outro dia que nunca chega.',
              },
              {
                title: 'A dor que ninguém resolve',
                text: 'Prótese machucando, cárie avançando. Ninguém aceita ir até o paciente.',
              },
            ].map((card, i) => (
              <div key={i} className="bg-warm-50 rounded-2xl p-7 border border-warm-100">
                <h3 className="font-display font-semibold text-warm-900 text-xl mb-3">{card.title}</h3>
                <p className="text-lg text-warm-600 leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 MECANISMO ÚNICO */}
      <section className="section-padding bg-warm-50">
        <div className="container-site">
          <div className="max-w-3xl">
            <p className="label-small mb-4">O que muda com a Pacini</p>
            <h2 className="font-display font-semibold text-3xl md:text-4xl text-warm-900 leading-tight">
              O consultório vai até o paciente. Com tudo que um consultório fixo tem.
            </h2>
            <p className="mt-6 text-warm-600 text-lg leading-relaxed">
              O Dr. Hélcio leva equipamentos portáteis completos direto para a casa, hospital ou clínica de repouso. O atendimento acontece no ritmo do paciente.
            </p>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: 'M20 7h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v3H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zM10 4h4v3h-4V4z', title: 'Equipamento completo', desc: 'Mesma capacidade de um consultório fixo' },
              { icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4', title: 'Material esterilizado', desc: 'Autoclave + descartáveis em cada atendimento' },
              { icon: 'M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z', title: 'Sem limite de tempo', desc: 'O ritmo é do paciente, não da agenda' },
              { icon: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z', title: 'Atende quem outros recusam', desc: 'Down, autismo, Alzheimer, acamados' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 border border-warm-100 hover:border-gold-200 hover:shadow-md transition-all duration-300 flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-gold-50 border border-gold-100 flex items-center justify-center mb-5">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9A7025" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={item.icon} />
                  </svg>
                </div>
                <span className="text-4xl font-display font-light text-gold-200 mb-2">0{i + 1}</span>
                <h3 className="font-display font-semibold text-warm-900 text-lg mb-2">{item.title}</h3>
                <p className="text-base text-warm-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 QUEM ATENDEMOS (ABAS) */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <p className="label-small mb-4">Quem atendemos</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-warm-900 leading-tight max-w-2xl">
            Odontologia domiciliar para diferentes necessidades
          </h2>
          <div className="mt-10 flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                className={`px-5 py-3 rounded-full text-base font-display font-medium transition-all duration-300 ${
                  activeTab === tab.key
                    ? 'bg-gold-600 text-white shadow-sm'
                    : 'bg-warm-100 text-warm-600 hover:bg-warm-200'
                }`}>
                {tab.label}
              </button>
            ))}
          </div>
          <div className="mt-10 grid md:grid-cols-2 gap-10 items-stretch">
            <div className="rounded-3xl overflow-hidden">
              <img src={tabImages[activeTab]} alt={tabData.title} className="w-full h-full object-cover min-h-[400px]" loading="lazy" />
            </div>
            <div className="flex flex-col">
              <h3 className="font-display font-bold text-3xl md:text-4xl text-warm-900 mb-2">{tabData.title}</h3>
              <p className="text-lg text-gold-700 font-display font-medium mb-4">{tabData.subtitle}</p>
              <p className="text-warm-600 leading-relaxed mb-8">{tabData.description}</p>

              <div className="bg-warm-50 rounded-2xl p-6 border border-warm-100 flex-1">
                <div className="flex items-center justify-between mb-5">
                  <p className="text-sm font-display font-bold text-gold-700 uppercase tracking-wider">O que fazemos</p>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle cx="10" cy="10" r="10" fill="#D4A94D" opacity="0.2"/>
                    <path d="M6 10l3 3 5-5" stroke="#9A7025" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <ul className="space-y-4">
                  {tabData.details.map((d, i) => (
                    <li key={i} className="flex gap-3 text-base text-warm-700 items-start">
                      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="shrink-0 mt-0.5">
                        <circle cx="11" cy="11" r="11" fill="#D4A94D" opacity="0.12"/>
                        <path d="M7 11l3 3 5-5" stroke="#9A7025" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <Link to={`/home-care/${activeTab}`} className="btn-gold mt-6 self-start">
                Ver detalhes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 05 COMO FUNCIONA */}
      <section className="section-padding bg-warm-800">
        <div className="container-site">
          <p className="label-small mb-4 text-gold-500">Como funciona</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-white leading-tight">
            Três passos entre o contato e o tratamento
          </h2>
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {[
              { n: '01', title: 'Você entra em contato', desc: 'Pelo WhatsApp ou telefone. Conta a situação do paciente.' },
              { n: '02', title: 'Avaliação no local', desc: 'O Dr. Hélcio vai até o paciente, examina e apresenta as opções.' },
              { n: '03', title: 'Tratamento em casa', desc: 'Procedimento no domicílio, com biossegurança completa.' },
            ].map((step) => (
              <div key={step.n} className="group">
                <span className="font-display text-6xl font-light text-gold-600/40 group-hover:text-gold-600/70 transition-colors">{step.n}</span>
                <h3 className="mt-3 font-display font-semibold text-white text-xl">{step.title}</h3>
                <p className="mt-2 text-warm-300 text-lg leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 PROVA SOCIAL */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <p className="label-small mb-4">Quem já cuidou com a gente</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-warm-900 leading-tight max-w-2xl">
            O que os familiares dizem
          </h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {DEPOIMENTOS.map((dep, i) => (
              <div key={i} className="bg-warm-50 rounded-2xl p-6 border border-warm-100 flex flex-col">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#D4A94D" opacity="0.3" className="mb-4">
                  <path d="M6 17h3l2-4V7H5v6h3l-2 4zm8 0h3l2-4V7h-6v6h3l-2 4z"/>
                </svg>
                <p className="text-lg text-warm-700 leading-relaxed flex-1">{dep.texto}</p>
                <div className="mt-4 pt-4 border-t border-warm-100">
                  <p className="font-display font-medium text-warm-800 text-base">{dep.nome}</p>
                  <p className="text-base text-warm-600">{dep.relacao}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 O QUE ESTÁ INCLUSO */}
      <section className="section-padding bg-warm-50">
        <div className="container-site max-w-4xl">
          <p className="label-small mb-4">O que o atendimento domiciliar inclui</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-warm-900 leading-tight">
            Tudo que o paciente precisa, sem sair de casa
          </h2>
          <div className="mt-10 space-y-4">
            {[
              { title: 'Avaliação completa no domicílio', desc: 'Exame clínico, diagnóstico e plano de tratamento apresentados na hora.' },
              { title: 'Equipamento portátil completo', desc: 'Compressor, sugador, fotopolimerizador, instrumentais esterilizados. Mesmo padrão do consultório fixo.' },
              { title: 'Biossegurança hospitalar', desc: 'Materiais esterilizados em autoclave, descartáveis, EPIs completos. Normas do CRO-PR.' },
              { title: 'Integração com equipe médica', desc: 'Trabalho conjunto com enfermagem e médicos que já acompanham o paciente.' },
              { title: 'Orientação para cuidadores', desc: 'A família recebe orientação prática de higiene bucal após o atendimento.' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-warm-100 flex gap-4">
                <div className="w-8 h-8 rounded-lg bg-gold-50 border border-gold-100 flex items-center justify-center shrink-0 mt-0.5">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 7l3 3 5-5" stroke="#D4A94D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-warm-900 text-xl">{item.title}</h3>
                  <p className="mt-1 text-lg text-warm-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 08 ANCORAGEM + CTA */}
      <section className="section-padding bg-gold-50 border-y border-gold-100">
        <div className="container-site text-center max-w-2xl">
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-warm-900 leading-tight">
            O custo de não tratar é sempre maior
          </h2>
          <p className="mt-4 text-warm-600 text-lg leading-relaxed">
            Dor não tratada vira infecção. Infecção vira internação.
            Cada semana sem cuidado é sofrimento que podia ter sido evitado.
          </p>
          <p className="mt-4 text-warm-700 font-medium text-lg">
            A avaliação é o primeiro passo. Sem compromisso.
          </p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-gold mt-8 text-lg px-8 py-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Agendar avaliação do meu familiar
          </a>
        </div>
      </section>

      {/* 09 GARANTIA */}
      <section className="section-padding bg-white">
        <div className="container-site max-w-3xl text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold-50 border border-gold-100 mb-6">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#D4A94D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="M9 12l2 2 4-4"/>
            </svg>
          </div>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-warm-900 leading-tight">
            Atendimento personalizado
          </h2>
          <p className="mt-4 text-warm-500 leading-relaxed max-w-xl mx-auto">
            O Dr. Hélcio vai até o paciente, examina com calma, conversa com a família e apresenta
            as opções. Você decide se quer seguir com o tratamento. Caso queira prosseguir,
            o valor da consulta é abatido do procedimento.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            {['Material 100% esterilizado', 'EPIs descartáveis', 'Protocolo CRO-PR'].map((item) => (
              <span key={item} className="flex items-center gap-2 text-lg text-warm-700">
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

      {/* 10 FAQ */}
      <section className="section-padding bg-warm-50">
        <div className="container-site max-w-3xl">
          <p className="label-small mb-4">Dúvidas frequentes</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-warm-900 leading-tight mb-10">
            O que você precisa saber antes de agendar
          </h2>
          {FAQ_DATA.map((faq, i) => <FaqItem key={i} {...faq} />)}
        </div>
      </section>

      {/* 11 CTA FINAL */}
      <section className="section-padding bg-warm-800">
        <div className="container-site text-center max-w-2xl">
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-white leading-tight">
            Seu familiar não precisa continuar sem cuidado
          </h2>
          <p className="mt-4 text-warm-300 text-lg leading-relaxed">
            Vagas limitadas por semana. Quanto antes o contato, antes o alívio.
          </p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
            className="btn-gold mt-8 text-xl px-10 py-5 bg-gold-600 hover:bg-gold-500">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Agendar pelo WhatsApp
          </a>
          <p className="mt-4 text-warm-400 text-base">(41) 98505-2040 | Dr. Hélcio</p>
        </div>
      </section>
    </>
  )
}
