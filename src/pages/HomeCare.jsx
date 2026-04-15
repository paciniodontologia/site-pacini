import { useParams, Link } from 'react-router-dom'
import { HOME_CARE_DATA, WHATSAPP_LINK } from '../data'

function HomeCareIndex() {
  const entries = Object.entries(HOME_CARE_DATA)
  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 px-5 md:px-8 bg-warm-50">
        <div className="container-site max-w-4xl">
          <p className="label-small mb-4">Home Care odontológico</p>
          <h1 className="font-display font-semibold text-3xl md:text-4xl text-warm-900 leading-tight">
            O dentista vai onde o paciente está
          </h1>
          <p className="mt-6 text-warm-500 leading-relaxed max-w-2xl">
            A Pacini realiza atendimento odontológico domiciliar em Curitiba e região metropolitana.
            O Dr. Hélcio leva equipamentos portáteis completos até residências, hospitais, clínicas
            de repouso e instituições de longa permanência.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-6">
            {entries.map(([key, data]) => (
              <Link key={key} to={`/home-care/${key}`}
                className="group bg-warm-50 rounded-2xl p-8 border border-warm-100 hover:border-gold-200 hover:shadow-sm transition-all duration-300">
                <h2 className="font-display font-semibold text-xl text-warm-900 group-hover:text-gold-600 transition-colors">
                  {data.title}
                </h2>
                <p className="mt-1 text-sm text-gold-500 font-display">{data.subtitle}</p>
                <p className="mt-4 text-lg text-warm-600 leading-relaxed">{data.description}</p>
                <span className="inline-flex items-center gap-1 mt-4 text-base font-display font-medium text-gold-500 group-hover:text-gold-600">
                  Ver detalhes
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 3l4 4-4 4"/>
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-warm-800">
        <div className="container-site text-center max-w-2xl">
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-white leading-tight">
            Não tem certeza se o caso do seu familiar se encaixa?
          </h2>
          <p className="mt-4 text-warm-400 leading-relaxed">
            Mande uma mensagem descrevendo a situação. O Dr. Hélcio avalia e responde se o atendimento domiciliar é viável.
          </p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-gold mt-8">
            Perguntar pelo WhatsApp
          </a>
        </div>
      </section>
    </>
  )
}

function HomeCareDetail({ tipo }) {
  const data = HOME_CARE_DATA[tipo]
  if (!data) return <HomeCareIndex />

  const otherKeys = Object.keys(HOME_CARE_DATA).filter(k => k !== tipo)

  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 px-5 md:px-8 bg-warm-50">
        <div className="container-site max-w-4xl">
          <Link to="/home-care" className="inline-flex items-center gap-1 text-base text-warm-600 hover:text-gold-500 transition-colors mb-6">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 11l-4-4 4-4"/>
            </svg>
            Voltar ao Home Care
          </Link>
          <p className="label-small mb-4">{data.subtitle}</p>
          <h1 className="font-display font-semibold text-3xl md:text-4xl text-warm-900 leading-tight">
            {data.title}
          </h1>
          <p className="mt-6 text-warm-500 leading-relaxed max-w-2xl text-lg">{data.description}</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-display font-semibold text-xl text-warm-900 mb-6">
                O que fazemos
              </h2>
              <ul className="space-y-4">
                {data.details.map((d, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-gold-50 border border-gold-100 flex items-center justify-center shrink-0 mt-0.5">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5l2 2 4-4" stroke="#D4A94D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="text-warm-600 leading-relaxed">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display font-semibold text-xl text-warm-900 mb-6">
                Condições atendidas
              </h2>
              <p className="text-warm-500 leading-relaxed">{data.conditions}</p>

              <div className="mt-8 bg-warm-50 rounded-2xl p-6 border border-warm-100">
                <h3 className="font-display font-medium text-warm-800 mb-3">
                  Como funciona o atendimento
                </h3>
                <ol className="space-y-3">
                  {[
                    'Contato via WhatsApp com descrição do caso',
                    'Agendamento da visita de avaliação',
                    'Avaliação no local com apresentação do plano',
                    'Tratamento no domicílio conforme aprovação da família',
                  ].map((step, i) => (
                    <li key={i} className="flex gap-3 text-base text-warm-600">
                      <span className="font-display font-medium text-gold-600 shrink-0">0{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gold-50 border-y border-gold-100">
        <div className="container-site text-center max-w-2xl">
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-warm-900 leading-tight">
            Agendar avaliação para {data.title.toLowerCase()}
          </h2>
          <p className="mt-4 text-warm-500">
            Descreva a situação do paciente pelo WhatsApp. O Dr. Hélcio responde e agenda a visita.
          </p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-gold mt-8">
            Falar no WhatsApp
          </a>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <p className="label-small mb-4">Outros serviços home care</p>
          <div className="grid sm:grid-cols-3 gap-4">
            {otherKeys.map((key) => (
              <Link key={key} to={`/home-care/${key}`}
                className="group bg-warm-50 rounded-xl p-5 border border-warm-100 hover:border-gold-200 transition-all">
                <h3 className="font-display font-semibold text-warm-800 text-lg group-hover:text-gold-600 transition-colors">
                  {HOME_CARE_DATA[key].title}
                </h3>
                <p className="mt-1 text-base text-warm-600">{HOME_CARE_DATA[key].subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default function HomeCare() {
  const { tipo } = useParams()
  if (tipo && HOME_CARE_DATA[tipo]) return <HomeCareDetail tipo={tipo} />
  return <HomeCareIndex />
}
