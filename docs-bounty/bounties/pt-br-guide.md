---
sidebar_label: Guia em português (pt-BR)
---

# Guia do contribuidor em português (pt-BR): o que são as bounties e como reivindicar uma

> **Nota de idioma:** esta é uma tradução para o português brasileiro (pt-BR) das
> páginas oficiais em inglês [What are Bounties?](./what-are-bounties) e
> [How to Claim a Bounty](./how-to-claim). Em caso de divergência, a versão em
> inglês é a referência oficial. Termos mantidos em inglês estão listados no
> final desta página.

## O que são as bounties?

Bounties são tarefas remuneradas abertas a qualquer pessoa da comunidade Arrow.
É assim que a Arrow realiza trabalho real sem um processo tradicional de
contratação, cobrindo desde design de hardware e ferramentas de software até
conteúdo para a comunidade.

### Como funciona

Cada bounty é um trabalho com escopo definido, uma entrega (deliverable), uma
recompensa e, na maioria dos casos, uma data de expiração. Qualquer pessoa
pode reivindicar (claim) uma bounty, concluir o trabalho e receber o pagamento
após a aprovação.

Toda bounty é marcada com as [disciplinas de contribuidor](/docs/community/disciplines)
que ela exige. São as mesmas tags que os contribuidores escolhem no
[mapa de contribuidores](/docs/community/contributor-map), então a marcação
funciona nos dois sentidos: ela diz o que a bounty precisa e ajuda as pessoas
certas a encontrá-la.

O quadro agrupa as bounties em nove categorias de disciplina:

- **Engineering** (Engenharia), projetar e construir a aeronave: mecânica, CAD, elétrica, aerodinâmica, energia, propulsão, certificação, segurança
- **Flight Systems** (Sistemas de Voo), o cérebro no ar: firmware, software, controles, autonomia, telemetria, simulação
- **Flight Ops** (Operações de Voo), voar, testar e manter voando: pilotagem, testes de voo, manutenção, suporte, regulatório, missões
- **Manufacturing** (Manufatura), fabricar e enviar peças reais: impressão 3D, usinagem, compósitos, montagem, compras, qualidade
- **Design**, como a Arrow se apresenta: industrial, interface, gráficos
- **Content** (Conteúdo), ensinar e contar a história: documentação, mídia, redes sociais
- **Growth** (Crescimento), trazer o mundo para dentro: marketing, comunidade, desenvolvimento de negócios
- **Local**, tocar a Arrow onde você mora: eventos, workshops, vertiportos
- **Operations** (Operações), tocar a máquina da DAO: governança, tokenomics, coordenação, jurídico, ferramentas

Uma bounty pode ter tags de mais de uma categoria. Algo classificado em
Engineering pode ainda querer uma tag de Manufacturing se o trabalho terminar
numa impressora 3D.

### Quem pode participar

As bounties são abertas a todo mundo. Você não precisa ser um contribuidor de
longa data nem ter qualquer cargo na DAO. Se você tem as habilidades para
concluir o trabalho, pode reivindicá-la.

Algumas bounties exigem ferramentas, hardware ou conhecimento específico, e
poucas exigem um devkit em mãos. Leia a issue com atenção antes de
reivindicar, porque é lá que as restrições reais estão escritas.

### O que você ganha

As bounties pagam em USDC, em $ARROW, ou nos dois. Pelo menos um dos dois é
sempre definido, e qual deles depende do trabalho: tarefas de DAO e
governança costumam pagar só em $ARROW, enquanto bounties com custo externo
têm mais chance de incluir USDC.

- **USDC** é uma stablecoin, paga na sua carteira em até 5 dias úteis após a aprovação
- **$ARROW** é o token de governança da Arrow, que dá voz a você na DAO

O tamanho da recompensa reflete o escopo e a complexidade do trabalho, então
bounties maiores e mais técnicas pagam mais.

### Por onde começar

Navegue pelo [quadro de bounties](/bounty) para ver o que está aberto no
momento e filtre por disciplina para encontrar trabalho compatível com a sua
experiência. Quando algo parecer interessante, abra a issue do GitHub
vinculada. Essa issue contém o escopo completo, as entregas e os critérios de
aceitação, e é a versão oficial da bounty, não o cartão no quadro.

## Como reivindicar uma bounty

### Antes de começar

- Leia a bounty com atenção. Cada cartão aponta para uma issue do GitHub com o
  escopo completo, as entregas e os critérios de aceitação
- Verifique o status: apenas bounties **OPEN** (abertas) estão disponíveis
  para reivindicação
