import { SERVICOS_DATA, WHATSAPP_LINK } from '../data'

export default function Servicos() {
  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 px-5 md:px-8 bg-warm-50">
        <div className="container-site max-w-4xl">
          <p className="label-small mb-4">Serviços e procedimentos</p>
          <h1 className="font-display font-semibold text-3xl md:text-4xl text-warm-900 leading-tight">
            O que pode ser feito no domicílio
          </h1>
          <p className="mt-6 text-warm-500 leading-relaxed max-w-2xl">
            Os equipamentos portáteis do Dr. Hélcio permitem realizar no domicílio praticamente
            todos os procedimentos disponíveis em consultório fixo. Da limpeza de rotina à
            extração complexa.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICOS_DATA.map((srv, i) => (
              <div key={i} className="bg-warm-50 rounded-2xl p-6 border border-warm-100 hover:border-gold-200 transition-all duration-300">
                <span className="font-display text-3xl font-light text-gold-300">0{i + 1}</span>
                <h2 className="mt-3 font-display font-semibold text-xl text-warm-900">{srv.title}</h2>
                <p className="mt-2 text-lg text-warm-600 leading-relaxed">{srv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-warm-50">
        <div className="container-site max-w-4xl">
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-warm-100 shadow-sm">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="font-display font-semibold text-xl text-warm-900">
                  Equipamento portátil completo
                </h2>
                <p className="mt-4 text-lg text-warm-600 leading-relaxed">
                  Compressor silencioso isento de óleo, seringa tríplice, sugador, fotopolimerizador,
                  ultrassom para raspagem, instrumentais esterilizados em autoclave. Tudo transportado
                  até o local do atendimento.
                </p>
                <p className="mt-3 text-lg text-warm-600 leading-relaxed">
                  Todo material descartável é selado e aberto na frente do paciente ou familiar.
                  O protocolo de biossegurança segue as normas do CRO-PR.
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden">
                <img src="/img/equipamento.jpg" alt="Dr. Hélcio com equipamento odontológico portátil" className="w-full h-auto object-cover" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-warm-800">
        <div className="container-site text-center max-w-2xl">
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-white leading-tight">
            Precisa de um procedimento específico?
          </h2>
          <p className="mt-4 text-warm-400 leading-relaxed">
            Descreva o que o paciente precisa pelo WhatsApp. O Dr. Hélcio confirma se o procedimento
            pode ser feito no domicílio e como funciona.
          </p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-gold mt-8">
            Consultar pelo WhatsApp
          </a>
        </div>
      </section>
    </>
  )
}
