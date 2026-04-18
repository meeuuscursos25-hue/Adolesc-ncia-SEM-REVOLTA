import { motion } from 'motion/react';
import { Calendar, Clock, ArrowRight, Check, ChevronRight } from 'lucide-react';

function Hero() {
  return (
    <section className="bg-light pt-12 sm:pt-16 pb-16 sm:pb-20 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 text-secondary font-bold text-sm sm:text-base uppercase tracking-wider mb-6"
        >
          Dáphne convida você para
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-black leading-[1.1] tracking-tight text-dark mb-6 max-w-3xl"
        >
          Adolescência <br/>
          <span className="text-secondary bg-secondary/10 px-4 py-1 rounded-xl inline-block mt-2 tracking-tighter">SEM REVOLTA</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-dark max-w-2xl leading-relaxed mb-10 font-medium px-2 sm:px-0"
        >
          A aula gratuita que vai te mostrar como não perder seu filho na adolescência, antes que seja tarde demais.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="w-full max-w-2xl bg-white rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.04)] overflow-hidden mb-10 border border-black/5"
        >
            <div className="p-6 sm:p-8 pb-5 sm:pb-6 border-b border-black/5 flex flex-col sm:flex-row items-center justify-center gap-6">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                        <Calendar className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                        <p className="font-bold text-dark leading-none mb-1 text-lg">5 de Maio</p>
                        <p className="text-sm font-medium text-dark/60">Segunda-feira</p>
                    </div>
                </div>
                <div className="hidden sm:block w-px h-10 bg-black/10"></div>
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                        <Clock className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                        <p className="font-bold text-dark leading-none mb-1 text-lg">20h00</p>
                        <p className="text-sm font-medium text-dark/60">Ao Vivo e Online</p>
                    </div>
                </div>
            </div>
            <div className="bg-light p-4">
                <p className="text-xs sm:text-sm font-bold text-dark/70 uppercase tracking-widest">+ Plantão de Dúvidas</p>
            </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="w-full sm:w-auto flex flex-col items-center"
        >
          <a id="btn-cta" href="https://chat.whatsapp.com/HnRmYZw15B3Ebhf6VmXMYD?mode=gi_t" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full sm:w-auto bg-secondary hover:bg-secondary-hover text-white font-heading font-black text-base sm:text-lg md:text-xl px-8 sm:px-12 py-5 rounded-full uppercase shadow-[0_8px_20px_rgba(237,61,101,0.3)] transition-all hover:-translate-y-1">
            <span className="pointer-events-none">Quero Minha Vaga Gratuita</span> <ArrowRight className="ml-2 w-5 h-5 sm:w-6 sm:h-6 shrink-0 pointer-events-none" />
          </a>
          <span className="block text-xs sm:text-sm font-semibold text-dark/40 mt-4 tracking-wide">
             Garantia Incondicional de 100% Gratuito
          </span>
        </motion.div>
      </div>
    </section>
  );
}

