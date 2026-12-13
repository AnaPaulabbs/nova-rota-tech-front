## 🔗 Back-end
O repositório da API em Java/Spring Boot pode ser acessado [aqui](https://github.com/AnaPaulabbs/nova-rota-tech-back).

# 🚀 Nova Rota Tech

> **Sua próxima fase começa agora.**  
> Plataforma web full-stack desenvolvida para apoiar mulheres em transição de carreira para a área de tecnologia, conectando qualificação, planejamento de jornada e oportunidades profissionais.

---

## 🎯 Sobre o Projeto e Impacto Social (ODS)

O **Nova Rota Tech** nasceu como projeto de conclusão do **Programa Transforma Futuros (Recode)** com o propósito de reduzir barreiras de entrada e fortalecer a empregabilidade feminina no setor de tecnologia. A solução está alinhada diretamente a três Objetivos de Desenvolvimento Sustentável (ODS) da ONU:

* **ODS 4 — Educação de Qualidade:** Centraliza trilhas de aprendizagem, cursos gratuitos e mentorias para capacitação técnica contínua.
* **ODS 5 — Igualdade de Gênero:** Promove o protagonismo e a inclusão de mulheres em diferentes momentos profissionais na área de TI.
* **ODS 8 — Trabalho Decente e Crescimento Econômico:** Facilita o acesso a vagas, organização de metas de carreira e acompanhamento de progresso profissional.

---

## ✨ Funcionalidades Principais

* **Dashboard Centralizado:** Visão geral de boas-vindas, atalhos rápidos, acompanhamento percentual de metas e oportunidades em destaque.
* **Meu Perfil (CRUD de Participantes):** Cadastro, listagem, edição e exclusão de perfis de usuárias com área de interesse e nível de experiência persistidos no MySQL.
* **Minha Jornada:** Checklist interativo de metas profissionais com barra de progresso dinâmica.
* **Oportunidades e Inscrições (CRUD de Trilhas e Inscrições):** Publicação, edição e remoção de trilhas, cursos e vagas, além de inscrição e cancelamento em tempo real vinculados ao banco de dados.
* **Meu Progresso:** Resumo consolidado de metas concluídas e oportunidades em que a participante está inscrita.

---

## 🛠️ Tecnologias Utilizadas

### Front-end
* **ReactJS** (criado com **Vite**)
* **JavaScript (ES6+)**
* **HTML5 & CSS3** (layout responsivo e identidade visual customizada)
* **Fetch API** para integração assíncrona com o back-end

### Back-end
* **Java**
* **Spring Boot** (Spring Web, Spring Data JPA)
* **API RESTful** com suporte a CORS (`GET`, `POST`, `PUT`, `DELETE`)

### Banco de Dados & Ferramentas
* **MySQL** & **MySQL Workbench**
* **Eclipse IDE** & **Visual Studio Code**
* **Postman** (validação dos endpoints)
* **Git & GitHub**

---

## 🗄️ Estrutura do Banco de Dados (`nova_rota_tech`)

O banco relacional é composto por três tabelas principais:

1. **`participantes`**: Armazena os dados das usuárias (`id`, `nome`, `email`, `area_interesse`, `nivel_experiencia`).
2. **`trilhas`**: Armazena os cursos, mentorias e oportunidades (`id`, `titulo`, `descricao`, `carga_horaria`, `nivel`).
3. **`inscricoes`**: Relaciona participantes e trilhas (`id`, `data_inscricao`, `status`, `participante_id`, `trilha_id`).

---

## 🔌 Endpoints da API REST

| Recurso | Método | Endpoint | Descrição |
| :--- | :--- | :--- | :--- |
| **Participantes** | `GET` | `/participantes` | Lista todas as participantes cadastradas |
| **Participantes** | `POST` | `/participantes` | Cadastra uma nova participante |
| **Participantes** | `PUT` | `/participantes/{id}` | Atualiza os dados de uma participante |
| **Participantes** | `DELETE` | `/participantes/{id}` | Remove uma participante |
| **Trilhas** | `GET` | `/trilhas` | Lista todas as trilhas e oportunidades |
| **Trilhas** | `POST` | `/trilhas` | Cadastra uma nova trilha ou oportunidade |
| **Trilhas** | `PUT` | `/trilhas/{id}` | Atualiza uma trilha existente |
| **Trilhas** | `DELETE` | `/trilhas/{id}` | Remove uma trilha |
| **Inscrições** | `GET` | `/inscricoes` | Lista todas as inscrições realizadas |
| **Inscrições** | `POST` | `/inscricoes` | Registra uma inscrição de participante em trilha |
| **Inscrições** | `DELETE` | `/inscricoes/{id}` | Cancela/remove uma inscrição |

---

## ⚙️ Como Executar o Projeto Localmente

### Pré-requisitos
* **Java JDK 17+** e **Maven**
* **Node.js 18+** e **npm**
* **MySQL Server** (porta `3306`)

### 1. Configurar o Banco de Dados (MySQL)
1. Abra o **MySQL Workbench** e crie o banco de dados:
   ```sql
   CREATE DATABASE nova_rota_tech;
   USE nova_rota_tech;