- Verifique também o **assignee** (responsável) da issue. O quadro atualiza em
  lotes, então uma bounty exibida como OPEN pode já estar atribuída a alguém, e
  a issue é sempre a fonte oficial
- Certifique-se de que consegue terminar antes da data de expiração, se houver
- Você precisará de uma conta no GitHub para reivindicar e para enviar

### Processo de reivindicação

1. **Encontre uma bounty.** Navegue pelo quadro de [Active Bounties](/bounty) e
   encontre uma bounty OPEN compatível com suas habilidades. Filtre por
   categoria, disciplina, status ou recompensa para refinar a busca. Tanto o
   botão **Apply** quanto o botão **GitHub** levam ao mesmo lugar: a issue do
   GitHub com os requisitos completos.
2. **Comente para reivindicar.** Deixe um comentário na issue do GitHub
   expressando sua intenção de trabalhar nela. Inclua uma breve nota sobre sua
   abordagem, seu prazo estimado e qualquer experiência relevante. Um
   contribuidor principal (core contributor) confirmará sua reivindicação e
   **atribuirá a issue a você**, que é o que a marca como CLAIMED
   (reivindicada). Apenas um contribuidor detém uma reivindicação por vez. O
   cartão no quadro pode demorar um pouco para atualizar, então considere a
   atribuição como o que vale.
3. **Faça o trabalho.** Conclua o trabalho de acordo com os critérios de
   aceitação da issue. Esses critérios são o que os revisores conferem, então
   trate-os como a definição de "pronto", não como uma sugestão. Se tiver
   dúvidas, pergunte na issue ou no Discord da Arrow. Mantenha a equipe
   atualizada e, se estiver atrasado, avise cedo. Bounties que ficam em
   silêncio podem ser reabertas para outras pessoas.
4. **Assine o CLA.** Antes que sua primeira contribuição possa ser mesclada,
   assine o [Contributor License Agreement](/docs/guides/sign-cla) (Acordo de
   Licença do Contribuidor). Leva um minuto e só precisa ser feito uma vez.
   Vale fazer agora em vez de deixar para o final, porque pull requests de
   quem ainda não assinou falham automaticamente na verificação `cla-signed`.
5. **Envie para revisão.** Abra um pull request, ou envie sua entrega da forma
   que a issue descrever. Vincule de volta à issue da bounty para o revisor
   ter o contexto. Os revisores conferem os critérios de aceitação. Se algo
   não puder ser atendido, diga isso no pull request com sua justificativa, em
   vez de simplesmente omitir.
6. **Receba o pagamento.** Depois que seu envio for revisado e aceito, o
   pagamento é processado em USDC e $ARROW. Combine os dados de pagamento com
   um core contributor no Discord. **Não publique um endereço de carteira numa
   issue pública do GitHub.** Os pagamentos costumam ser processados em até 5
   dias úteis após a aprovação.

### Dicas

- Comece com bounties menores para construir um histórico na comunidade
- Se uma bounty estiver CLAIMED por outra pessoa, acompanhe a issue mesmo
  assim, porque as reivindicações às vezes expiram
- Bounties marcadas como CLOSED não estão mais disponíveis; veja
  [Previous Bounties](./previous-bounties) para o arquivo
- Não é desenvolvedor? Muitas bounties são de Content, Growth ou Local, não de
  código, então filtre por disciplina para encontrá-las
- Se você tem uma ideia de bounty, publique no Discord ou abra uma pelo
  [formulário de bounty](https://github.com/Arrow-air/website/issues/new?template=bounty.yml).
  Qualquer pessoa pode propor uma, e um core contributor a revisa antes de ela
  chegar ao quadro

## Nota para mantenedores: termos mantidos em inglês

Os seguintes termos foram mantidos em inglês de propósito, porque são os
rótulos literais usados no quadro, nas issues e nas verificações:

- Status da bounty: **OPEN**, **CLAIMED**, **CLOSED** e o botão **Apply**
- Nomes das categorias de disciplina: **Engineering**, **Flight Systems**,
  **Flight Ops**, **Manufacturing**, **Design**, **Content**, **Growth**,
  **Local**, **Operations**
- **assignee**, **core contributor**, **deliverable** e a verificação
  **`cla-signed`**
- **Contributor License Agreement (CLA)**, **Active Bounties** e
  **Previous Bounties** (títulos de páginas oficiais)
- Tokens e siglas: **USDC**, **$ARROW**, **DAO**, **CAD**
