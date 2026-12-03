# Worker do chat de dúvidas

Recebe a pergunta do site e consulta o Gemini (plano grátis). A chave do Gemini fica só no Worker.

1. Pegue uma chave em https://aistudio.google.com/apikey
2. Nesta pasta:

```bash
npx wrangler login
npx wrangler secret put GEMINI_API_KEY
npx wrangler deploy
```

3. Copie o endereço que o deploy mostrar (`https://ponto-chat.<conta>.workers.dev`) para `CHAT_URL` em `../chat-config.js`.
4. Para limitar abuso, crie uma regra de rate limiting para esse Worker no painel da Cloudflare (Security → WAF → Rate limiting rules).

## Limite de perguntas por pessoa

O plano grátis do Gemini tem um limite diário para o projeto inteiro, então o Worker limita cada pessoa para ninguém gastar a cota de todos:

- Quem está logado (o site manda o token do Firebase e o Worker confere a assinatura) tem `LIMITE_USUARIO` perguntas por dia, 30 por padrão.
- Quem não entrou tem `LIMITE_ANONIMO` por dia, 5 por padrão, contadas por IP.
- O dia segue o fuso do Pacífico, que é quando o Gemini zera a cota. Pergunta que falha no Gemini não é contada.
- Os contadores ficam num KV chamado `LIMITES`. Como o `wrangler.toml` não traz o `id`, o `wrangler deploy` cria o KV sozinho. Se preferir criar à mão: `npx wrangler kv namespace create LIMITES` e coloque o `id` no `wrangler.toml`.
- Sem o KV o chat funciona, só que sem limite.

Veja o limite real de cada modelo em https://aistudio.google.com/rate-limit e ajuste `LIMITE_USUARIO` para que, somando as pessoas que usam, o total fique abaixo do limite diário do modelo.

`ALLOWED_ORIGIN` em `wrangler.toml` é o endereço do site; mude se o site mudar de domínio.
