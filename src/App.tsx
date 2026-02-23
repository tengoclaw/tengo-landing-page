import { useState } from 'react'

// ============================================
// ÁTOMOS (Atoms) - Componentes básicos
// ============================================

const Button = ({ children, variant = 'primary', className = '', onClick }: { 
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  className?: string
  onClick?: () => void
}) => {
  const baseStyles = "px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
  const variants = {
    primary: "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-xl",
    secondary: "bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg hover:shadow-xl",
    outline: "border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
  }
  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  )
}

const Input = ({ placeholder, value, onChange, type = 'text' }: {
  placeholder?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  type?: string
}) => (
  <input
    type={type}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
  />
)

// ============================================
// MOLÉCULAS (Molecules) - Componentes compostos
// ============================================

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/90 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
            <span className="text-white font-bold text-xl">T</span>
          </div>
          <span className="text-white font-bold text-xl">TENGO</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#sobre" className="text-gray-300 hover:text-white transition-colors">Sobre</a>
          <a href="#servicos" className="text-gray-300 hover:text-white transition-colors">Serviços</a>
          <a href="#valores" className="text-gray-300 hover:text-white transition-colors">Valores</a>
          <a href="#contato" className="text-gray-300 hover:text-white transition-colors">Contato</a>
        </div>
        
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>
      
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-t border-white/10 p-4">
          <div className="flex flex-col gap-4">
            <a href="#sobre" className="text-gray-300 hover:text-white">Sobre</a>
            <a href="#servicos" className="text-gray-300 hover:text-white">Serviços</a>
            <a href="#valores" className="text-gray-300 hover:text-white">Valores</a>
            <a href="#contato" className="text-gray-300 hover:text-white">Contato</a>
          </div>
        </div>
      )}
    </nav>
  )
}

const HeroSection = () => (
  <section className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920')] bg-cover bg-center opacity-10"></div>
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-slate-900"></div>
    
    <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
      <div className="inline-block px-4 py-2 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-400 text-sm mb-6">
        Tecnologia com Propósito
      </div>
      <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
        Inovando com
        <span className="block bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Valores e Confiança
        </span>
      </h1>
      <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
        Uma empresa de tecnologia fundada em princípios de qualidade, integridade e excelência. 
        Transformando ideias em soluções que inspiram.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button variant="primary">Começar Projeto</Button>
        <Button variant="outline">Saiba Mais</Button>
      </div>
    </div>
    
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
      <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  </section>
)

const ServiceCard = ({ icon, title, description }: { icon: string, title: string, description: string }) => (
  <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:-translate-y-2">
    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center mb-6 text-2xl">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
)

const ServicesSection = () => (
  <section id="servicos" className="py-24 px-6 bg-slate-900">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Nossas <span className="text-blue-500">Soluções</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Tecnologia de ponta para transformar seu negócio
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        <ServiceCard icon="💻" title="Desenvolvimento Web" description="Sites e aplicações web modernos, responsivos e de alta performance." />
        <ServiceCard icon="📱" title="Desenvolvimento Mobile" description="Apps nativos e híbridos para iOS e Android com experiência excepcional." />
        <ServiceCard icon="☁️" title="Soluções Cloud" description="Infraestrutura escalável e segura na nuvem para seu negócio." />
        <ServiceCard icon="🤖" title="Inteligência Artificial" description="Soluções de IA para automatizar processos e gerar insights valiosos." />
        <ServiceCard icon="🔒" title="Segurança Digital" description="Proteção completa para seus dados e sistemas." />
        <ServiceCard icon="⚡" title="Consultoria Tech" description="Assessoria especializada para transformar sua empresa." />
      </div>
    </div>
  </section>
)

const ValueCard = ({ number, title, description }: { number: string, title: string, description: string }) => (
  <div className="text-center p-8">
    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-3xl font-bold text-white mx-auto mb-6">
      {number}
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
)

