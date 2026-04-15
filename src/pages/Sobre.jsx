import { WHATSAPP_LINK } from '../data'

export default function Sobre() {
  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 px-5 md:px-8 bg-warm-50">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="label-small mb-4">Sobre</p>
              <h1 className="font-display font-semibold text-3xl md:text-4xl text-warm-900 leading-tight">
                Dr. Hélcio Pacini
              </h1>
              <p className="mt-6 text-warm-500 leading-relaxed">
                Cirurgião-dentista com experiência em atendimento domiciliar e especialização
                em pacientes que precisam de mais calma, mais tempo e mais paciência. Atende em
                Curitiba e região metropolitana.
              </p>
              <p className="mt-4 text-warm-500 leading-relaxed">
                O consultório tradicional funciona pra maioria das pessoas. Mas não funciona
                pra um idoso acamado, pra uma criança com Síndrome de Down que entra em pânico
                num ambiente desconhecido, pra um paciente com Alzheimer que não entende o que
                está acontecendo. O Dr. Hélcio decidiu ir até essas pessoas.
              </p>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-lg shadow-warm-900/10">
              <img src="/img/perfil-helcio.jpg" alt="Dr. Hélcio Pacini" className="w-full h-auto object-cover" loading="eager" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-display font-semibold text-xl text-warm-900 mb-4">
                Formação e experiência
              </h2>
              <div className="space-y-4 text-lg text-warm-600 leading-relaxed">
                <p>Graduado em Odontologia com formação complementar em atendimento a pacientes com necessidades especiais.</p>
                <p>Experiência em odontologia hospitalar, atendimento domiciliar home care e acompanhamento odontológico em instituições de longa permanência.</p>
                <p>Atua com equipamentos portáteis que permitem realizar no domicílio os mesmos procedimentos disponíveis em consultório: cirurgias, próteses, restaurações, canal, limpeza, diagnóstico por imagem.</p>
              </div>
            </div>
            <div>
              <h2 className="font-display font-semibold text-xl text-warm-900 mb-4">
                Por que atendimento domiciliar
              </h2>
              <div className="space-y-4 text-lg text-warm-600 leading-relaxed">
                <p>A maior parte dos dentistas não atende fora do consultório. Não por falta de técnica. Por falta de estrutura, paciência e experiência com o perfil do paciente.</p>
                <p>Idosos com Parkinson, crianças com autismo, adultos com sequelas de AVC. Cada caso exige uma abordagem diferente. Tempo diferente. Linguagem diferente.</p>
                <p>O Dr. Hélcio montou uma estrutura portátil completa justamente pra esses pacientes. O que muda não é só o endereço. É a forma de atender.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-warm-50">
        <div className="container-site max-w-4xl">
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-warm-900 leading-tight mb-10">
            Equipamentos portáteis
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { title: 'Compressor portátil', desc: 'Silencioso, isento de óleo. Opera com a mesma potência de um compressor de consultório fixo.' },
              { title: 'Kit de instrumentais', desc: 'Instrumentos esterilizados em autoclave antes de cada atendimento. Materiais descartáveis selados.' },
              { title: 'Fotopolimerizador', desc: 'Para restaurações e procedimentos estéticos diretamente no domicílio.' },
              { title: 'Ultrassom portátil', desc: 'Raspagem periodontal e limpeza com a mesma qualidade do consultório.' },
              { title: 'Sugador e seringa', desc: 'Sistema de sucção e seringa tríplice portátil completo.' },
              { title: 'EPIs e biossegurança', desc: 'Luvas, máscaras N95, gorros, aventais. Protocolo completo em cada visita.' },
            ].map((eq, i) => (
              <div key={i} className="bg-white rounded-xl p-5 border border-warm-100">
                <h3 className="font-display font-semibold text-warm-800 text-lg mb-2">{eq.title}</h3>
                <p className="text-lg text-warm-600 leading-relaxed">{eq.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gold-50 border-y border-gold-100">
        <div className="container-site text-center max-w-2xl">
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-warm-900 leading-tight">
            Quer saber se o caso do seu familiar pode ser atendido em casa?
          </h2>
          <p className="mt-4 text-warm-500">
            Entre em contato pelo WhatsApp, descreva a situação e o Dr. Hélcio avalia a viabilidade do atendimento.
          </p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-gold mt-8">
            Falar com o Dr. Hélcio
          </a>
        </div>
      </section>
    </>
  )
}
