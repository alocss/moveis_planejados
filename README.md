# Nobile Planejados — modelo Desenvolve Tech

Projeto completo e editável de móveis planejados. Next.js, React, TypeScript e Tailwind CSS, com exportação estática. Inclui todas as imagens e fontes locais. Não depende de login do ChatGPT, banco de dados ou serviços pagos para funcionar.

## Publicar na Vercel pelo GitHub

1. Extraia este ZIP.
2. Crie um repositório no GitHub e envie o conteúdo da pasta `nobile-planejados` (o `package.json` deve ficar na raiz do repositório).
3. Na Vercel, escolha **Add New → Project** e importe o repositório.
4. Confirme o framework **Next.js** e mantenha a raiz do projeto na pasta do `package.json`.
5. Clique em **Deploy**. O `vercel.json` já define instalação `npm ci`, build `npm run build` e saída `out`.

Se você enviar a pasta externa inteira ao GitHub, selecione `nobile-planejados` como **Root Directory** na Vercel.

## Publicar diretamente pelo terminal

Dentro da pasta `nobile-planejados`, execute:

```bash
npm ci
npm run build
npx vercel --prod
```

No primeiro uso, faça login na sua conta Vercel e vincule ou crie um projeto quando solicitado. Escolha o escopo/plano adequado à sua conta. A publicação acontece na sua conta, com o endereço fornecido pela Vercel.

## Executar e editar no computador

Use uma versão LTS do Node.js compatível com o Next.js incluído (20.9 ou superior).

```bash
npm ci
npm run dev
```

Abra http://localhost:3000. Para validar a versão de produção, execute `npm run build`; a pasta `out` será gerada. O projeto não usa `next start`, pois a saída é estática.

## Personalizar para um cliente

- `src/components/PlannedHome.tsx`: marca exibida, textos, galeria, serviços/ambientes, formulário, links e rodapé.
- `src/app/globals.css`: cores, tipografia, espaçamentos e versão para celular.
- `src/config/site.ts`: nome, título, descrição e endereço usados nos metadados.
- `src/app/layout.tsx`: metadados, imagem de compartilhamento e fontes.
- `public/images`: fotos dos ambientes.
- `public/icon.svg`: ícone da marca.
- `REFERENCIAS.md`: fontes de pesquisa e créditos das imagens.

O endereço do site é detectado pelas variáveis automáticas da Vercel. Para informar um domínio específico, configure `NEXT_PUBLIC_SITE_URL` na Vercel com o endereço completo, por exemplo `https://suaempresa.com.br`, e publique novamente. A variável é opcional. O arquivo `.env.example` mostra o formato para desenvolvimento local.

## Formulário e WhatsApp

O formulário mantém o comportamento da prévia: prepara um resumo local, permite copiar e abre o compartilhamento do WhatsApp para o visitante escolher o destinatário. Nenhuma mensagem é enviada automaticamente; não há número de empresa vinculado, armazenamento de leads ou backend. Para um cliente real, adapte o link do botão em `PlannedHome.tsx` para o número comercial desejado.

## Uso como modelo

Nobile é uma marca fictícia. As fotos SCA estão identificadas como referências; os textos do modelo são próprios, inspirados na apresentação de ambientes de Todeschini, Dell Anno e SCA. Para representar uma empresa real, atualize a marca, os contatos e o portfólio com os materiais autorizados do cliente.

A indexação no Google permanece desativada para esta demonstração: `src/app/robots.ts` bloqueia rastreamento e `src/app/layout.tsx` define `index: false, follow: false`. Ao transformar o modelo no site definitivo de uma empresa, ajuste ambas as configurações conforme a estratégia de divulgação.

## O que acompanha o pacote

Código-fonte, lockfile de dependências, imagens, fontes locais, configurações de build e Vercel. As pastas geradas `node_modules`, `.next` e `out` não são incluídas; elas são criadas pela instalação e pelo build. Também não há credenciais, histórico Git nem configuração da hospedagem ChatGPT.

Documentação da Vercel: https://vercel.com/docs e https://vercel.com/docs/environment-variables/system-environment-variables