const ValuesSection = () => (
  <section id="valores" className="py-24 px-6 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-purple-900/20"></div>
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Nossos <span className="text-purple-500">Valores</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto">Princípios que guiam cada decisão e projeto</p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        <ValueCard number="I" title="Integridade" description="Agimos com transparência e honestidade em todas as nossas relações." />
        <ValueCard number="II" title="Excelência" description="Buscamos a perfeição em cada detalhe de nossos projetos." />
        <ValueCard number="III" title="Confiança" description="Construtores de parcerias sólidas e duradouras." />
        <ValueCard number="IV" title="Qualidade" description="Standards elevados que superam expectativas." />
        <ValueCard number="V" title="Inovação" description="Sempre um passo à frente no mercado tech." />
        <ValueCard number="VI" title="União" description="A força do coletivo que impulsiona resultados." />
      </div>
    </div>
  </section>
)

const ContactForm = () => {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Obrigado ${name}! Em breve entraremos em contato pelo email: ${email}`)
    setEmail('')
    setName('')
    setMessage('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-gray-300 mb-2">Nome</label>
        <Input placeholder="Seu nome" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label className="block text-gray-300 mb-2">Email</label>
        <Input placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
      </div>
      <div>
        <label className="block text-gray-300 mb-2">Mensagem</label>
        <textarea
          placeholder="Sua mensagem..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors resize-none"
        />
      </div>
      <Button variant="primary" className="w-full">Enviar Mensagem</Button>
    </form>
  )
}

const ContactSection = () => (
  <section id="contato" className="py-24 px-6 bg-slate-900">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Vamos <span className="text-blue-500">Conversar</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto">Pronto para transformar sua ideia em realidade? Entre em contato!</p>
      </div>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">Informações de Contato</h3>
          <div className="space-y-4 text-gray-400">
            <p className="flex items-center gap-3"><span className="text-blue-500">📧</span> contato@tengo.com.br</p>
            <p className="flex items-center gap-3"><span className="text-blue-500">📍</span> São Paulo, Brasil</p>
            <p className="flex items-center gap-3"><span className="text-blue-500">📱</span> +55 (11) 99999-9999</p>
          </div>
        </div>
        <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
          <ContactForm />
        </div>
      </div>
    </div>
  </section>
)

const Footer = () => (
  <footer className="py-12 px-6 bg-slate-950 border-t border-white/10">
    <div className="max-w-7xl mx-auto text-center">
      <div className="flex items-center justify-center gap-2 mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
          <span className="text-white font-bold text-xl">T</span>
        </div>
        <span className="text-white font-bold text-xl">TENGO</span>
      </div>
      <p className="text-gray-500 mb-4">Tecnologia com valores. Qualidade com confiança.</p>
      <p className="text-gray-600 text-sm">© 2024 Tengo. Todos os direitos reservados.</p>
    </div>
  </footer>
)

const AboutSection = () => (
  <section id="sobre" className="py-24 px-6 bg-slate-800">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Quem é a <span className="text-blue-500">Tengo</span>?</h2>
          <p className="text-gray-300 text-lg mb-6 leading-relaxed">A Tengo é uma empresa de tecnologia que nasceu com um propósito diferente: unir inovação tecnológica com valores sólidos e atemporais.</p>
          <p className="text-gray-300 mb-8 leading-relaxed">Fundada por um empresario maçom, carregamos em nosso DNA os princípios de qualidade, confiança e excelência que guiam cada projeto que desenvolvemos.</p>
          <div className="flex gap-8">
            <div><div className="text-3xl font-bold text-blue-500">50+</div><div className="text-gray-400">Projetos</div></div>
            <div><div className="text-3xl font-bold text-purple-500">30+</div><div className="text-gray-400">Clientes</div></div>
            <div><div className="text-3xl font-bold text-blue-500">5+</div><div className="text-gray-400">Anos</div></div>
          </div>
        </div>
        <div className="relative">
          <div className="w-full h-80 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
            <span className="text-white text-6xl">🚀</span>
          </div>
        </div>
      </div>
    </div>
  </section>
)

// ============================================
// MAIN APP
// ============================================

function App() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ValuesSection />
      <ContactSection />
      <Footer />
    </div>
  )
}

export default App
