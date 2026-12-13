/*
 * Planos da Gym ArtFitness — fonte única do site.
 * Valores confirmados pela academia em 11/12/2026 e 12/12/2026 (nota "Planos e Preços" do cofre).
 * "valor" é o valor por mês à vista (Pix ou dinheiro); no cartão há acréscimo da maquininha.
 * O atendente do WhatsApp tem a mesma tabela em agent/planos.py: mudou aqui, muda lá.
 *
 * horas: faixas de acesso no dia, em horas (13.5 = 13h30). dias: "todos", "seg-sex" ou "a-confirmar" (dias ainda não confirmados pela academia).
 * linkPagamento: link de pagamento do Asaas (conta oficial, criados em 12/12/2026). Só cartão de
 * crédito, cobrança única: valor do Pix + inscrição de R$ 15, e o Asaas soma a taxa do cartão
 * conforme as parcelas (repasse ao cliente). parcelas: máximo de parcelas do link.
 * Com null (plano sem preço de cartão confirmado), a matrícula termina pelo WhatsApp.
 * linkRenovacao: o mesmo link sem a inscrição, para quem já é aluno (criados em 13/12/2026). Não aparece
 * no site: só a página matricula.html?plano=<id>&renovacao=1 usa, e quem manda esse endereço é a Maia.
 */
window.GYM = {
  whatsapp: "5551997557538",
  whatsappLegivel: "(51) 99755-7538",
  taxaInscricao: "R$ 15",
  planos: [
    {
      id: "anual", nome: "Anual", valor: "99,99", unidade: "/mês",
      horas: [[0, 24]], dias: "todos", acesso: "24h, todos os dias",
      detalhe: "O menor valor por mês.", destaque: true, linkPagamento: "https://www.asaas.com/000/c/vd00p2ylohgmzyvk",
      linkRenovacao: "https://www.asaas.com/000/c/qhp1xfmiagj8j07z", parcelas: 12
    },
    {
      id: "semestral", nome: "Semestral", valor: "109,99", unidade: "/mês",
      horas: [[0, 24]], dias: "todos", acesso: "24h, todos os dias",
      detalhe: "", linkPagamento: "https://www.asaas.com/000/c/rlfu8avzlphcrm7c",
      linkRenovacao: "https://www.asaas.com/000/c/4lc950fxiaur9mlp", parcelas: 6
    },
    {
      id: "trimestral", nome: "Trimestral", valor: "119,99", unidade: "/mês",
      horas: [[0, 24]], dias: "todos", acesso: "24h, todos os dias",
      detalhe: "", linkPagamento: "https://www.asaas.com/000/c/1brjm3833d7jehk2",
      linkRenovacao: "https://www.asaas.com/000/c/248893qc6mjacnho", parcelas: 3
    },
    {
      id: "mensal-24h", nome: "24h Mensal", valor: "145,00", unidade: "/mês",
      horas: [[0, 24]], dias: "todos", acesso: "24h, todos os dias",
      detalhe: "No cartão: R$ 152,00.", linkPagamento: "https://www.asaas.com/000/c/ukkg1s6jymxduz16",
      linkRenovacao: "https://www.asaas.com/000/c/kmixwsfb4h6608zt", parcelas: 1
    },
    {
      id: "familia-casal", nome: "Família", valor: "135,00", unidade: "/mês por pessoa",
      horas: [[0, 24]], dias: "todos", acesso: "24h, todos os dias",
      detalhe: "Para 3 ou 4 pessoas da mesma família: o casal e até 2 filhos.", linkPagamento: null
    },
    {
      id: "five", nome: "Five", valor: "135,00", unidade: "/mês",
      horas: [[7, 22]], dias: "seg-sex", acesso: "Segunda a sexta, das 7h às 22h",
      detalhe: "Sem fechar ao meio-dia. No cartão: R$ 142,00.", linkPagamento: "https://www.asaas.com/000/c/1ndyk2ew7zn61bfr",
      linkRenovacao: "https://www.asaas.com/000/c/ye76d94redi6higz", parcelas: 1
    },
    {
      id: "semi-personal", nome: "Semi-personal", valor: "259,90", unidade: "/mês",
      horas: [[7, 22]], dias: "seg-sex", acesso: "Segunda a sexta, das 7h às 22h",
      detalhe: "Turma de até 3 alunos com professor. 3x por semana: R$ 259,90 · 4x: R$ 319,90.", linkPagamento: null
    },
    {
      id: "estudante", nome: "Estudante", valor: "120,00", unidade: "/mês",
      horas: [[8, 11], [13.5, 16.5]], dias: "seg-sex", acesso: "Segunda a sexta, das 8h às 11h e das 13h30 às 16h30",
      detalhe: "Para quem estuda em São Sebastião do Caí, com comprovante de matrícula.", linkPagamento: null
    }
  ]
};
