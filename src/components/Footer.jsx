import { Link } from 'react-router-dom'
import { WHATSAPP_LINK, PHONE, ADDRESS, CNPJ, RAZAO_SOCIAL } from '../data'

export default function Footer() {
  return (
    <footer className="bg-warm-800 text-warm-300">
      <div className="container-site section-padding pb-10">
        <div className="grid md:grid-cols-4 gap-12 md:gap-8">
          <div className="md:col-span-1">
            <span className="font-display font-semibold text-xl text-white tracking-wide">
              PACINI<span className="text-gold-600">.</span>
            </span>
            <p className="mt-4 text-sm leading-relaxed text-warm-400">
              Atendimento odontológico domiciliar em Curitiba para idosos, acamados e pacientes que precisam de cuidado especial.
            </p>
          </div>

          <div>
            <h4 className="font-display font-medium text-white text-sm mb-4">Home Care</h4>
            <div className="flex flex-col gap-2.5">
              <Link to="/home-care/idosos" className="text-base hover:text-gold-400 transition-colors">Pacientes idosos</Link>
              <Link to="/home-care/especiais" className="text-base hover:text-gold-400 transition-colors">Pacientes especiais</Link>
              <Link to="/home-care/clinicas" className="text-base hover:text-gold-400 transition-colors">Clínicas de repouso</Link>
              <Link to="/home-care/hospitalar" className="text-base hover:text-gold-400 transition-colors">Odontologia hospitalar</Link>
            </div>
          </div>

          <div>
            <h4 className="font-display font-medium text-white text-sm mb-4">Navegação</h4>
            <div className="flex flex-col gap-2.5">
              <Link to="/" className="text-base hover:text-gold-400 transition-colors">Início</Link>
              <Link to="/sobre" className="text-base hover:text-gold-400 transition-colors">Sobre o Dr. Hélcio</Link>
              <Link to="/servicos" className="text-base hover:text-gold-400 transition-colors">Serviços</Link>
              <Link to="/contato" className="text-base hover:text-gold-400 transition-colors">Contato</Link>
            </div>
          </div>

          <div>
            <h4 className="font-display font-medium text-white text-sm mb-4">Contato</h4>
            <div className="flex flex-col gap-3">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
                className="text-base hover:text-gold-400 transition-colors flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                {PHONE}
              </a>
              <p className="text-sm leading-relaxed">{ADDRESS}</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-warm-700 flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="text-center md:text-left">
            <p className="text-xs text-warm-500">&copy; {new Date().getFullYear()} {RAZAO_SOCIAL}</p>
            <p className="text-xs text-warm-500">CNPJ: {CNPJ}</p>
          </div>
          <p className="text-xs text-warm-500">Desenvolvido por Smarten</p>
        </div>
      </div>
    </footer>
  )
}
