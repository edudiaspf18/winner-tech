import type { StaticImageData } from "next/image";
import lacoAdmin from "@/public/proof/laco-app/admin.png";
import lacoCatalogo from "@/public/proof/laco-app/catalogo.png";
import lacoClientes from "@/public/proof/laco-app/clientes.png";
import lumeAgenda from "@/public/proof/lume-app/agenda.png";
import lumeAgendar from "@/public/proof/lume-app/agendar.png";
import lumeCaixa from "@/public/proof/lume-app/caixa.png";
import lumeClientes from "@/public/proof/lume-app/clientes.png";
import zeloAgenda from "@/public/proof/zelo/agenda.png";
import zeloAgendar from "@/public/proof/zelo/agendar-mobile.png";
import zeloEntrada from "@/public/proof/zelo/entrada.png";
import zeloInicio from "@/public/proof/zelo/inicio.png";
import zeloVistoria from "@/public/proof/zelo/vistoria-carro.png";

export interface Shot {
  image: StaticImageData;
  alt: string;
  title: string;
  caption: string;
}

export interface SystemData {
  name: string;
  accent: string;
  headline: string;
  lead: string;
  flowTitle: string;
  steps: { title: string; body: string }[];
  keys: string[];
  /** Screen lit by the ON/OFF switch. */
  switchShot?: { image: StaticImageData; alt: string; on: string };
  wide: Shot[];
  phones: Shot[];
}

export const SYSTEMS = {
  zelo: {
    name: "Zelo",
    accent: "#a8bd72",
    headline: "Cuidado que se comprova.",
    lead: "Sistema para oficina, estética automotiva e lava-rápido: da entrada do carro, com fotos e checklist, até a entrega.",
    flowTitle: "Do pátio à entrega.",
    steps: [
      { title: "Entrada no pátio", body: "Fotos, vídeo, marcas no desenho do carro e checklist. Sem sinal, o app guarda e envia quando a rede volta." },
      { title: "Cliente confere pelo link", body: "Ele vê a vistoria e aprova o orçamento item por item, sem baixar nada nem criar conta." },
      { title: "Ordem de serviço", body: "Nasce da aprovação e acompanha o serviço até a entrega." },
    ],
    keys: ["Placa", "Fotos", "Checklist", "Link", "Zelo", "Orçamento", "OS", "Agenda", "Entrega"],
    switchShot: { image: zeloEntrada, alt: "Painel do Zelo com o orçamento aprovado pelo cliente.", on: "o orçamento aprovado fica registrado" },
    wide: [
      { image: zeloEntrada, alt: "Entrada no Zelo com os itens do orçamento aprovados.", title: "Orçamento aprovado", caption: "A resposta do cliente aparece em cada item." },
      { image: zeloAgenda, alt: "Agenda do dia no Zelo com horários e vagas.", title: "Agenda", caption: "Marcações da loja e do link, com vagas por horário." },
    ],
    phones: [
      { image: zeloInicio, alt: "Tela inicial do app do Zelo com busca por placa.", title: "Início pela placa", caption: "App Android da equipe." },
      { image: zeloVistoria, alt: "Desenho do carro no app do Zelo para marcar avarias.", title: "Como o carro chegou", caption: "Avarias marcadas no desenho." },
      { image: zeloAgendar, alt: "Agendamento online do Zelo no celular.", title: "Agendamento online", caption: "O cliente escolhe serviço e horário pelo link." },
    ],
  },
  alfa: {
    name: "Alfa",
    accent: "#e07a55",
    headline: "Da produção à nota fiscal.",
    lead: "Sistema industrial: cadastro, produção, nota fiscal e relatórios no mesmo lugar.",
    flowTitle: "Um fluxo, sem planilha paralela.",
    steps: [
      { title: "Cadastro", body: "A base da operação fica num só lugar." },
      { title: "Produção e nota", body: "Produção e nota fiscal no mesmo fluxo." },
      { title: "Relatórios", body: "O que a indústria fez aparece sem juntar arquivo à mão." },
    ],
    keys: ["Cadastro", "Produção", "Alfa", "Nota fiscal", "Relatórios", "ERP"],
    wide: [],
    phones: [],
  },
  lume: {
    name: "Lume",
    accent: "#d4a574",
    headline: "Agenda sem horário duplicado.",
    lead: "Gestão para salão de beleza: a recepção agenda e cobra, cada profissional vê a própria coluna e a cliente marca pelo link.",
    flowTitle: "Do link da bio ao caixa.",
    steps: [
      { title: "Cliente marca pelo link", body: "Escolhe serviço, profissional e horário livre, sem cadastro prévio." },
      { title: "Agenda por profissional", body: "Uma coluna para cada pessoa, com bloqueio, encaixe e lista de espera." },
      { title: "Caixa e comissão", body: "O recebimento cai no caixa aberto e calcula a comissão." },
    ],
    keys: ["Agenda", "Cliente", "Equipe", "Caixa", "Lume", "Comissão", "Estoque", "Link", "PIX"],
    switchShot: { image: lumeAgenda, alt: "Agenda do Lume com uma coluna por profissional.", on: "cada horário tem dono" },
    wide: [
      { image: lumeCaixa, alt: "Frente de caixa do Lume com entradas e saídas do dia.", title: "Caixa do dia", caption: "Abertura, entradas, saídas e o esperado na gaveta." },
      { image: lumeClientes, alt: "Lista de clientes do Lume com pontos.", title: "Ficha das clientes", caption: "Nome, WhatsApp, histórico e pontos." },
    ],
    phones: [
      { image: lumeAgendar, alt: "Agendamento online do Lume no celular.", title: "Agendar pelo celular", caption: "A cliente escolhe sozinha." },
    ],
  },
  laco: {
    name: "Laço",
    accent: "#5fb8a8",
    headline: "Fidelidade com a cara do seu negócio.",
    lead: "Programa de fidelidade white-label: app do cliente, app da equipe e painel, com a sua marca, sua moeda e suas regras.",
    flowTitle: "Do abastecimento ao resgate.",
    steps: [
      { title: "Cliente mostra o QR", body: "A equipe lê o código no app e lança os pontos em segundos." },
      { title: "Saldo e categoria", body: "O cliente acompanha saldo, categoria e meta do mês no próprio app." },
      { title: "Resgate", body: "Troca os pontos por itens do catálogo que você define." },
    ],
    keys: ["QR", "Pontos", "Cupom", "App", "Laço", "Painel", "Campanha", "VIP", "Resgate"],
    switchShot: { image: lacoAdmin, alt: "Painel do Laço com indicadores da rede.", on: "você vê quem volta" },
    wide: [
      { image: lacoClientes, alt: "Clientes do programa no painel do Laço.", title: "Base de fidelidade", caption: "Saldo, categoria e abastecimentos de cada cliente." },
      { image: lacoCatalogo, alt: "Catálogo de resgates no painel do Laço.", title: "Catálogo de resgates", caption: "Você define o item e o custo em pontos." },
    ],
    phones: [],
  },
} satisfies Record<string, SystemData>;
