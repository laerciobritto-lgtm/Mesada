# Mesada: PWA

Este é o app em formato PWA. Ele se instala no celular como um aplicativo, abre em tela própria (sem a barra do navegador) e continua abrindo mesmo sem internet. Os dados ficam no **Firebase** (do Google), compartilhados entre os celulares da família, e cada pessoa entra com a sua conta Google.

## O que tem nesta pasta

| Arquivo | Para que serve |
|---|---|
| `index.html` | O app em si (mesmas telas e funções da versão do claude.ai) |
| `config.js` | Onde entram os dados do seu projeto Firebase |
| `manifest.webmanifest` | Nome, cores e ícones do app instalado |
| `sw.js` | Service worker: deixa o app abrir sem internet |
| `icons/` | Ícones 192 e 512, versões "maskable" (Android) e ícone do iPhone |
| `firestore.rules` | Regras de segurança: a família lê, só os pais escrevem |
| `backup-2026-12-08.json` | Cópia dos dados atuais, para importar no app novo |

---

## Parte 1: criar o Firebase (uns 10 minutos)

1. Entre em **https://console.firebase.google.com** com a sua conta Google e clique em **Criar projeto**. Dê um nome, por exemplo `mesada`. O Google Analytics pode ficar desligado.
2. No menu da esquerda, abra **Criação › Authentication › Vamos começar**. Na aba **Método de login**, ative **Google** e também **E-mail/senha** (só a primeira chave; o "link de e-mail" pode ficar desligado). Assim dá para entrar com conta Google ou com qualquer e-mail e senha.
3. Abra **Criação › Firestore Database › Criar banco de dados**. Escolha o local `southamerica-east1 (São Paulo)` e o **modo de produção**.
4. Ainda no Firestore, abra a aba **Regras**. Apague o que estiver lá e cole o conteúdo do arquivo `firestore.rules`. Troque `SEU_EMAIL@gmail.com` pelo seu e-mail Google, em letras minúsculas, e clique em **Publicar**.
5. Clique na engrenagem **› Configurações do projeto**. Em **Seus apps**, clique no ícone **Web `</>`**, dê o nome `Mesada` e registre (não precisa marcar Hosting). Vai aparecer um bloco `firebaseConfig`: copie esses valores para o `config.js`, ou mande para o Claude que ele preenche para você. Esses dados não são senha: quem protege os dados são as regras do passo 4.
6. Em **Authentication › Configurações › Domínios autorizados**, adicione o endereço do site, que você vai ter na Parte 2 (por exemplo `seuusuario.github.io`).

## Parte 2: publicar no GitHub Pages (grátis)

1. Crie uma conta em **https://github.com** se ainda não tiver.
2. Crie um repositório **público** chamado `mesada`. O GitHub Pages gratuito só funciona com repositório público. O código fica visível, mas os dados da família não: eles ficam no Firebase, protegidos pelas regras.
3. Envie os arquivos. O jeito mais fácil é **conectar o GitHub ao Claude** (https://claude.ai/connect-github), e aí o Claude envia e ativa o Pages para você. Se preferir fazer sozinho, use **Add file › Upload files**, arraste todo o conteúdo desta pasta (inclusive a pasta `icons`) e clique em **Commit changes**.
4. Em **Settings › Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
5. Em 1 ou 2 minutos o app fica no ar em `https://seuusuario.github.io/mesada/`.

## Parte 3: primeiro acesso

1. Abra o endereço do app e toque em **Entrar com Google** com a **sua** conta, a mesma que você colocou nas regras.
2. Vá em **Ajustes › Dados**, cole o conteúdo de `backup-2026-12-08.json` na caixa e toque em **Importar**. O Claude pode gerar um backup mais recente na hora da mudança, porque vocês continuam usando a versão do claude.ai até lá.
3. Quem entrar pela primeira vez e ainda não for da família vira um **pedido de acesso**: aparece um aviso para os pais, que aprovam com um toque (como pai/mãe ou como filho). Também dá para digitar os e-mails direto em **Ajustes › Família**.
4. Em **Ajustes › Família**, coloque o e-mail da sua esposa em **Pais** e o do Henrique em **Filhos**, um por linha, e salve.
   - Pais marcam atividades, lançam provas e editam tudo.
   - Filhos só consultam: não veem botões nem a aba Ajustes.
   - O Henrique precisa de uma conta Google. Para menores de 13 anos, o Google pede uma conta criada pelo **Family Link**.

## Parte 4: instalar no celular

**Android (Chrome):** abra o endereço do app, toque no menu **⋮** e escolha **Instalar app** (ou **Adicionar à tela inicial**). O cofrinho aparece como ícone, e o app abre em tela própria.

**iPhone (Safari):** abra o endereço no **Safari**, toque no botão **Compartilhar** (o quadrado com a seta) e escolha **Adicionar à Tela de Início**.

## Atualizações

Ao trocar algum arquivo, aumente o número em `sw.js` (`mesada-v1` vira `mesada-v2`). Assim os celulares baixam a versão nova na próxima vez que abrirem o app com internet.

## Mais tarde: Play Store

1. Acesse **https://www.pwabuilder.com**, cole o endereço do app e escolha **Package for stores › Android**. Ele gera o pacote (TWA) e um arquivo `assetlinks.json`.
2. O `assetlinks.json` precisa ficar em `https://SEU-DOMINIO/.well-known/assetlinks.json`, ou seja, na **raiz** do domínio. Em `seuusuario.github.io/mesada` isso não dá. As opções são um domínio próprio (por exemplo `mesadadohenrique.com.br`, apontado para o GitHub Pages) ou um repositório chamado `seuusuario.github.io`. Para vender o app, o domínio próprio é o mais indicado.
3. Será preciso uma conta de desenvolvedor no Google Play (taxa única de US$ 25) e uma política de privacidade. Se for vender para outras famílias, o app vai precisar de cadastro de família por usuário, porque hoje ele foi feito para uma família só.
