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

O site não tem destino externo algum fora os links de rodapé, que são
navegação e não envio: nenhum script publicado aqui contém endereço externo, e
a publicação confere isso arquivo por arquivo antes de subir.

## Este repositório é saída de publicação

**Não edite nada aqui.** O conteúdo vem de `ferramentas/` no repositório de
fontes do projeto e é publicado por `make publicar-gerador`; qualquer alteração
feita aqui é perdida na próxima publicação.

Lá o gerador é uma subpasta, `ferramentas/declaracao-ia/`, e existe um índice
que leva a ela. Na publicação a subpasta sobe para a raiz e o índice fica de
fora: o gerador é a página inicial, e o endereço não carrega um
`/declaracao-ia/` a mais.

## Sobre

Parte do projeto **IA para Pesquisa** (@ia_para_pesquisa), dedicado ao
letramento sobre o uso de IA no contexto acadêmico.
