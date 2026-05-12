/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Leaf, 
  Droplets, 
  Trash2, 
  ShoppingBag, 
  MapPin, 
  Instagram, 
  Twitter, 
  Facebook, 
  ArrowRight,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const products = [
    {
      id: 1,
      name: "Garrafa de Vidro & Bambu",
      price: "R$ 89,00",
      category: "Acessórios",
      image: "https://picsum.photos/seed/bottle/600/800"
    },
    {
      id: 2,
      name: "Sacola de Algodão Orgânico",
      price: "R$ 45,00",
      category: "Bolsas",
      image: "https://picsum.photos/seed/bag/600/800"
    },
    {
      id: 3,
      name: "Kit de Sabonetes Veganos",
      price: "R$ 62,00",
      category: "Cuidados",
      image: "https://picsum.photos/seed/soap/600/800"
    },
    {
      id: 4,
      name: "Escovas de Bambu",
      price: "R$ 35,00",
      category: "Higiene",
      image: "https://picsum.photos/seed/toothbrush/600/800"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className="min-h-screen bg-brand-page text-brand-dark">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-brand-border">
        <div className="max-w-[1440px] mx-auto px-12 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-forest rounded-full flex items-center justify-center text-white font-bold text-sm">V</div>
            <span className="text-xl font-bold tracking-tight uppercase">VERDEVA</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-12 items-center">
            <a href="#" className="nav-link-active">Home</a>
            <a href="#" className="nav-link">Coleção</a>
            <a href="#" className="nav-link">Filosofia</a>
            <a href="#" className="nav-link">Contato</a>
          </div>

          <button className="hidden md:block px-6 py-2 bg-brand-dark text-white text-xs font-bold tracking-widest uppercase hover:bg-brand-forest transition-all">
            Loja Online
          </button>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white p-6 border-b border-brand-border"
          >
            <div className="flex flex-col gap-6">
              <a href="#" className="nav-link">Home</a>
              <a href="#" className="nav-link">Coleção</a>
              <a href="#" className="nav-link">Filosofia</a>
              <button className="bg-brand-dark text-white px-6 py-3 text-xs font-bold uppercase tracking-widest">
                Loja Online
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="pt-20 flex flex-col md:flex-row min-h-[85vh]">
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center border-r border-brand-border"
        >
          <div className="inline-block px-3 py-1 bg-brand-light text-brand-forest text-[10px] font-bold tracking-widest uppercase mb-8 w-fit">
            Sustentabilidade Consciente
          </div>
          <h1 className="text-5xl md:text-7xl font-sans font-light leading-[1.1] mb-10">
            O futuro é <span className="font-bold text-brand-forest italic">Ecológico</span><br/> e Elegante.
          </h1>
          <p className="text-lg text-stone-500 mb-12 max-w-md leading-relaxed">
            Descubra uma curadoria exclusiva de produtos que respeitam a natureza sem comprometer a sofisticação do seu estilo de vida.
          </p>
          <div className="flex flex-wrap items-center gap-8">
            <button className="px-10 py-5 bg-brand-forest text-white font-bold uppercase text-xs tracking-[0.2em] shadow-lg shadow-brand-forest/20 hover:bg-brand-dark transition-all">
              Explorar Catálogo
            </button>
            <button className="text-xs font-bold uppercase tracking-[0.2em] border-b-2 border-brand-dark pb-1 hover:text-brand-forest hover:border-brand-forest transition-colors">
              Nossa Missão
            </button>
          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="w-full md:w-1/2 bg-brand-light/50 flex items-center justify-center p-8 md:p-16"
        >
          <div className="grid grid-cols-2 grid-rows-2 gap-6 w-full h-full max-h-[600px] aspect-square">
            <div className="bg-brand-forest rounded-tr-[120px] flex flex-col justify-end p-8 text-white">
              <span className="text-5xl font-light mb-2">01.</span>
              <span className="text-xs uppercase tracking-widest font-bold opacity-80">Origem Orgânica</span>
            </div>
            <div className="bg-white border border-brand-border p-8 overflow-hidden group">
              <img 
                src="https://picsum.photos/seed/eco1/600/600" 
                alt="Eco product" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="bg-[#D7DFD6] flex items-center justify-center relative overflow-hidden group">
              <img 
                src="https://picsum.photos/seed/eco2/600/600" 
                alt="Eco texture" 
                className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-opacity" 
                referrerPolicy="no-referrer"
              />
              <div className="w-24 h-24 rounded-full border-[12px] border-brand-forest z-10"></div>
            </div>
            <div className="bg-brand-dark rounded-bl-[120px] p-8 text-white flex flex-col justify-between">
              <span className="text-xs uppercase tracking-widest opacity-60">Impacto Positivo</span>
              <div className="text-5xl font-bold leading-tight">
                -92%<br/>
                <span className="text-sm font-normal opacity-50 uppercase tracking-widest">Carbono</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Featured Categories/Grid */}
      <section className="border-y border-brand-border grid md:grid-cols-3 bg-white">
        {[
          { label: "Categorias", title: "Cuidado Pessoal", desc: "Ingredientes 100% naturais e biodegradáveis." },
          { label: "Materiais", title: "Acessórios de Bambu", desc: "Design minimalista com extração certificada." },
          { label: "Inovação", title: "Embalagens Zero", desc: "Soluções compostáveis e reutilizáveis." }
        ].map((item, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ backgroundColor: "rgba(247, 249, 246, 1)" }}
            className={`p-16 flex flex-col justify-center ${idx < 2 ? 'md:border-r border-brand-border' : ''} transition-colors duration-300`}
          >
            <span className="text-brand-forest text-[10px] font-bold uppercase tracking-widest mb-4">
              {item.label}
            </span>
            <h3 className="text-2xl font-medium mb-3">{item.title}</h3>
            <p className="text-sm text-stone-500 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Collection Section */}
      <section className="py-32 px-12 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <div className="inline-block px-3 py-1 bg-brand-light text-brand-forest text-[10px] font-bold tracking-widest uppercase mb-6">
              Curadoria Premium
            </div>
            <h2 className="text-5xl font-sans font-light italic leading-tight">Coleção Essencial</h2>
          </div>
          <button className="text-xs font-bold uppercase tracking-[0.2em] border-b-2 border-brand-dark pb-1 hover:text-brand-forest hover:border-brand-forest transition-all flex items-center gap-3 group">
            Ver Todos os Produtos
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12"
        >
          {products.map((product) => (
            <motion.div key={product.id} variants={itemVariants} className="group cursor-pointer">
              <div className="card-geometric overflow-hidden mb-8 aspect-[3/4] relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] font-bold uppercase tracking-widest border border-brand-border">
                  Eco-Ready
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-stone-400 text-[10px] uppercase tracking-widest mb-2">{product.category}</p>
                  <h4 className="text-xl font-medium mb-1 group-hover:text-brand-forest transition-colors">{product.name}</h4>
                  <p className="text-sm font-bold text-brand-forest tracking-tighter">{product.price}</p>
                </div>
                <button className="w-10 h-10 border border-brand-border flex items-center justify-center rounded-full group-hover:bg-brand-dark group-hover:text-white transition-all">
                  <ShoppingBag className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Philosophy Section - Geometric Pattern */}
      <section className="bg-brand-dark text-white py-32">
        <div className="max-w-[1440px] mx-auto px-12 grid md:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/philosophy/1000/1200" 
              alt="Sustainable life" 
              className="rounded-tr-[160px] w-full aspect-[4/5] object-cover border border-white/10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-brand-forest/20 rounded-full blur-3xl" />
          </div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-forest text-xs font-bold uppercase tracking-widest mb-8 block">Nossa Filosofia</span>
            <h2 className="text-5xl md:text-7xl font-sans font-light leading-[1.1] mb-12 italic">
              Ética e Estética em <span className="font-bold underline decoration-brand-forest underline-offset-8">Equilíbrio</span>.
            </h2>
            <div className="space-y-10 group">
              {[
                { icon: <Droplets />, title: "Pureza Mineral", desc: "Processo de fabricação sem aditivos sintéticos ou microplásticos." },
                { icon: <Trash2 />, title: "Ciclo de Volta", desc: "Sistemas de logística reversa e embalagens regenerativas." },
                { icon: <Leaf />, title: "Legado Verde", desc: "Cada compra contribui para projetos de reflorestamento verificado." }
              ].map((feature, i) => (
                <div key={i} className="flex gap-6 items-start pb-8 border-b border-white/10 last:border-0 hover:translate-x-2 transition-transform">
                  <div className="text-brand-forest shrink-0">{feature.icon}</div>
                  <div>
                    <h4 className="text-xl font-medium mb-2">{feature.title}</h4>
                    <p className="text-stone-400 text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter - Geometric Grid */}
      <section className="py-32 px-12 bg-white">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2 border border-brand-border overflow-hidden">
          <div className="p-12 md:p-24 border-r border-brand-border flex flex-col justify-center">
            <h2 className="text-4xl md:text-6xl font-light mb-10 leading-tight">
              O futuro é <span className="font-bold">coletivo</span>.
            </h2>
            <p className="text-stone-500 mb-12 text-lg">
              Assine nossa newsletter e acompanhe o progresso da nossa jornada sustentável.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="ENDEREÇO DE E-MAIL" 
                className="flex-1 border border-brand-border px-8 py-4 text-xs font-bold tracking-widest focus:outline-none focus:border-brand-forest transition-colors uppercase"
              />
              <button className="bg-brand-dark text-white px-10 py-4 text-xs font-bold tracking-widest uppercase hover:bg-brand-forest transition-all">
                Cadastrar
              </button>
            </div>
          </div>
          <div className="bg-brand-light flex items-center justify-center p-12 relative overflow-hidden group">
            <div className="grid grid-cols-6 grid-rows-6 gap-2 w-full h-full opacity-20 pointer-events-none">
              {Array.from({ length: 36 }).map((_, i) => (
                <div key={i} className="border border-brand-forest aspect-square"></div>
              ))}
            </div>
            <div className="absolute z-10 text-center">
              <Instagram className="w-12 h-12 text-brand-forest mx-auto mb-6 opacity-40 group-hover:opacity-100 transition-opacity" />
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-dark">Siga @VERDEVA</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-page border-t border-brand-border">
        <div className="max-w-[1440px] mx-auto grid md:grid-cols-4 border-b border-brand-border">
          <div className="p-12 border-r border-brand-border">
             <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 bg-brand-forest rounded-full flex items-center justify-center text-white font-bold text-sm">V</div>
              <span className="text-xl font-bold tracking-tight uppercase">VERDEVA</span>
            </div>
            <p className="text-xs text-stone-500 leading-loose mb-10 tracking-widest uppercase">
              Curadoria de design<br/>responsável para uma<br/>vida consciente.
            </p>
            <div className="flex gap-6">
              <Instagram className="w-4 h-4 cursor-pointer hover:text-brand-forest" />
              <Twitter className="w-4 h-4 cursor-pointer hover:text-brand-forest" />
              <Facebook className="w-4 h-4 cursor-pointer hover:text-brand-forest" />
            </div>
          </div>
          
          <div className="p-12 border-r border-brand-border">
            <h5 className="text-[10px] font-bold uppercase tracking-widest mb-10">Coleção</h5>
            <ul className="space-y-4 text-xs font-medium uppercase tracking-widest text-stone-400">
              <li><a href="#" className="hover:text-brand-forest transition-colors">Novidades</a></li>
              <li><a href="#" className="hover:text-brand-forest transition-colors">Acessórios</a></li>
              <li><a href="#" className="hover:text-brand-forest transition-colors">Banho & Spa</a></li>
              <li><a href="#" className="hover:text-brand-forest transition-colors">Cozinha Zero</a></li>
            </ul>
          </div>

          <div className="p-12 border-r border-brand-border">
            <h5 className="text-[10px] font-bold uppercase tracking-widest mb-10">Suporte</h5>
            <ul className="space-y-4 text-xs font-medium uppercase tracking-widest text-stone-400">
              <li><a href="#" className="hover:text-brand-forest transition-colors">Envios</a></li>
              <li><a href="#" className="hover:text-brand-forest transition-colors">Devoluções</a></li>
              <li><a href="#" className="hover:text-brand-forest transition-colors">Privacidade</a></li>
              <li><a href="#" className="hover:text-brand-forest transition-colors">Termos</a></li>
            </ul>
          </div>

          <div className="p-12">
            <h5 className="text-[10px] font-bold uppercase tracking-widest mb-10">Contato</h5>
            <div className="space-y-6 text-xs font-medium uppercase tracking-widest text-stone-400">
              <div className="flex gap-4">
                <MapPin className="w-4 h-4 text-brand-forest shrink-0" />
                <p className="leading-relaxed">Rua da Sustentabilidade, 123<br/>São Paulo, Brasil</p>
              </div>
              <p className="italic text-stone-500 lowercase font-serif">contato@verdeva.eco</p>
            </div>
          </div>
        </div>
        
        <div className="max-w-[1440px] mx-auto px-12 py-10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold tracking-widest uppercase text-stone-400">
          <p>© 2026 VERDEVA . ESTÉTICA CONSCIENTE</p>
          <p>Desenvolvido com respeito à Terra</p>
        </div>
      </footer>
    </div>
  );
}
