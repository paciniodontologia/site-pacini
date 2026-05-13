import { useState } from 'react'
import { WHATSAPP_LINK, PHONE, ADDRESS } from '../data'

export default function Contato() {
  const [form, setForm] = useState({ nome: '', telefone: '', mensagem: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (window.__krob) {
      window.__krob.fire('form_contato')
    }
    const goUrl = window.__krob ? window.__krob.goUrl('form_contato') : `https://wa.me/5541985052040`
    setTimeout(() => { window.open(goUrl, '_blank') }, 100)
    setSent(true)
  }

  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 px-5 md:px-8 bg-warm-50">
        <div className="container-site max-w-4xl">
          <p className="label-small mb-4">Contato</p>
          <h1 className="font-display font-semibold text-3xl md:text-4xl text-warm-900 leading-tight">
            Fale com o Dr. Hélcio
          </h1>
          <p className="mt-6 text-warm-500 leading-relaxed max-w-2xl">
            Preencha o formulário ou chame direto no WhatsApp. Descreva a situação do paciente.
            onde ele está, o que está sentindo, qual a dificuldade de ir ao consultório. O retorno
            é rápido.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              {sent ? (
                <div className="bg-green-50 rounded-2xl p-8 border border-green-200 text-center">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="mx-auto mb-4">
                    <circle cx="20" cy="20" r="20" fill="#D4A94D" opacity="0.15"/>
                    <path d="M13 20l4 4 10-10" stroke="#D4A94D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <h3 className="font-display font-semibold text-warm-900">Mensagem enviada</h3>
                  <p className="mt-2 text-base text-warm-600">A conversa foi aberta no WhatsApp. O Dr. Hélcio retorna em breve.</p>
                </div>
              ) : (
                <div className="bg-warm-50 rounded-2xl p-8 border border-warm-100">
                  <h2 className="font-display font-semibold text-xl text-warm-900 mb-6">Enviar mensagem</h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="nome" className="block text-base font-display font-medium text-warm-700 mb-1.5">
                        Seu nome
                      </label>
                      <input id="nome" type="text" required value={form.nome}
                        onChange={e => setForm({ ...form, nome: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-warm-200 bg-white text-warm-800 text-sm
                          focus:outline-none focus:ring-2 focus:ring-gold-400/30 focus:border-gold-400 transition-all"
                        placeholder="Maria da Silva" />
                    </div>
                    <div>
                      <label htmlFor="telefone" className="block text-base font-display font-medium text-warm-700 mb-1.5">
                        Telefone com DDD
                      </label>
                      <input id="telefone" type="tel" required value={form.telefone}
                        onChange={e => setForm({ ...form, telefone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-warm-200 bg-white text-warm-800 text-sm
                          focus:outline-none focus:ring-2 focus:ring-gold-400/30 focus:border-gold-400 transition-all"
                        placeholder="(41) 99999-0000" />
                    </div>
                    <div>
                      <label htmlFor="mensagem" className="block text-base font-display font-medium text-warm-700 mb-1.5">
                        Descreva a situação do paciente
                      </label>
                      <textarea id="mensagem" rows="4" required value={form.mensagem}
                        onChange={e => setForm({ ...form, mensagem: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-warm-200 bg-white text-warm-800 text-sm
                          focus:outline-none focus:ring-2 focus:ring-gold-400/30 focus:border-gold-400 transition-all resize-none"
                        placeholder="Ex: Meu pai tem 80 anos, está acamado e com dor no dente. Moramos em Curitiba, bairro..." />
                    </div>
                    <button type="submit" className="btn-gold w-full justify-center">
                      Enviar pelo WhatsApp
                    </button>
                    <p className="text-base text-warm-600 text-center">
                      O formulário abre o WhatsApp com sua mensagem preenchida.
                    </p>
                  </form>
                </div>
              )}
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="font-display font-semibold text-xl text-warm-900 mb-4">WhatsApp direto</h2>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-green-500 text-white font-display font-medium px-6 py-4 rounded-2xl hover:bg-green-600 transition-all shadow-sm">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  <div className="text-left">
                    <span className="block text-lg">{PHONE}</span>
                    <span className="block text-sm text-green-100">Dr. Hélcio Pacini</span>
                  </div>
                </a>
              </div>

              <div>
                <h2 className="font-display font-semibold text-xl text-warm-900 mb-4">Região de atendimento</h2>
                <p className="text-warm-500 leading-relaxed">{ADDRESS}</p>
                <p className="mt-2 text-base text-warm-600">
                  Colombo, São José dos Pinhais, Araucária, Campo Largo, Almirante Tamandaré e Pinhais.
                </p>
              </div>

              <div>
                <h2 className="font-display font-semibold text-xl text-warm-900 mb-4">Horário de atendimento</h2>
                <p className="text-warm-500">Segunda a sábado, 8h às 18h</p>
                <p className="mt-1 text-base text-warm-600">Urgências odontológicas: consultar disponibilidade pelo WhatsApp.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
