import { useEffect, useState } from "react";
import Logo from "./assets/WhatsApp Image 2026-04-15 at 18.51.46.jpeg";
import "./App.css";

export default function Portfolio() {
  const [projetos, setProjetos] = useState([]);

  useEffect(() => {
    const lista = [
      {
        nome: "Planejador de Aulas Inteligente",
        descricao: "Sistema para criação de planos de aula personalizados, com sugestões de atividades e organização semanal.",
        link: "#"
      },
      {
        nome: "Diário de Classe Digital",
        descricao: "Aplicação para registro de presença, notas e acompanhamento do desempenho dos alunos.",
        link: "#"
      },
      {
        nome: "Banco de Atividades Pedagógicas",
        descricao: "Plataforma para cadastro e compartilhamento de atividades educacionais entre professores.",
        link: "#"
      },
      {
        nome: "Sistema de Avaliação Formativa",
        descricao: "Ferramenta para criação de avaliações com feedback contínuo e acompanhamento em tempo real.",
        link: "#"
      }
    ];

    setProjetos(lista);
  }, []);

  return (
    <div>
      <header>
        <nav className="container">
          <h1>Maria Emília Mendes Reis</h1>
          <ul>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#projetos">Projetos</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
      </header>

      <section className="hero container">
        <img src={Logo} alt="Foto" className="foto" />
        <h2>Professora</h2>
        <p>Educação transformando vidas através do conhecimento.</p>
      </section>

      <section id="sobre" className="container">
        <h2>Sobre Mim</h2>
        <p>
          Sou professora dedicada e apaixonada pela educação. Busco aplicar metodologias inovadoras e utilizar a tecnologia para melhorar o processo de ensino-aprendizagem.
        </p>
        <p>
          Tenho experiência com planejamento de aulas, desenvolvimento de atividades e acompanhamento do desempenho dos alunos.
        </p>
      </section>

      <section id="projetos" className="container">
        <h2>Meus Projetos</h2>
        <div className="grid">
          {projetos.map((p, i) => (
            <div key={i} className="card">
              <h3>{p.nome}</h3>
              <p>{p.descricao}</p>
              <a href={p.link}>Ver Projeto</a>
            </div>
          ))}
        </div>
      </section>

      <footer id="contato">
        <p>© 2026 - Maria Emília Mendes Reis | Contato: emiliareis4@gmail.com</p>
      </footer>
    </div>
  );
}