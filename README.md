# Gerador de declaração de uso de IA

Ferramenta gratuita que monta a declaração de uso de inteligência artificial
exigida pela **Portaria CNPq nº 3.004/2026** e pela **Portaria CAPES nº
494/2026**, em `.txt`, `.md` ou `.docx`.

➡️ **[Abrir o gerador](https://ia-para-pesquisa-academica.github.io/Gerador-de-declaracao-de-uso-de-IA/)**

## Nada do que você digita sai da sua máquina

A página roda inteira no navegador. Não há servidor, não há banco, não há
analytics, não há cookie de rastreio: o texto da declaração é montado em
JavaScript na própria máquina de quem preenche, e o arquivo é gerado ali.

Isso não é uma intenção, é uma regra conferida por código. Título, orientação,
agência e número de processo são conteúdo sob sigilo nos termos do art. 7º da
Portaria CNPq nº 3.004/2026, e por isso os arquivos do gerador não podem conter
`fetch`, `XMLHttpRequest`, `sendBeacon` nem `WebSocket` — nenhuma requisição,
nem para a própria origem. A publicação é bloqueada se algum aparecer.

O único envio externo opcional da página é o modal de novidades por e-mail
(formulário HTML comum apontando diretamente para o Google Forms do projeto),
que só dispara se o usuário optar por informar o e-mail e enviar — nada do que
é digitado nos campos do gerador de declaração é lido ou enviado. A publicação
confere arquivo por arquivo antes de subir.

## Este repositório é saída de publicação

**Não edite nada aqui.** O conteúdo vem de `ferramentas/` no repositório de
fontes do projeto e é publicado por `make publicar-gerador`; qualquer alteração
feita aqui é perdida na próxima publicação.

Lá o gerador é uma subpasta, `ferramentas/declaracao-ia/`, e existe um índice
que leva a ela. Na publicação a subpasta sobe para a raiz e o índice fica de
fora: o gerador é a página inicial, e o endereço não carrega um
`/declaracao-ia/` a mais.

## Licença

Este repositório adota licenciamento duplo:

- **Código-fonte** (`index.html`, `estilo.css`, `app.js`, `tema.js`, `links.js`):
  [**MIT**](LICENSE).
- **Textos da interface, modelos de redação e documentação**:
  [**CC BY 4.0**](https://creativecommons.org/licenses/by/4.0/deed.pt-br)
  (detalhes em [`LICENSE-CONTENT`](LICENSE-CONTENT)).
- **Atos normativos e saídas geradas**: os textos das portarias do CNPq e da
  CAPES são atos oficiais públicos (Lei nº 9.610/1998, art. 8º, IV). O texto da
  declaração produzido por quem preenche o formulário pode ser copiado, editado
  e incluído livremente em trabalhos, projetos e relatórios, sem obrigação de
  citação desta ferramenta.

Instituições e docentes podem indicar esta página ou adaptar o gerador para uso
didático, mantendo o crédito ao autor e o link para a versão original.

## Sobre

Parte do projeto **IA para Pesquisa** (@ia_para_pesquisa), dedicado ao
letramento sobre o uso de IA no contexto acadêmico.