function SectionPattern() {
  return (
    <section className="bg-primary text-white py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-dark rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
      <div className="max-w-4xl mx-auto text-left sm:text-center relative z-10">
        <p className="font-sans text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-yellow mb-6">O que ninguém te conta</p>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-6 sm:mb-8 text-balance">
          Nem todo adolescente é revoltado.<br />
          Mas todo adolescente revoltado… <br />
          <span className="text-yellow">seguiu um padrão.</span>
        </h2>
        
        <p className="text-base sm:text-lg md:text-xl text-white/90 font-medium max-w-3xl mx-auto mb-12 sm:mb-16 leading-relaxed text-left sm:text-center">
          E o problema é que esse padrão é silencioso. Você não percebe quando começa. Só percebe quando já está dentro dele.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 text-left">
          {[
            'Quando ele não te escuta mais… você acha que é "fase".',
            'Quando responde com grosseria… você pensa "logo passa".',
            'Quando prefere qualquer pessoa menos você… a dor aperta, mas você espera.',
            'Quando os amigos passam a ter mais influência do que a família… você tenta controlar, e ele se distancia mais ainda.'
          ].map((text, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1 }}
              className="bg-primary-dark rounded-[1.25rem] sm:rounded-2xl p-5 sm:p-8 flex items-start gap-4 border border-white/5"
            >
              <div className="flex w-10 h-10 sm:w-12 sm:h-12 mt-1 sm:mt-0 rounded-full bg-yellow text-primary items-center justify-center shrink-0">
                <Check className="w-5 h-5 sm:w-6 sm:h-6 stroke-[3px]" />
              </div>
              <p className="font-medium text-[16px] sm:text-lg leading-relaxed text-white/90 pt-0.5 sm:pt-0">{text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 p-6 sm:p-8 md:p-10 bg-white text-dark rounded-3xl shadow-2xl mx-auto max-w-3xl text-center"
        >
          <p className="font-heading text-[19px] sm:text-xl md:text-2xl font-bold leading-relaxed text-balance">
            E é aqui que a maioria das mães se perde. Porque quando elas percebem, já não é mais sobre <span className="text-secondary underline decoration-secondary decoration-4 underline-offset-4">educar</span>. É sobre <span className="text-secondary underline decoration-secondary decoration-4 underline-offset-4">correr atrás do prejuízo</span>.
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-14 flex justify-center w-full">
          <a id="btn-cta" href="https://chat.whatsapp.com/HnRmYZw15B3Ebhf6VmXMYD?mode=gi_t" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full sm:w-auto bg-secondary hover:bg-secondary-hover text-white font-heading font-black text-base sm:text-lg md:text-xl px-8 sm:px-12 py-5 rounded-full uppercase shadow-[0_8px_20px_rgba(237,61,101,0.3)] transition-all hover:-translate-y-1">
            <span className="pointer-events-none">Quero Minha Vaga Gratuita</span> <ArrowRight className="ml-2 w-5 h-5 sm:w-6 sm:h-6 shrink-0 pointer-events-none" />
          </a>
        </div>
      </div>
    </section>
  );
}

function TruthsSection() {
  const truths = [
    { title: "Adolescência não destrói relação.", desc: "Ela só revela o que foi construído (ou negligenciado) antes dela chegar." },
    { title: "Alguém vai ocupar esse lugar.", desc: "Quando você perde influência, esse 'alguém' pode ser qualquer coisa: amigos, redes, pessoas que você não conhece." },
    { title: "Controle afasta.", desc: "Quanto mais você tenta controlar, mais ele se distancia. Controle gera resistência. Autoridade gera respeito." },
    { title: "Se você não conduz, o mundo conduz.", desc: "Seu filho vai ser formado por alguém. A questão é: vai ser por você, ou por qualquer um?" }
  ];

  return (
    <section className="bg-white py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-left sm:text-center mb-12 sm:mb-16">
          <span className="text-secondary font-bold tracking-[0.2em] text-xs sm:text-sm uppercase mb-4 inline-block">Antes que seja tarde demais</span>
          <h2 className="font-heading text-3xl md:text-5xl font-black text-dark leading-tight text-balance">
            Seu filho não se afasta de repente.<br />
            Ele vai sendo <span className="text-secondary">perdido aos poucos.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {truths.map((truth, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1 }}
              className="bg-light border border-black/5 hover:border-secondary/20 transition-colors rounded-3xl p-6 sm:p-8 md:p-10 flex flex-col h-full shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(238,68,108,0.05)] text-left"
            >
              <div className="flex items-start sm:items-center gap-4 mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-pink-light text-secondary rounded-full flex justify-center items-center font-heading font-black text-lg sm:text-xl shrink-0">
                  {idx + 1}
                </div>
                <h3 className="font-heading font-bold text-[19px] sm:text-xl text-dark leading-snug mt-1.5 sm:mt-0">{truth.title}</h3>
              </div>
              <p className="text-dark/70 font-medium leading-relaxed text-[16px] sm:text-[17px]">{truth.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 sm:mt-14 flex justify-center w-full">
          <a id="btn-cta" href="https://chat.whatsapp.com/HnRmYZw15B3Ebhf6VmXMYD?mode=gi_t" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full sm:w-auto bg-secondary hover:bg-secondary-hover text-white font-heading font-black text-base sm:text-lg md:text-xl px-8 sm:px-12 py-5 rounded-full uppercase shadow-[0_8px_20px_rgba(237,61,101,0.3)] transition-all hover:-translate-y-1">
            <span className="pointer-events-none">Quero Minha Vaga Gratuita</span> <ArrowRight className="ml-2 w-5 h-5 sm:w-6 sm:h-6 shrink-0 pointer-events-none" />
          </a>
        </div>
      </div>
    </section>
  );
}

function LearnSection() {
  const points = [
    { title: "Os erros silenciosos que constroem um adolescente revoltado", desc: "Comportamentos cotidianos seus que você não percebe." },
    { title: "O que faz um filho se afastar emocionalmente de você", desc: "Não é a adolescência. É um processo que começa muito antes." },
    { title: "Por que tentar controlar afasta ele de você", desc: "O que fazer no lugar do controle pra manter autoridade de verdade." },
    { title: "O que ajustar agora pra não perder autoridade", desc: "Antes que a adolescência chegue e revele o que foi construído." }
  ];

  return (
    <section className="bg-primary py-16 sm:py-24 px-4 sm:px-6 relative z-0">
      <div className="absolute top-0 inset-x-0 h-6 sm:h-10 bg-white rounded-b-[100%] z-[-1]"></div>
      
      <div className="max-w-4xl mx-auto pt-8">
        <div className="text-left sm:text-center mb-12 sm:mb-16">
          <p className="text-yellow font-bold text-xs sm:text-sm tracking-[0.2em] uppercase mb-4">Aula Prática · Sem Teoria Vazia</p>
          <h2 className="font-heading text-3xl md:text-5xl font-black text-white mb-6 leading-tight text-balance">
            Passo a passo para você aprender a<br /><span className="text-yellow">lidar com seu filho</span> hoje.
          </h2>
          <p className="text-white/80 text-base sm:text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed text-left sm:text-center">
            Cada ponto da aula foi pensado para você sair sabendo o que mudar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-12 sm:mb-16 text-left">
          {points.map((point, idx) => (
            <div key={idx} className="bg-white rounded-[1.25rem] sm:rounded-3xl p-6 sm:p-8 shadow-md border border-white/10 flex items-start gap-4 sm:gap-5 hover:-translate-y-1 transition-transform">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-yellow flex items-center justify-center shrink-0 text-dark">
                <Check className="w-5 h-5 sm:w-6 sm:h-6 stroke-[3px]" />
              </div>
              <div className="pt-1 sm:pt-0">
                <h3 className="text-dark font-bold text-[17px] sm:text-lg mb-2 leading-snug">{point.title}</h3>
                <p className="text-dark/70 text-sm sm:text-[15px] font-medium leading-relaxed">{point.desc}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="bg-primary-dark text-white p-6 sm:p-8 md:p-12 rounded-3xl text-left sm:text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary rounded-full blur-2xl opacity-40"></div>
            <p className="font-heading font-bold text-[19px] sm:text-xl md:text-3xl leading-relaxed relative z-10 text-white">
              "Essa aula não é sobre controlar o adolescente. É sobre entender como a sua forma de <span className="text-yellow">agir hoje</span> define o tipo de adolescente que seu filho vai se tornar."
            </p>
        </div>

        <div className="mt-10 sm:mt-14 flex justify-center w-full">
          <a id="btn-cta" href="https://chat.whatsapp.com/HnRmYZw15B3Ebhf6VmXMYD?mode=gi_t" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full sm:w-auto bg-secondary hover:bg-secondary-hover text-white font-heading font-black text-base sm:text-lg md:text-xl px-8 sm:px-12 py-5 rounded-full uppercase shadow-[0_8px_20px_rgba(237,61,101,0.3)] transition-all hover:-translate-y-1 relative z-10">
            <span className="pointer-events-none">Quero Minha Vaga Gratuita</span> <ArrowRight className="ml-2 w-5 h-5 sm:w-6 sm:h-6 shrink-0 pointer-events-none" />
          </a>
        </div>
      </div>
      <div className="absolute bottom-0 inset-x-0 h-6 sm:h-10 bg-white rounded-t-[100%] z-[-1]"></div>
    </section>
  );
}

function WhoIsForSection() {
  return (
    <section className="bg-white py-16 sm:py-24 px-4 sm:px-6 pt-24 sm:pt-32">
      <div className="max-w-3xl mx-auto">
        <div className="text-left sm:text-center mb-10 sm:mb-12">
          <p className="font-sans text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-secondary mb-4">Isso é para você</p>
          <h2 className="font-heading text-3xl md:text-5xl font-black leading-tight text-dark">
            Você se vê em alguma dessas situações?
          </h2>
        </div>

        <div className="space-y-4 mb-12 sm:mb-16">
          {[
            "Sente que já está perdendo espaço na vida do seu filho e não sabe como reconquistar.",
            "Percebe mudanças de comportamento nele, mas não sabe como agir sem criar mais conflito.",
            "Tem medo da adolescência, do que pode acontecer, de quem ele pode se tornar.",
            "Não quer criar um filho distante, revoltado ou influenciável por qualquer pessoa.",
            "Quer manter conexão, respeito e influência mesmo com ele ganhando independência."
          ].map((text, idx) => (
            <div key={idx} className="flex gap-4 sm:gap-6 items-start p-5 sm:p-6 md:p-8 bg-pink-light rounded-2xl group/item">
              <div className="w-10 h-10 mt-0.5 sm:mt-0 sm:self-center rounded-full bg-secondary flex justify-center items-center shrink-0 shadow-lg text-white">
                <ChevronRight className="w-6 h-6 stroke-[3px]" />
              </div>
              <p className="text-[16px] sm:text-lg text-dark font-medium leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <div className="p-6 sm:p-8 md:p-10 bg-yellow-light rounded-3xl text-left sm:text-center">
          <p className="text-[19px] sm:text-xl md:text-2xl font-bold text-dark leading-relaxed text-balance">
            Você não precisa esperar a situação piorar para agir.<br />
            <strong className="font-black text-secondary">Mas precisa agir antes que seja tarde.</strong>
          </p>
        </div>

        <div className="mt-10 sm:mt-14 flex justify-center w-full">
          <a id="btn-cta" href="https://chat.whatsapp.com/HnRmYZw15B3Ebhf6VmXMYD?mode=gi_t" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full sm:w-auto bg-secondary hover:bg-secondary-hover text-white font-heading font-black text-base sm:text-lg md:text-xl px-8 sm:px-12 py-5 rounded-full uppercase shadow-[0_8px_20px_rgba(237,61,101,0.3)] transition-all hover:-translate-y-1">
            <span className="pointer-events-none">Quero Minha Vaga Gratuita</span> <ArrowRight className="ml-2 w-5 h-5 sm:w-6 sm:h-6 shrink-0 pointer-events-none" />
          </a>
        </div>
      </div>
    </section>
  );
}

function ConsequenceSection() {
  return (
    <section className="bg-pink-light py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto text-left sm:text-center">
        <h2 className="font-heading text-3xl md:text-5xl font-black text-secondary leading-tight mb-6">
          Se nada mudar, a tendência é piorar.
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-dark/80 font-medium mb-10 sm:mb-12 max-w-2xl mx-auto leading-relaxed text-left sm:text-center">
          Se você continuar fazendo o que a maioria das mães faz, é isso que tende a acontecer:
        </p>

        <div className="grid gap-3 sm:gap-4 text-left max-w-2xl mx-auto mb-12 sm:mb-16">
          {[
            "Seu filho vai buscar referência fora de casa",
            "Vai ouvir mais os amigos do que você",
            "Vai esconder coisas e você vai descobrir quando já for tarde",
            "Vai te enfrentar cada vez mais, com cada vez menos filtro",
            "Você vai se sentir cada vez mais distante de quem você ama."
          ].map((text, idx) => (
            <div key={idx} className="flex items-start sm:items-center gap-4 sm:gap-5 bg-white p-5 sm:p-6 rounded-[1.25rem] sm:rounded-2xl shadow-sm border border-secondary/5">
              <div className="flex w-10 h-10 mt-0.5 sm:mt-0 bg-secondary/10 text-secondary rounded-full items-center justify-center font-bold text-lg shrink-0">
                {idx+1}
              </div>
              <span className="font-medium text-[16px] sm:text-lg text-dark/90 leading-snug pt-1.5 sm:pt-0">{text}</span>
            </div>
          ))}
        </div>

        <div className="bg-secondary text-white p-6 sm:p-8 md:p-12 rounded-3xl shadow-xl text-left sm:text-center tracking-wide">
          <p className="text-[17px] sm:text-xl md:text-2xl font-medium leading-relaxed">
            <strong className="font-black block text-[22px] sm:text-2xl md:text-3xl mb-3 sm:mb-4">O mais perigoso:</strong> você pode estar construindo isso sem perceber. Não por falta de amor. Por falta das ferramentas certas.
          </p>
        </div>

        <div className="mt-10 sm:mt-14 flex justify-center w-full">
          <a id="btn-cta" href="https://chat.whatsapp.com/HnRmYZw15B3Ebhf6VmXMYD?mode=gi_t" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full sm:w-auto bg-secondary hover:bg-secondary-hover text-white font-heading font-black text-base sm:text-lg md:text-xl px-8 sm:px-12 py-5 rounded-full uppercase shadow-[0_8px_20px_rgba(237,61,101,0.3)] transition-all hover:-translate-y-1">
            <span className="pointer-events-none">Quero Minha Vaga Gratuita</span> <ArrowRight className="ml-2 w-5 h-5 sm:w-6 sm:h-6 shrink-0 pointer-events-none" />
          </a>
        </div>
      </div>
    </section>
  );
}

function AuthorSection() {
  return (
    <section className="bg-white py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 lg:gap-20 items-center md:items-start text-left">
        <div className="shrink-0 w-56 h-56 md:w-80 md:h-80 mx-auto md:mx-0 bg-light rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden relative shadow-2xl border border-black/5">
           <img 
            src="https://i.postimg.cc/TY20fTtz/DAPHNE-LUCCHESI-BOSS-(8).webp" 
            alt="Dáphne" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
        </div>

        <div className="flex-1 w-full text-left">
          <p className="text-secondary font-bold text-xs sm:text-sm tracking-[0.2em] uppercase mb-4">Prazer,</p>
          <h3 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-dark mb-4">Dáphne Lucchesi</h3>
          <p className="text-primary font-bold text-[17px] sm:text-lg mb-6 sm:mb-8 leading-snug">
            Pedagoga, especialista em Neurociência, Inteligência Emocional.
          </p>
          
          <div className="space-y-4 text-dark/70 font-medium mb-10 text-[16px] sm:text-[17px] leading-relaxed text-left inline-block w-full">
            <p>Mãe de três filhas, criadora do método de inteligência emocional mais transformador para mães do Brasil.</p>
            <p>Deixou a sala de aula para se dedicar integralmente à saúde mental das mães e à criação dos filhos através de uma educação respeitosa, compartilhando o que ensina com base em suas experiências.</p>
            <p>Ela é a prova viva de que é possível deixar de viver uma maternidade com exaustão e estresse.</p>
          </div>

          <div className="pt-8 border-t border-black/10 text-left">
             <div>
                <p className="font-heading font-black text-3xl md:text-4xl text-primary">+1.000</p>
                <p className="text-[13px] sm:text-sm font-bold text-dark/50 mt-1 sm:mt-2 uppercase tracking-wider">Mães<br/>Ajudadas</p>
             </div>
          </div>

          <div className="mt-10 sm:mt-12 flex justify-center md:justify-start w-full">
            <a id="btn-cta" href="https://chat.whatsapp.com/HnRmYZw15B3Ebhf6VmXMYD?mode=gi_t" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full sm:w-auto bg-secondary hover:bg-secondary-hover text-white font-heading font-black text-base sm:text-lg md:text-xl px-8 sm:px-12 py-5 rounded-full uppercase shadow-[0_8px_20px_rgba(237,61,101,0.3)] transition-all hover:-translate-y-1">
              <span className="pointer-events-none">Quero Minha Vaga Gratuita</span> <ArrowRight className="ml-2 w-5 h-5 sm:w-6 sm:h-6 shrink-0 pointer-events-none" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTASection() {
  return (
    <section id="inscricao" className="bg-darker py-16 sm:py-24 px-4 sm:px-6 text-center text-white relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-white/10"></div>
      
      <div className="max-w-3xl mx-auto text-left sm:text-center">
        <p className="font-sans text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-secondary mb-4 sm:mb-6">Ainda tem Dúvida?</p>
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-10 sm:mb-12 leading-tight">
          Você pode não perder seu filho pra ele crescer.
        </h2>

        <div className="bg-dark rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-8 md:p-12 mb-10 sm:mb-12 border border-white/5 shadow-2xl relative overflow-hidden text-left sm:text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
            
            <h3 className="font-heading font-black text-2xl md:text-3xl mb-8 sm:mb-10 text-white/90">Aula Gratuita</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-left mb-10 sm:mb-12">
                <div>
                   <p className="text-white/40 text-[11px] sm:text-xs font-bold uppercase tracking-widest mb-1 sm:mb-2">Data</p>
                   <p className="font-bold text-[17px] sm:text-xl text-yellow">5 de Maio</p>
                </div>
                <div>
                   <p className="text-white/40 text-[11px] sm:text-xs font-bold uppercase tracking-widest mb-1 sm:mb-2">Horário</p>
                   <p className="font-bold text-[17px] sm:text-xl text-yellow">20h00</p>
                </div>
                <div>
                   <p className="text-white/40 text-[11px] sm:text-xs font-bold uppercase tracking-widest mb-1 sm:mb-2">Formato</p>
                   <p className="font-bold text-[17px] sm:text-xl text-yellow">Ao Vivo</p>
                </div>
                <div>
                   <p className="text-white/40 text-[11px] sm:text-xs font-bold uppercase tracking-widest mb-1 sm:mb-2">Valor</p>
                   <p className="font-bold text-[17px] sm:text-xl text-[#00E676] uppercase">Gratuito</p>
                </div>
            </div>

            <a id="btn-cta" href="https://chat.whatsapp.com/HnRmYZw15B3Ebhf6VmXMYD?mode=gi_t" target="_blank" rel="noopener noreferrer" className="flex flex-col sm:flex-row items-center justify-center w-full bg-secondary hover:bg-secondary-hover text-white font-heading font-black text-[15px] sm:text-lg md:text-xl px-6 sm:px-8 py-5 sm:py-6 rounded-[2rem] sm:rounded-full uppercase shadow-[0_4px_30px_rgba(238,68,108,0.3)] transition-transform hover:-translate-y-1 relative z-10">
                <span className="text-center pointer-events-none">SIM, QUERO TRANSFORMAR MINHA RELAÇÃO</span>
                <Check className="hidden sm:block ml-3 w-6 h-6 stroke-[3px] shrink-0 pointer-events-none" />
            </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-black py-12 sm:py-16 text-center text-white/40 text-[12px] sm:text-[13px] border-t border-white/10 font-medium">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 px-4 sm:px-6">
        <h3 className="font-heading font-black text-lg sm:text-xl text-white/90">Dáphne Educar</h3>
        <div className="flex gap-4 sm:gap-6">
           <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
           <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
        </div>
        <p>© {new Date().getFullYear()} Dáphne Educar · Todos os direitos Reservados</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="font-sans text-dark min-h-screen bg-light selection:bg-secondary selection:text-white overflow-x-hidden">
      <Hero />
      <SectionPattern />
      <TruthsSection />
      <LearnSection />
      <WhoIsForSection />
      <ConsequenceSection />
      <AuthorSection />
      <FinalCTASection />
      <Footer />
    </div>
  );
}
