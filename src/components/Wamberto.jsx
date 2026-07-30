import React from 'react';
import { ArrowLeft, BriefcaseBusiness, Building2, Code2, MessageCircle } from 'lucide-react';
import { ceo } from '../data/mock';

const Wamberto = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
          <a
            href="/"
            className="text-xl sm:text-2xl font-bold tracking-tight"
            aria-label="Voltar para a página inicial da WCOM Digital"
          >
            WCOM<span className="text-cyan-400"> Digital</span>
          </a>

          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para a WCOM
          </a>
        </div>
      </header>

      <main>
        <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-slate-950">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-950/40 via-slate-950 to-slate-950" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
              <div>
                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-6">
                  Fundador da WCOM Digital
                </span>

               <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6 whitespace-nowrap">
    Wamberto de Farias
</h1>

                <p className="text-xl sm:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400 font-semibold mb-8">
                  Experiência pessoal. Estrutura empresarial.
                </p>

                <p className="text-lg text-slate-300 leading-relaxed mb-6">
                  Sou o especialista por trás da WCOM Digital, atuando diretamente na concepção,
                  arquitetura e desenvolvimento de soluções de software para empresas e órgãos públicos.
                </p>

<p className="text-lg text-slate-400 leading-relaxed mb-12">
                    O cliente conversa diretamente com quem entende o problema, define a solução e acompanha
                  a entrega, com o respaldo técnico e operacional de uma software house.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                 <a
  href="http://localhost:3000/#contact"
  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-semibold hover:opacity-90 transition-opacity"
>
  <MessageCircle className="h-5 w-5" />
  Fale sobre o seu projeto
</a>

                  <a
                    href="https://wa.me/5521992575060"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-cyan-500/30 bg-cyan-500/5 text-white font-semibold hover:bg-cyan-500/10 hover:border-cyan-400 hover:text-cyan-300 transition-all duration-300"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Chamar no WhatsApp
                  </a>
                </div>
              </div>

<div className="relative max-w-md xl:max-w-lg mx-auto lg:mx-0 lg:ml-auto">                <div className="absolute -inset-4 bg-gradient-to-br from-cyan-500/20 to-teal-500/10 rounded-3xl blur-2xl" />

                <div className="relative overflow-hidden rounded-3xl border border-slate-700/60 bg-slate-900">
                  <img
                    src={ceo.image}
                    alt={ceo.name}
                    className="w-full aspect-[4/5] object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-7">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-medium mb-3">
                      <span className="w-2 h-2 rounded-full bg-cyan-400" />
                      {ceo.role}
                    </span>

                    <h2 className="text-2xl font-bold">{ceo.name}</h2>
                  </div>
                </div>
              </div>
            </div>


                    <div className="flex justify-center mt-16">
            <button
             onClick={() => {
    const section = document.getElementById('como-trabalho');

    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}}
              className="flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors animate-bounce"
            >
              <span className="text-xs uppercase tracking-widest">Scroll</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>


          </div>
        </section>

        <section
    id="como-trabalho"
    className="relative py-24 lg:py-32 overflow-hidden"
>
          <div className="absolute inset-0 bg-slate-900">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-950/20 via-slate-900 to-slate-900" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-4">
                Como trabalho
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                Contato direto com o especialista.
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400">
                  Respaldo de uma empresa.
                </span>
              </h2>

              <p className="text-lg text-slate-400 max-w-3xl mx-auto">
                Cada projeto é conduzido com visão de negócio, responsabilidade técnica e foco em uma
                solução que realmente funcione na operação do cliente.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-7">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-teal-500/20 flex items-center justify-center mb-5">
                  <BriefcaseBusiness className="h-6 w-6 text-cyan-400" />
                </div>

                <h3 className="text-xl font-semibold mb-3">Visão de negócio</h3>

                <p className="text-slate-400 leading-relaxed">
                  Antes de escrever código, é preciso compreender o problema, o processo e o resultado
                  esperado pela organização.
                </p>
              </div>

              <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-7">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-teal-500/20 flex items-center justify-center mb-5">
                  <Code2 className="h-6 w-6 text-cyan-400" />
                </div>

                <h3 className="text-xl font-semibold mb-3">Arquitetura e desenvolvimento</h3>

                <p className="text-slate-400 leading-relaxed">
                  Participação direta na definição técnica, construção, integração e evolução das
                  soluções desenvolvidas.
                </p>
              </div>

              <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-7">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-teal-500/20 flex items-center justify-center mb-5">
                  <Building2 className="h-6 w-6 text-cyan-400" />
                </div>

                <h3 className="text-xl font-semibold mb-3">Estrutura da WCOM</h3>

                <p className="text-slate-400 leading-relaxed">
                  O trabalho pessoal é apoiado pela experiência, pelos produtos e pela estrutura
                  empresarial da WCOM Digital.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-slate-950">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-cyan-950/30 via-slate-950 to-slate-950" />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Tem um projeto ou um problema que precisa de solução?
            </h2>

            <p className="text-lg text-slate-400 mb-10">
              Vamos conversar diretamente sobre o seu cenário e avaliar a melhor forma de transformar
              a necessidade em uma solução viável.
            </p>

            <a
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-semibold hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="h-5 w-5" />
              Falar com Wamberto
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} WCOM Digital. Todos os direitos reservados.
          </p>

          <a
            href="/"
            className="text-sm text-slate-400 hover:text-cyan-400 transition-colors"
          >
            Voltar para wcom.digital
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Wamberto;