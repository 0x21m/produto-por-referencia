# Fase 4: integrar outra ferramenta

WhatsApp, pagamento, e-mail, agenda, uma planilha, um banco: qualquer serviço que o produto precise ligar. O método é o mesmo para todos. Você pesquisa, planeja e constrói em modo de teste. A pessoa cria a conta, gera as chaves e aprova a ida para produção.

Ensine o caminho enquanto faz: é a parte em que a pessoa mais aprende a trabalhar com IA.

## As palavras

- **API:** a porta que um serviço abre para outros programas usarem. Tem documentação, chaves e limites.
- **MCP (conector):** uma ponte pronta entre a IA e um serviço. Com ela, a IA consulta e age no serviço sem a pessoa copiar e colar nada.
- **Skill:** um manual de procedimentos para a IA. Algumas empresas publicam skills oficiais de como usar o seu serviço.
- **`llms.txt`:** um arquivo que muitos sites de documentação publicam (`site.com/llms.txt`), com a documentação resumida para a IA ler.
- **Webhook:** o serviço avisa o seu app quando algo acontece, como "o pagamento foi aprovado".
- **Modo de teste (sandbox):** o serviço de mentira, para testar sem dinheiro e sem mensagem de verdade.
- **Chave secreta:** a senha do app no serviço. Fica só no servidor.

## O passo a passo

1. **O que a integração faz no produto,** numa frase com gatilho, dado e direção. Por exemplo: "quando um atendimento é marcado, o app manda um lembrete no WhatsApp da cliente na véspera".
2. **Como a IA ganha acesso ao serviço,** nesta ordem:
   1. **Skill oficial:** procure com a `find-skills`, ou na documentação do serviço ("agent skills", "AI").
   2. **Conector (MCP) oficial:** procure nos conectores do Claude ou na documentação do serviço.
   3. **Documentação para IA:** `/llms.txt`, `/llms-full.txt`, ou a opção "copiar como Markdown" das páginas.
   4. **A API,** pela documentação de referência (às vezes um arquivo OpenAPI) e pelo SDK oficial.

   Ofereça à pessoa instalar a skill ou ligar o conector, explicando o que muda: "com o conector, eu mesmo crio os modelos de mensagem, sem você copiar e colar".
3. **Ler a documentação de verdade** antes de escrever código:
   - como se autentica;
   - o modo de teste;
   - os limites e os custos;
   - os webhooks;
   - as regras de uso, como o WhatsApp, que exige modelos de mensagem aprovados.

   Anote as fontes.
4. **O plano em `INTEGRACOES.md`,** um bloco por serviço:
   - o que faz;
   - a conta e o ambiente (teste ou produção);
   - onde mora a chave: sempre no servidor (veja `colocar-em-uso.md`, seção 6);
   - o fluxo, passo a passo;
   - o que acontece se o serviço falhar ou demorar;
   - o custo;
   - as fontes da documentação.

   Mostre o plano à pessoa em palavras simples.
5. **A pessoa abre o acesso.** Ela cria a conta e gera as chaves de teste, com o seu passo a passo. As chaves vão direto para o lugar seguro:
   - `npx wrangler secret put`;
   - os segredos do Supabase;
   - o `.env` local, fora do Git.

   Elas nunca passam pelo chat. Quando o acesso é por conector, quem autoriza é a pessoa.
6. **Construir no modo de teste:**
   - a chamada ao serviço fica no servidor (Worker ou Edge Function), nunca no navegador;
   - estados de carregando, erro e "tentar de novo" na tela;
   - registro no histórico do que foi enviado.
7. **Testar de ponta a ponta no modo de teste:**
   - o caminho feliz;
   - a falha do serviço;
   - a chave errada;
   - o webhook repetido.
8. **Produção só com o sim da pessoa.** Ela gera as chaves de produção e aprova a troca. Diga antes o que passa a custar ou a enviar de verdade.
9. **Tutorial:** atualize o `README.md` com o que a integração faz, como ligar e desligar, e os problemas comuns.

## Pronto quando

- o fluxo funciona no modo de teste, com falha e repetição tratadas;
- nenhuma chave aparece no código do navegador, no Git ou no chat;
- o `INTEGRACOES.md` e o `README.md` estão atualizados;
- a fase fecha com o menu do dono do produto, com "ir para produção" entre as opções.
