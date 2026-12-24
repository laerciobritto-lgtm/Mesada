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
| `firestore.rules` | Regras de segurança: cada família só vê os próprios dados; só os pais escrevem, e o filho só grava as marcações que esperam aprovação |
| `backup-2026-12-08.json` | Cópia dos dados atuais, para importar no app novo |

---

## Parte 1: criar o Firebase (uns 10 minutos)

1. Entre em **https://console.firebase.google.com** com a sua conta Google e clique em **Criar projeto**. Dê um nome, por exemplo `mesada`. O Google Analytics pode ficar desligado.
2. No menu da esquerda, abra **Criação › Authentication › Vamos começar**. Na aba **Método de login**, ative **Google** e também **E-mail/senha** (só a primeira chave; o "link de e-mail" pode ficar desligado). Assim dá para entrar com conta Google ou com qualquer e-mail e senha.
3. Abra **Criação › Firestore Database › Criar banco de dados**. Escolha o local `southamerica-east1 (São Paulo)` e o **modo de produção**.
4. Ainda no Firestore, abra a aba **Regras**. Apague o que estiver lá e cole o conteúdo do arquivo `firestore.rules`. Troque `SEU_EMAIL@gmail.com` pelo seu e-mail, em letras minúsculas (só é usado para os dados do formato antigo), e clique em **Publicar**.
5. Clique na engrenagem **› Configurações do projeto**. Em **Seus apps**, clique no ícone **Web `</>`**, dê o nome `Mesada` e registre (não precisa marcar Hosting). Vai aparecer um bloco `firebaseConfig`: copie esses valores para o `config.js`, ou mande para o Claude que ele preenche para você. Esses dados não são senha: quem protege os dados são as regras do passo 4.
6. Em **Authentication › Configurações › Domínios autorizados**, adicione o endereço do site, que você vai ter na Parte 2 (por exemplo `seuusuario.github.io`).

## Parte 2: publicar no GitHub Pages (grátis)

1. Crie uma conta em **https://github.com** se ainda não tiver.
2. Crie um repositório **público** chamado `mesada`. O GitHub Pages gratuito só funciona com repositório público. O código fica visível, mas os dados da família não: eles ficam no Firebase, protegidos pelas regras.
3. Envie os arquivos. O jeito mais fácil é **conectar o GitHub ao Claude** (https://claude.ai/connect-github), e aí o Claude envia e ativa o Pages para você. Se preferir fazer sozinho, use **Add file › Upload files**, arraste todo o conteúdo desta pasta (inclusive a pasta `icons`) e clique em **Commit changes**.
4. Em **Settings › Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
5. Em 1 ou 2 minutos o app fica no ar em `https://seuusuario.github.io/mesada/`.

## Parte 3: primeiro acesso

1. Abra o endereço do app e entre com Google ou com qualquer e-mail e senha (**Criar conta**).
2. Quem ainda não está em nenhuma família vê a tela **Bem-vindo**: pode criar uma família nova (nome da família e do primeiro filho) ou pedir para alguém da família colocar o e-mail dele em **Ajustes › Família**. Quando isso é salvo, a tela abre sozinha.
3. Cada família só enxerga os próprios dados.
4. **Vários filhos:** em **Ajustes › Filhos**, adicione cada filho. Cada um tem atividades, provas, descontos, regras e mesada separados. Os pais trocam de filho tocando no nome dele no alto da tela.
5. Em **Ajustes › Família**:
   - **Pais**: marcam atividades, lançam provas e editam tudo.
   - **Filhos com conta própria**: o e-mail do filho e qual perfil é o dele. O filho só vê o próprio perfil e marca o que fez, para os pais aprovarem. O filho não precisa de conta: o perfil funciona sem ela.
6. Quem tinha os dados no formato antigo (uma família só, até dez/2026): na primeira vez que um dos pais abre a versão nova, o app copia tudo para o perfil do primeiro filho. Os dados antigos continuam guardados.

## Marcações do filho, com aprovação dos pais

- No **modo filho** (ou na conta do filho), ele toca nas atividades que fez. Elas ficam em amarelo, **esperando aprovação**, e não somam pontos nem dinheiro. Ele pode desmarcar enquanto ninguém respondeu.
- Na tela **Hoje** dos pais aparece o cartão **Para aprovar**, com tudo o que está esperando, de qualquer dia: **Aprovar**, **Recusar** ou **Aprovar todas**. O número ao lado do nome de cada filho mostra quantas esperam.
- Aprovada, a atividade passa a valer os pontos. Recusada, o filho vê "não aprovada" e pode marcar de novo.
- Os pais continuam marcando direto, como sempre: vale na hora.
- **Para o filho marcar pela conta dele**, publique as regras novas: no Firebase, **Firestore Database › Regras**, cole o bloco `match /pending/{dia}` do arquivo `firestore.rules` logo acima de `match /{colecao}/{id}` (o de dentro de `children`) e toque em **Publicar**. No modo filho aberto no celular dos pais, isso não é preciso.

## Como calcular a mesada (Ajustes › Regras e dinheiro)

Cada filho tem o seu jeito de calcular, e dá para trocar quando quiser. Nada é apagado na troca.

- **Por pontos** (o jeito de sempre): cada ponto vale um valor fixo (ex.: R$ 0,10) e cada prova vale o valor da escala. A mesada é a soma.
- **Por valor máximo**: você escreve quanto quer pagar no mês, no máximo, e escolhe quanto vai para as atividades e quanto vai para as provas (ex.: 70% e 30%).
  - As atividades dividem a parte delas sozinhas, pelos pontos e pelos dias de cada uma, ou você desmarca e escreve a parte de cada atividade (precisa somar 100%).
  - Cada atividade ganha a parte dela conforme é feita nos dias marcados do mês. Pontos perdidos descontam pelo valor médio de um ponto.
  - As provas do mês dividem a parte das provas em partes iguais. A escala vale como proporção: a nota que leva o maior valor da escala ganha a parte inteira; se 9 vale R$ 20 e 8 vale R$ 15, a nota 8 leva 75%.
  - Num mês sem prova com nota, a parte das provas não é paga. A mesada nunca passa do valor máximo e nunca fica negativa.

## Parte 4: instalar no celular

**Android (Chrome):** abra o endereço do app, toque no menu **⋮** e escolha **Instalar app** (ou **Adicionar à tela inicial**). O cofrinho aparece como ícone, e o app abre em tela própria.

**iPhone (Safari):** abra o endereço no **Safari**, toque no botão **Compartilhar** (o quadrado com a seta) e escolha **Adicionar à Tela de Início**.

## Atualizações

Ao trocar algum arquivo, aumente o número em `sw.js` (`mesada-v1` vira `mesada-v2`). Assim os celulares baixam a versão nova na próxima vez que abrirem o app com internet.

## Mais tarde: Play Store

1. Acesse **https://www.pwabuilder.com**, cole o endereço do app e escolha **Package for stores › Android**. Ele gera o pacote (TWA) e um arquivo `assetlinks.json`.
2. O `assetlinks.json` precisa ficar em `https://SEU-DOMINIO/.well-known/assetlinks.json`, ou seja, na **raiz** do domínio. Em `seuusuario.github.io/mesada` isso não dá. As opções são um domínio próprio (por exemplo `mesadadohenrique.com.br`, apontado para o GitHub Pages) ou um repositório chamado `seuusuario.github.io`. Para vender o app, o domínio próprio é o mais indicado.
3. Será preciso uma conta de desenvolvedor no Google Play (taxa única de US$ 25) e uma política de privacidade.
