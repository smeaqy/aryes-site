# Aryes Client — site oficial

Site de vendas do **Aryes Client**, client para Minecraft Java focado em PvP. Construído com Next.js 16 (App Router), 100% estático e publicado na Vercel.

## Estrutura

```
app/
  layout.js            metadados, fontes e SEO
  page.js              página principal (hero, recursos, planos, FAQ, CTA)
  globals.css          design system e responsividade
  opengraph-image.js   imagem de compartilhamento (1200×630)
  icon.svg             favicon
  sitemap.js           sitemap.xml
components/
  Nav.js               navegação fixa + menu mobile
  Icons.js             ícones SVG e marca
  ScrollReveal.js      animação de entrada das seções
lib/
  site.js              dados do produto, preço, Discord e links
```

## Desenvolvimento

```powershell
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
npm run start    # servir o build localmente
```

## Deploy

```powershell
vercel deploy --prod
```

O projeto é detectado automaticamente como Next.js. O domínio de produção esperado é `https://aryes-site.vercel.app`.

## O que editar

- **Preço, nome, duração e links**: `lib/site.js`.
- **Textos da página, planos e FAQ**: `app/page.js`.
- **Cores, tipografia e layout**: `app/globals.css`.
- **Convite do Discord**: `SITE.discord` em `lib/site.js`.

## Observações

- O site não é afiliado à Mojang Studios ou Microsoft. Minecraft é marca registrada de seus respectivos donos.
- O checkout ainda não está integrado: os CTAs levam ao Discord oficial, onde o Aryes Bot realiza a venda e a entrega da licença. Quando o gateway de pagamento for definido, basta apontar o CTA do plano para o checkout.
- Nenhum segredo é necessário para o build: o site é totalmente estático.
