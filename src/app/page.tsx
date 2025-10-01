export default function Portfolio() {
  return (
    <main className="min-h-screen text-gray-100" id="main">

      <header className="p-6 bg-(--semitransparent-background) shadow-lg sticky top-0 z-10 border-b border-gray-500 backdrop-blur-lg">
        <nav className="max-w-5xl mx-auto flex gap-[24px] justify-center space-x-6 text-gray-300">
          <a href="#main" className="hover:text-blue-400 transition-colors">Sobre mim</a>
          <a href="#experience" className="hover:text-blue-400 transition-colors">Experiência</a>
          <a href="#skills" className="hover:text-blue-400 transition-colors">Habilidades</a>
          <a href="#projects" className="hover:text-blue-400 transition-colors">Projetos</a>
          <a href="#contact" className="hover:text-blue-400 transition-colors">Contato</a>
        </nav>
      </header>

      {/* About */}
      <section id="about" className="py-20 bg-gradient-to-b from-(--background) to-(--background-gray)">
        <div className="max-w-5xl mx-auto flex justify-between p-[24px] border-1 border-gray-500 gap-[48px]">
          <div className="flex flex-col">
            <h1 className="text-5xl font-bold text-blue-400">Pedro Henrique</h1>
            <p>Desenvolvedor Front-end - Nextjs/SvelteKit</p>
            <p className="leading-relaxed text-gray-300 mt-[48px]">
              Sou desenvolvedor front-end com experiência em <b>React.js, Next.js e SvelteKit</b>, especializado em criar <b>interfaces modernas, responsivas e de alta performance.</b> <br /><br />
              Durante minha trajetória, atuei no desenvolvimento de sites imobiliários, trabalhando lado a lado com designers no <b>Figma</b>, realizando integrações com <b>APIs RESTful</b> e contribuindo com <b>code reviews</b> e boas práticas como <b>SSR e Clean Code</b>.
              Além da experiência profissional, mantenho projetos pessoais em Next.js, explorando novas tecnologias e aprimorando minhas habilidades. Tenho também vivência em <b>UI/UX e design gráfico</b>, com domínio em ferramentas como <b>Figma, Photoshop e Canva</b>, o que me permite unir <b>programação e design</b> para entregar soluções completas.
              <br /><br />
              Sou apaixonado por tecnologia, criatividade e inovação, sempre em busca de evoluir e transformar ideias em produtos digitais que geram valor.
            </p>
          </div>
          <img src="/me.jpeg" alt="profile image" className="h-164 shadow-lg border-1 border-gray-500" />
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-20 scroll-mt-[20px] border-t-1 border-gray-500">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold mb-8 text-blue-400">Experiência Profissional</h3>
          <div className="mb-10">
            <h4 className="font-semibold text-lg">Desenvolvedor Front-end Júnior – React.js / Next.js</h4>
            <p className="text-sm text-gray-400">Cantto | 1 ano (Remoto)</p>
            <ul className="list-disc list-inside mt-3 space-y-2 text-gray-300">
              <li>Desenvolvimento de interfaces responsivas para sites imobiliários.</li>
              <li>Integração de APIs RESTful, documentação e testes de componentes.</li>
              <li>Code reviews e suporte a novos membros da equipe.</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg">Designer de Mídias Sociais</h4>
            <p className="text-sm text-gray-400">Freelancer | 5 meses – Palmas-TO</p>
            <ul className="list-disc list-inside mt-3 space-y-2 text-gray-300">
              <li>Criação de materiais gráficos para campanhas políticas e jornal local.</li>
              <li>Desenvolvimento de cards para redes sociais otimizados para engajamento.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 bg-gray-950 scroll-mt-[20px] border-t-1 border-gray-500">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold mb-8 text-blue-400">Habilidades</h3>
          <div className="grid md:grid-cols-2 gap-8 text-gray-300">
            <div>
              <h4 className="font-semibold">Front-end</h4>
              <p>React.js, Next.js, SvelteKit, TypeScript, JavaScript, HTML5, CSS3</p>
            </div>
            <div>
              <h4 className="font-semibold">UI/UX & Design</h4>
              <p>Figma, Photoshop, Canva</p>
            </div>
            <div>
              <h4 className="font-semibold">Integrações & Boas Práticas</h4>
              <p>REST APIs, SSR, Clean Code, Git/GitHub Workflow</p>
            </div>
            <div>
              <h4 className="font-semibold">Soft Skills</h4>
              <p>Trabalho em equipe, comunicação, aprendizado contínuo</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 scroll-mt-[20px] border-t-1 border-gray-500">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold mb-8 text-blue-400">Projetos Pessoais</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-900 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="font-semibold text-lg">Aplicativo de Catálogo de Imóveis</h4>
              <p className="text-sm text-gray-400">Next.js + API externa + Autenticação JWT</p>
              <a href="https://github.com/PedroHAlvesN" className="text-blue-400 hover:underline mt-3 inline-block">Ver projeto</a>
            </div>
            <div className="p-6 bg-gray-900 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="font-semibold text-lg">Dashboard de Vendas</h4>
              <p className="text-sm text-gray-400">SvelteKit + Tailwind + Consumo de API</p>
              <a href="https://github.com/PedroHAlvesN" className="text-blue-400 hover:underline mt-3 inline-block">Ver projeto</a>
            </div>
            <div className="p-6 bg-gray-900 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="font-semibold text-lg">Portfólio Pessoal</h4>
              <p className="text-sm text-gray-400">Next.js + Figma</p>
              <a href="https://github.com/PedroHAlvesN" className="text-blue-400 hover:underline mt-3 inline-block">Ver projeto</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-8 bg-gray-950 text-gray-500 text-center border-t-1 border-gray-500">
        <h3 className="text-3xl font-bold mb-6 text-blue-400">Contato</h3>
        <p className="mb-6 text-gray-300">Vamos conversar sobre oportunidades? Entre em contato comigo:</p>
        <a href="mailto:pedro@email.com" className="px-8 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition">
          Enviar E-mail
        </a>
      </footer>
    </main>
  );
}
