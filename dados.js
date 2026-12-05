/**
 * ARQUIVO CENTRAL DE CONTEÚDO DO PORTFÓLIO (PT-BR e EN)
 * Atualize textos, links, projetos e tecnologias apenas neste arquivo.
 */
const PORTFOLIO_DATA = {
  // =========================================================================
  // 1. SEUS LINKS E CONFIGURAÇÕES (PREENCHA OS CAMPOS ABAIXO)
  // =========================================================================
  perfil: {
    nome: "Erasmo Barros",
    nomeCompleto: "José Erasmo do Nascimento Barros Filho",
    github: "https://github.com/erasmobarros",
    linkedin: "https://www.linkedin.com/in/jose-erasmo/",
    curriculo: "assets/curriculo.pdf",
    email: "jose.barrofo@ufape.edu.br", 
    formspreeEndpoint: "https://formspree.io/f/xnpvakkl"
  },

  // =========================================================================
  // 2. TEXTOS DA INTERFACE (NAVEGAÇÃO, RÓTULOS E BOTÕES)
  // =========================================================================
  ui: {
    pt: {
      skipLink: "Pular para o conteúdo",
      pageTitle: "Erasmo Barros — Desenvolvedor Backend, Fullstack & Cloud",
      nav: {
        sobre: "Sobre",
        projetos: "Projetos",
        stack: "Stack",
        contato: "Contato"
      },
      cta: {
        verProjetos: "Ver projetos",
        github: "GitHub",
        linkedin: "LinkedIn",
        curriculo: "Currículo (PDF)"
      },
      sections: {
        sobreIndex: "01 // SOBRE",
        sobreTitle: "Sobre mim",
        projetosIndex: "02 // PROJETOS",
        projetosTitle: "Projetos em destaque",
        maisProjetosTitle: "Mais projetos",
        stackIndex: "03 // STACK",
        stackTitle: "Stack técnica",
        contatoIndex: "04 // CONTATO",
        contatoTitle: "Contato"
      },
      card: {
        problema: "Problema",
        solucao: "Solução",
        entrega: "Entrega",
        codigo: "Código",
        demo: "Demo ao vivo",
        emAndamento: "Em andamento"
      },
      contato: {
        lead: "Tem uma vaga de estágio, projeto ou quer trocar uma ideia sobre desenvolvimento? Me envie uma mensagem ou entre em contato pelos canais abaixo.",
        emailLabel: "E-mail",
        copiar: "Copiar e-mail",
        copiado: "Copiado!",
        nomeLabel: "Nome",
        nomePlaceholder: "Seu nome",
        emailInputLabel: "E-mail",
        emailPlaceholder: "voce@empresa.com",
        mensagemLabel: "Mensagem",
        mensagemPlaceholder: "Escreva sua mensagem...",
        enviar: "Enviar mensagem",
        enviando: "Enviando...",
        sucessoFormspree: "Mensagem enviada com sucesso. Obrigado pelo contato!",
        erroFormspree: "Não foi possível enviar agora. Tente pelo e-mail direto ao lado.",
        sucessoMailto: "Abrindo seu aplicativo de e-mail com a mensagem preenchida...",
        erroCampos: "Por favor, preencha nome, um e-mail válido e a mensagem."
      },
      footer: "© 2026 Erasmo Barros · Desenvolvido com HTML, CSS e JavaScript.",
      topo: "Topo ↑"
    },

    en: {
      skipLink: "Skip to content",
      pageTitle: "Erasmo Barros — Backend, Fullstack & Cloud Developer",
      nav: {
        sobre: "About",
        projetos: "Projects",
        stack: "Stack",
        contato: "Contact"
      },
      cta: {
        verProjetos: "View projects",
        github: "GitHub",
        linkedin: "LinkedIn",
        curriculo: "Resume (PDF)"
      },
      sections: {
        sobreIndex: "01 // ABOUT",
        sobreTitle: "About me",
        projetosIndex: "02 // PROJECTS",
        projetosTitle: "Featured projects",
        maisProjetosTitle: "More projects",
        stackIndex: "03 // STACK",
        stackTitle: "Tech stack",
        contatoIndex: "04 // CONTACT",
        contatoTitle: "Contact"
      },
      card: {
        problema: "Problem",
        solucao: "Solution",
        entrega: "Outcome",
        codigo: "Code",
        demo: "Live demo",
        emAndamento: "In progress"
      },
      contato: {
        lead: "Have an internship opportunity, a project, or want to connect about software engineering? Send a message or reach out through the channels below.",
        emailLabel: "Email",
        copiar: "Copy email",
        copiado: "Copied!",
        nomeLabel: "Name",
        nomePlaceholder: "Your name",
        emailInputLabel: "Email",
        emailPlaceholder: "you@company.com",
        mensagemLabel: "Message",
        mensagemPlaceholder: "Write your message...",
        enviar: "Send message",
        enviando: "Sending...",
        sucessoFormspree: "Message sent successfully. Thanks for reaching out!",
        erroFormspree: "Could not send right now. Please use the direct email beside the form.",
        sucessoMailto: "Opening your email client with the pre-filled message...",
        erroCampos: "Please fill in your name, a valid email, and a message."
      },
      footer: "© 2026 Erasmo Barros · Built with HTML, CSS, and JavaScript.",
      topo: "Top ↑"
    }
  },

  // =========================================================================
  // 3. HERO
  // =========================================================================
  hero: {
    pt: {
      status: "Aberto a oportunidades de estágio",
      headline: "Desenvolvimento backend, fullstack e nuvem para sistemas claros, escaláveis e bem estruturados.",
      bio: "Graduando em Ciência da Computação na UFAPE, em busca do primeiro estágio em programação. Desenvolvo APIs REST, aplicações web, arquiteturas serverless na AWS, soluções com IA e projetos no ecossistema Salesforce."
    },
    en: {
      status: "Open to internship opportunities",
      headline: "Backend, fullstack, and cloud development for clear, scalable, and well-structured systems.",
      bio: "Computer Science undergraduate at UFAPE seeking my first software engineering internship. I build REST APIs, web applications, AWS serverless architectures, AI solutions, and Salesforce applications."
    }
  },

  // =========================================================================
  // 4. SOBRE MIM
  // =========================================================================
  sobre: {
    pt: {
      paragrafos: [
        "Sou estudante de Ciência da Computação na Universidade Federal do Agreste de Pernambuco (UFAPE) e busco minha primeira oportunidade de estágio em desenvolvimento de software, com foco em backend, fullstack e computação em nuvem.",
        "Gosto de entender o problema antes de escolher a ferramenta: já construí desde APIs tipadas e serviços serverless na AWS até aplicações com IA generativa, modelos de visão computacional e fluxos corporativos no Salesforce. No longo prazo, tenho interesse na atuação como Forward Deployed Engineer (FDE), unindo engenharia de software e proximidade com quem usa o sistema, além de acompanhar de perto a aplicação de dados e software no automobilismo.",
        "No dia a dia, valorizo código legível, documentação clara e trabalho colaborativo em equipe."
      ],
      fatos: [
        { label: "Formação", valor: "Ciência da Computação — UFAPE" },
        { label: "Foco de Estágio", valor: "Backend, Fullstack & Cloud" },
        { label: "Idiomas", valor: "Português (Nativo) · Inglês (Intermediário)" },
        { label: "Interesse Futuro", valor: "Forward Deployed Engineer & Dados no Automobilismo" }
      ]
    },
    en: {
      paragrafos: [
        "I am a Computer Science student at the Federal University of the Agreste of Pernambuco (UFAPE), looking for my first software development internship focused on backend, fullstack, and cloud computing.",
        "I focus on understanding the problem before choosing the tool: my projects range from typed APIs and AWS serverless services to generative AI applications, computer vision models, and Salesforce business workflows. Long-term, I aim to grow toward a Forward Deployed Engineer (FDE) role—combining software engineering with close collaboration alongside end users—and explore software and data engineering in motorsport.",
        "In my daily workflow, I value readable code, clear documentation, and collaborative teamwork."
      ],
      fatos: [
        { label: "Education", valor: "B.Sc. in Computer Science — UFAPE" },
        { label: "Internship Focus", valor: "Backend, Fullstack & Cloud" },
        { label: "Languages", valor: "Portuguese (Native) · English (Intermediate)" },
        { label: "Long-term Interest", valor: "Forward Deployed Engineer & Motorsport Data" }
      ]
    }
  },

  // =========================================================================
  // 5. PROJETOS EM DESTAQUE (6 CARDS)
  // =========================================================================
  projetosDestaque: [
    {
      repoUrl: "https://github.com/erasmobarros/Desafio-tecnico-Estagio-em-Desenvolvimento",
      demoUrl: "",
      stack: ["Node.js", "TypeScript", "Fastify", "Zod", "React", "Vite"],
      pt: {
        categoria: "Fullstack & APIs",
        titulo: "Simulador de Empréstimo Consignado",
        problema: "Validar dados cadastrais e comparar condições de crédito consignado entre diferentes instituições financeiras de forma padronizada.",
        solucao: "Aplicação fullstack com backend em Node.js, TypeScript e Fastify (validação de schema com Zod e dígitos de CPF/CNPJ) integrado a dois gateways (Banco Alfa e Banco Beta) e interface em React com Vite.",
        entrega: "Fluxo completo de simulação ponta a ponta com validação no servidor e comparação direta entre propostas."
      },
      en: {
        categoria: "Fullstack & APIs",
        titulo: "Payroll Loan Simulator",
        problema: "Validate registration data and compare payroll loan terms across different financial institutions in a standardized way.",
        solucao: "Fullstack app featuring a Node.js, TypeScript, and Fastify backend (Zod schema validation and CPF/CNPJ check-digit verification) integrated with two gateways (Banco Alfa and Banco Beta) and a React + Vite frontend.",
        entrega: "End-to-end loan simulation workflow with server-side validation and side-by-side proposal comparison."
      }
    },
    {
      repoUrl: "https://github.com/erasmobarros/TCC_Escola_Da_Nuvem",
      demoUrl: "",
      stack: ["AWS CDK", "AWS Lambda", "API Gateway", "DynamoDB"],
      pt: {
        categoria: "Cloud & Infraestrutura como Código",
        titulo: "Contador de Acessos Serverless",
        problema: "Registrar e consultar métricas de acesso sem gerenciar servidores dedicados, mantendo baixo custo operacional e provisionamento reproduzível.",
        solucao: "Arquitetura serverless na AWS definida via Infraestrutura como Código com AWS CDK, expondo rotas HTTP pelo API Gateway integradas a funções Lambda e persistência no DynamoDB.",
        entrega: "Infraestrutura declarada em código, escalável sob demanda e pronta para deploy automatizado na nuvem."
      },
      en: {
        categoria: "Cloud & Infrastructure as Code",
        titulo: "Serverless Access Counter",
        problema: "Track and query access metrics without managing dedicated servers, keeping operational costs low and provisioning reproducible.",
        solucao: "Serverless AWS architecture defined via Infrastructure as Code with AWS CDK, exposing HTTP routes through API Gateway connected to Lambda functions and DynamoDB storage.",
        entrega: "Code-defined cloud infrastructure, scalable on demand and ready for automated deployment."
      }
    },
    {
      repoUrl: "https://github.com/erasmobarros/solar-mais-crm",
      demoUrl: "",
      stack: ["Salesforce", "Flows", "Data Modeling", "FLS / Permission Sets", "Dashboards"],
      pt: {
        categoria: "Salesforce & Automação",
        titulo: "Solar Mais CRM",
        problema: "Estruturar o acompanhamento comercial e operacional de visitas técnicas no setor de energia solar com controle de acesso e prevenção de duplicidades.",
        solucao: "Solução declarativa no Salesforce com objeto customizado (Visita Técnica) em relacionamento Master-Detail, segurança por campo (FLS) via Permission Set, Record-Triggered Flow, Lightning App com Path e dashboards.",
        entrega: "Pipeline operacional organizado com automação de tarefas e oportunidades sem duplicidade e visualização gerencial."
      },
      en: {
        categoria: "Salesforce & Automation",
        titulo: "Solar Mais CRM",
        problema: "Structure sales and operational tracking for technical site visits in the solar energy sector with field-level access control and duplicate prevention.",
        solucao: "Declarative Salesforce solution with a custom object (Visita Técnica) in a Master-Detail relationship, Field-Level Security via Permission Sets, Record-Triggered Flow automation, Lightning App with Path, and dashboards.",
        entrega: "Organized operational pipeline with duplicate-free task and opportunity automation and real-time management dashboards."
      }
    },
    {
      repoUrl: "https://github.com/erasmobarros/desafio-tecnico-ia_",
      demoUrl: "https://desafio-tecnico-ia-1.onrender.com",
      stack: ["Python", "Flask", "Google Gemini API", "Render"],
      pt: {
        categoria: "IA Generativa & Web",
        titulo: "EduPrompt",
        problema: "Apoiar a criação estruturada de conteúdos e materiais pedagógicos utilizando modelos de linguagem de forma acessível pela web.",
        solucao: "Aplicação web desenvolvida em Python com Flask integrada à Google Gemini API para geração orientada de respostas educacionais, publicada em nuvem.",
        entrega: "Aplicação em produção disponível online para testes e uso imediato no navegador."
      },
      en: {
        categoria: "Generative AI & Web",
        titulo: "EduPrompt",
        problema: "Support structured creation of educational content and study aids using large language models through an accessible web interface.",
        solucao: "Web application built in Python with Flask integrated with the Google Gemini API for guided educational content generation, deployed to the cloud.",
        entrega: "Live production application available online for immediate browser testing and use."
      }
    },
    {
      repoUrl: "https://github.com/rojao1577/locadora.poo",
      demoUrl: "",
      stack: ["Java", "Spring Boot", "Next.js", "PostgreSQL", "Docker"],
      pt: {
        categoria: "Backend & Containers",
        titulo: "LocaFácil",
        problema: "Gerenciar processos de locação com consistência relacional entre entidades e padronização do ambiente de execução entre desenvolvimento e deploy.",
        solucao: "Sistema fullstack com API REST em Spring Boot conectada ao PostgreSQL, frontend em Next.js e orquestração de serviços com Docker.",
        entrega: "Ambiente isolado via containers com persistência relacional e separação clara entre API e interface web."
      },
      en: {
        categoria: "Backend & Containers",
        titulo: "LocaFácil",
        problema: "Manage rental workflows with relational data consistency and a standardized runtime environment across development and deployment.",
        solucao: "Fullstack system featuring a Spring Boot REST API connected to PostgreSQL, a Next.js frontend, and service containerization with Docker.",
        entrega: "Containerized environment with relational persistence and clean separation between API and web interface."
      }
    },
    {
      repoUrl: "https://github.com/erasmobarros/Classifica-o-de-Superfcies-de-Vias", 
      demoUrl: "",
      stack: ["Python", "PyTorch", "ResNet-18", "Computer Vision"],
      pt: {
        categoria: "Visão Computacional",
        titulo: "Desafio Voxar Labs 2025",
        problema: "Classificar imagens aproveitando representações visuais pré-treinadas em um pipeline reproduzível de aprendizado de máquina.",
        solucao: "Pipeline de visão computacional em Python utilizando PyTorch e transferência de aprendizado com a arquitetura ResNet-18 para treinamento e avaliação do modelo.",
        entrega: "Modelo treinado e avaliado sobre o conjunto de dados do desafio com pipeline estruturado de experimentação."
      },
      en: {
        categoria: "Computer Vision",
        titulo: "Voxar Labs 2025 Challenge",
        problema: "Classify images by leveraging pretrained visual representations in a reproducible machine learning pipeline.",
        solucao: "Computer vision pipeline in Python using PyTorch and transfer learning with the ResNet-18 architecture for model training and evaluation.",
        entrega: "Trained and evaluated model on the challenge dataset with a structured experimentation pipeline."
      }
    }
  ],

  // =========================================================================
  // 6. MAIS PROJETOS (7 CONCLUÍDOS + 1 EM ANDAMENTO)
  // =========================================================================
  maisProjetos: [
    {
      repoUrl: "https://github.com/erasmobarros/Ursus-Park-Salesforce",
      emAndamento: false,
      stack: ["LWC", "Apex", "LMS", "SOQL"],
      pt: {
        titulo: "Ursus Park",
        descricao: "Aplicação programática no Salesforce com Lightning Web Components (LWC), Apex e comunicação entre componentes via Lightning Message Service."
      },
      en: {
        titulo: "Ursus Park",
        descricao: "Programmatic Salesforce application built with Lightning Web Components (LWC), Apex, and cross-component communication via Lightning Message Service."
      }
    },
    {
      repoUrl: "https://github.com/erasmobarros/hub-educacional-ia",
      emAndamento: false,
      stack: ["Python", "FastAPI", "React", "SQLite", "Gemini API"],
      pt: {
        titulo: "Hub Educacional Inteligente",
        descricao: "Plataforma de apoio aos estudos com backend assíncrono em FastAPI, banco SQLite, interface React e integração com a Google Gemini API."
      },
      en: {
        titulo: "Smart Educational Hub",
        descricao: "Study support platform featuring an asynchronous FastAPI backend, SQLite database, React frontend, and Google Gemini API integration."
      }
    },
    {
      repoUrl: "https://github.com/erasmobarros/Korp_Teste_JoseErasmo",
      emAndamento: false,
      stack: ["C#", "ASP.NET Core 8", "Angular", "SQLite"],
      pt: {
        titulo: "Korp, Estoque e Faturamento",
        descricao: "Sistema de controle de estoque e emissão de faturamento desenvolvido com ASP.NET Core 8 no backend, Angular no frontend e SQLite."
      },
      en: {
        titulo: "Korp Inventory & Billing",
        descricao: "Inventory control and billing system built with an ASP.NET Core 8 backend, Angular frontend, and SQLite database."
      }
    },
    {
      repoUrl: "https://github.com/erasmobarros/mini-kanban",
      emAndamento: false,
      stack: ["Go (net/http)", "React", "Vite"],
      pt: {
        titulo: "Mini Kanban de Tarefas",
        descricao: "Quadro Kanban para organização de tarefas com API leve escrita usando a biblioteca padrão net/http do Go e interface em React com Vite."
      },
      en: {
        titulo: "Mini Task Kanban",
        descricao: "Task management Kanban board powered by a lightweight API built with Go's standard net/http library and a React + Vite interface."
      }
    },
    {
      repoUrl: "https://github.com/erasmobarros/Projeto_Faculdade_Computacao_Grafica_2025.2",
      emAndamento: false,
      stack: ["Java", "Estruturas de Dados", "Geometria Computacional"],
      pt: {
        titulo: "Malha Face-Vértice e Leitor OFF",
        descricao: "Implementação em Java de estrutura de dados topológica Face-Vértice e leitor de arquivos .off para validação de malhas triangulares e híbridas."
      },
      en: {
        titulo: "Face-Vertex Mesh & OFF Parser",
        descricao: "Java implementation of a Face-Vertex topological mesh data structure and .off file parser for validating triangular and hybrid meshes."
      }
    },
    {
      repoUrl: "https://github.com/erasmobarros/Reservas_de_laboratorios_em_C",
      emAndamento: false,
      stack: ["C", "Manipulação de Arquivos"],
      pt: {
        titulo: "Reservas de Laboratórios",
        descricao: "Sistema em linha de comando para agendamento de laboratórios acadêmicos com persistência em arquivos e validação de conflitos."
      },
      en: {
        titulo: "Lab Booking System",
        descricao: "Command-line academic lab booking system featuring file-based persistence and input/conflict validation."
      }
    },
    {
      repoUrl: "https://github.com/erasmobarros/Trabalho_para_ip_agendamentos_consultas_basicas_em_C",
      emAndamento: false,
      stack: ["C", "Structs & Ponteiros"],
      pt: {
        titulo: "Agendamento de Consultas Médicas",
        descricao: "Aplicação em C para cadastro e gerenciamento de consultas médicas utilizando structs, ponteiros e alocação estruturada em memória."
      },
      en: {
        titulo: "Medical Appointment Scheduler",
        descricao: "C application for registering and managing medical appointments using structs, pointers, and structured memory handling."
      }
    },
    {
      repoUrl: "",
      emAndamento: true,
      stack: ["Python", "APIs REST", "Jolpica-F1"],
      pt: {
        titulo: "Pipeline de Dados de Fórmula 1",
        descricao: "Projeto em Python consumindo a API Jolpica-F1 para coleta, estruturação e análise de dados de resultados, tempos de volta e pit stops."
      },
      en: {
        titulo: "Formula 1 Data Pipeline",
        descricao: "Python project consuming the Jolpica-F1 API to collect, structure, and analyze race results, lap times, and pit stop data."
      }
    }
  ],

  // =========================================================================
  // 7. STACK TÉCNICA ORGANIZADA POR ÁREA
  // =========================================================================
  stack: [
    {
      categoria: { pt: "Linguagens", en: "Languages" },
      itens: ["Java", "TypeScript", "JavaScript (ES6+)", "Python", "C#", "Go", "C", "SQL / SOQL"]
    },
    {
      categoria: { pt: "Backend & APIs", en: "Backend & APIs" },
      itens: ["Spring Boot", "Node.js (Fastify)", "ASP.NET Core 8", "FastAPI", "Go (net/http)", "APIs REST"]
    },
    {
      categoria: { pt: "Frontend", en: "Frontend" },
      itens: ["React", "Next.js", "Angular", "Vite", "HTML5", "CSS3"]
    },
    {
      categoria: { pt: "Bancos de Dados", en: "Databases" },
      itens: ["PostgreSQL", "Amazon DynamoDB", "SQLite"]
    },
    {
      categoria: { pt: "Cloud, DevOps & Testes", en: "Cloud, DevOps & Testing" },
      itens: ["AWS (Lambda, API Gateway, DynamoDB, CDK)", "Docker", "Vitest", "Git / GitHub", "Render"]
    },
    {
      categoria: { pt: "IA & Visão Computacional", en: "AI & Computer Vision" },
      itens: ["Google Gemini API", "Claude", "PyTorch", "Scikit-Learn"]
    },
    {
      categoria: { pt: "Salesforce", en: "Salesforce" },
      itens: ["CRM", "LWC", "Apex", "Flows", "Modelagem de Dados", "FLS / Permission Sets"]
    }
  ]
};