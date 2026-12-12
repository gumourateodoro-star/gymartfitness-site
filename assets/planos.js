/*
 * Planos da Gym ArtFitness — fonte única do site.
 * Valores confirmados pela academia em 11/11/2026 (nota "Planos e Preços" do cofre).
 * O atendente do WhatsApp tem a mesma tabela em agent/planos.py: mudou aqui, muda lá.
 *
 * horas: faixas de acesso no dia, em horas (13.5 = 13h30). dias: "todos", "seg-sex" ou "a-confirmar" (dias ainda não confirmados pela academia).
 * linkPagamento: link de pagamento do Asaas (conta oficial, criados em 12/12/2026). Só cartão de
 * crédito, cobrança única: valor do Pix + inscrição de R$ 15, e o Asaas soma a taxa do cartão
 * conforme as parcelas (repasse ao cliente). parcelas: máximo de parcelas do link.
 * Com null (plano sem preço de cartão confirmado), a matrícula termina pelo WhatsApp.
 */
window.GYM = {
  whatsapp: "5551997557538",
  whatsappLegivel: "(51) 99755-7538",
  taxaInscricao: "R$ 15",
  planos: [
    {
      id: "anual", nome: "Anual", valor: "99,99", unidade: "/mês",
      horas: [[0, 24]], dias: "todos", acesso: "24h, todos os dias",
      detalhe: "O menor valor por mês.", destaque: true, linkPagamento: "https://www.asaas.com/000/c/vd00p2ylohgmzyvk", parcelas: 12
    },
    {
      id: "semestral", nome: "Semestral", valor: "109,99", unidade: "/mês",
      horas: [[0, 24]], dias: "todos", acesso: "24h, todos os dias",
      detalhe: "", linkPagamento: "https://www.asaas.com/000/c/rlfu8avzlphcrm7c", parcelas: 6
    },
    {
      id: "trimestral", nome: "Trimestral", valor: "119,99", unidade: "/mês",
      horas: [[0, 24]], dias: "todos", acesso: "24h, todos os dias",
      detalhe: "", linkPagamento: "https://www.asaas.com/000/c/1brjm3833d7jehk2", parcelas: 3
    },
    {
      id: "mensal-24h", nome: "24h Mensal", valor: "145,00", unidade: "/mês",
      horas: [[0, 24]], dias: "todos", acesso: "24h, todos os dias",
      detalhe: "Treine na hora que puder, de manhã cedo ou de madrugada.", linkPagamento: "https://www.asaas.com/000/c/ukkg1s6jymxduz16", parcelas: 1
    },
    {
      id: "familia-casal", nome: "Família ou Casal", valor: "135,00", unidade: "/mês por pessoa",
      horas: [[0, 24]], dias: "todos", acesso: "24h, todos os dias",
      detalhe: "Treinar junto fica mais fácil.", linkPagamento: null
    },
    {
      id: "five", nome: "Five", valor: "135,00", unidade: "/mês",
      horas: [[7, 22]], dias: "seg-sex", acesso: "Segunda a sexta, das 7h às 22h",
      detalhe: "Sem fechar ao meio-dia.", linkPagamento: "https://www.asaas.com/000/c/1ndyk2ew7zn61bfr", parcelas: 1
    },
    {
      id: "semi-personal", nome: "Semi-personal", valor: "259,00", unidade: "/mês",
      horas: [[7, 22]], dias: "seg-sex", acesso: "Segunda a sexta, das 7h às 22h",
      detalhe: "Treino com professor em grupo de 3 a 4 alunos, 3 vezes por semana.", linkPagamento: null
    },
    {
      id: "estudante", nome: "Estudante", valor: "120,00", unidade: "/mês",
      horas: [[8, 11.5], [13.5, 16.5]], dias: "a-confirmar", acesso: "Das 8h às 11h30 e das 13h30 às 16h30",
      detalhe: "Para quem estuda em instituição de ensino de São Sebastião do Caí.", linkPagamento: null
    }
  ]
};
