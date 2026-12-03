# Atividade de Recuperação - Programação para Dispositivos Móveis - PDM

**App: Maratona Ghibli** - mostra os 22 filmes do Studio Ghibli, com busca pelo título e filtro por diretor. Dá para abrir os detalhes de cada filme, montar uma maratona, marcar os filmes já assistidos e ver quanto tempo falta. Os dados vêm da [Studio Ghibli API](https://ghibliapi.vercel.app/films) (gratuita, sem chave).

**Em dupla** · **6 questões** · vale **5,0 pontos**

| Questão | 01 | 02 | 03 | 04 | 05 | 06 | Total |
|---|---|---|---|---|---|---|---|
| Valor | 0,75 | 0,75 | 0,75 | 1,0 | 0,75 | 1,0 | **5,0** |

## Como rodar

```bash
npm install
npx expo start
```

Abram no celular pelo Expo Go (QR code) ou no emulador. Os `console.log` aparecem no terminal onde o `npx expo start` está rodando.

### Se o emulador não funcionar (Expo Web)

```bash
npx expo start --web
```

O app abre no navegador, com a largura de um celular. Na web, os `console.log` aparecem no **console do navegador** (F12 → aba Console).

### Sem internet

Se a internet ou a API não estiverem funcionando, troquem `USE_MOCK` para `true` em `src/api.ts`. O app passa a usar os dados salvos em `src/mock.ts` e as imagens da pasta `assets`, e funciona sem internet.

## Estrutura

O app segue MVVM: cada tela tem uma View (`*Screen.tsx`) e um ViewModel (`use*ViewModel.ts`) com o estado e a lógica.

```
App.tsx                                      -> carrega a fonte e alterna entre as abas e os detalhes
src/api.ts                                   -> Model: tipos e busca dos dados (API ou mock)
src/mock.ts                                  -> dados salvos dos filmes e personagens (não alterem)
src/utils.ts                                 -> formatação da duração, lista de diretores e resumo da maratona
src/theme.ts                                 -> cores, fontes e raios
src/modules/movies/MoviesScreen.tsx          -> View da aba Filmes (busca, filtro por diretor e cards)
src/modules/movies/useMoviesViewModel.ts     -> ViewModel da aba Filmes
src/modules/movie/MovieScreen.tsx            -> View dos detalhes de um filme
src/modules/movie/useMovieViewModel.ts       -> ViewModel dos detalhes
src/modules/marathon/MarathonScreen.tsx      -> View da aba Maratona (resumo e filmes escolhidos)
src/modules/marathon/useMarathonViewModel.ts -> ViewModel da maratona (usado no App.tsx)
src/components/MovieCard.tsx                 -> card de um filme na lista
src/components/MarathonCard.tsx              -> card de um filme na maratona
src/components/StarRating.tsx                -> nota do filme em estrelas
src/components/DirectorMovies.tsx            -> outros filmes do mesmo diretor
src/components/FilmReel.tsx                  -> desenho do rolo de filme
src/components/Loading.tsx                   -> rolo de filme girando enquanto carrega
```

A maratona é uma lista de objetos com o filme e se ele já foi assistido:

```ts
type MarathonItem = {
  movie: Movie;
  watched: boolean;
};
```

## Regras

- Não alterem `src/mock.ts`.
- Não instalem bibliotecas.
- Não renomeiem arquivos, funções ou componentes.
- As questões são independentes: dá para fazer em qualquer ordem.
- No final, o app deve abrir sem erros e sem avisos vermelhos/amarelos.

---

## Parte 1 - Corrigir erros

Encontrem a causa de cada problema e corrijam.

### Questão 01 - Busca e filtro por diretor (0,75)

**a)** Digitar na busca não muda nada: continuam os **22 filmes**. Escolher um diretor também não. A lista deve mostrar só os filmes que atendem à busca **e** ao diretor escolhido, ao mesmo tempo.

**b)** A busca só olha o título em inglês (`title`). Ela também deve achar o filme pelo título japonês que aparece embaixo dele no card (`romanisedTitle`).

Esperado:

| Busca | Diretor | Resultado |
|---|---|---|
| (vazia) | Isao Takahata | 5 filmes |
| `castle` | Todos | 2 filmes |
| `castle` | Isao Takahata | 0 filmes |
| `Omoide` | Todos | 2 filmes (Only Yesterday e When Marnie Was There) |
| `Omoide` | Isao Takahata | 1 filme (Only Yesterday) |

Dica: confiram a diferença entre `&&` e `||`. Ao misturar os dois na mesma conta, usem parênteses ou guardem cada parte em uma variável.

### Questão 02 - Detalhes não trocam de filme (0,75)

Abram o **My Neighbor Totoro** e toquem em **Próximo →**, no fim da tela. Os botões do fim da tela mudam, mas o filme continua sendo o Totoro.

**a)** Façam a tela carregar o filme novo sempre que o `id` mudar.

**b)** Depois de corrigir a letra a, olhem os **Personagens** ao trocar de filme: os do filme anterior continuam na tela, misturados com os do novo. Cada filme deve mostrar só os seus.

Esperado: My Neighbor Totoro → **Personagens (10)**; tocar em **Próximo →** abre o Kiki's Delivery Service → **Personagens (6)**; tocar em **← Anterior** volta para o Totoro → **Personagens (10)**.

### Questão 03 - Marcar como assistido (0,75)

Adicionem um filme à maratona (botão **+** do card) e, na aba **Maratona**, toquem em **Assistir**. Nada muda. Mas, ao ir para a aba Filmes e voltar, o filme aparece como **✓ Assistido**.

Corrijam a função `toggleWatched` do `useMarathonViewModel.ts`. Esperado: tocou em **Assistir** → o botão vira **✓ Assistido** (verde) na hora; tocou de novo → volta para **Assistir**. Os outros filmes da maratona não mudam.

Dica: criem uma lista **nova** com `map`, trocando só o filme tocado por um objeto **novo**. Para copiar um objeto mudando um campo: `{ ...pessoa, idade: 20 }`.

---

## Parte 2 - Criar

Procurem os comentários `// TODO Questão NN` no código. Os estilos já estão prontos no `StyleSheet` de cada componente.

### Questão 04 - Resumo da maratona (`src/utils.ts`) (1,0)

O quadro no alto da aba Maratona mostra sempre **0%** e **0min**. Escrevam a função `marathonSummary`, que recebe a lista da maratona e devolve um objeto com:

- `totalMinutes`: a soma da duração (`movie.runningTime`) de **todos** os filmes;
- `remainingMinutes`: a soma da duração só dos filmes **ainda não assistidos**;
- `percent`: quanto por cento dos **minutos** já foi assistido, arredondado com `Math.round`. Com a maratona vazia, deve ser `0`.

Esperado, com **My Neighbor Totoro**, **Kiki's Delivery Service** e **Spirited Away** na maratona:

| Situação | Percentual | Total | Falta |
|---|---|---|---|
| Maratona vazia | 0% assistido | 0min | 0min |
| Nenhum assistido | 0% assistido | 5h 12min | 5h 12min |
| Só o Totoro assistido | 28% assistido | 5h 12min | 3h 46min |
| Os três assistidos | 100% assistido | 5h 12min | 0min |

A tela já transforma os minutos em horas. Se a Questão 03 ainda não estiver pronta, toquem em **Assistir**, vão para a aba Filmes e voltem para ver o resumo mudar.

Dica: em JavaScript, `0 / 0` dá `NaN`. Se aparecer `NaN% assistido`, falta tratar a maratona vazia.

### Questão 05 - Nota em estrelas (`src/components/StarRating.tsx`) (0,75)

O `StarRating` já é usado nos cards e nos detalhes, e recebe `score`, a nota de 0 a 100 (ex.: `87`). Cada estrela vale 20 pontos: a quantidade de estrelas acesas é `score / 20`, arredondado com `Math.round`.

Dentro de uma `View` com o estilo `styles.row`, mostrem:

- **5** estrelas, cada uma em um `Text` com o estilo `styles.star` e o caractere `★`. As acesas também recebem o estilo `styles.starFilled` (amarelo);
- depois delas, um `Text` com o estilo `styles.score` e a nota com `%` (ex.: `87%`).

Esperado: Spirited Away → **5** acesas e `97%`; Howl's Moving Castle → **4** acesas e `87%`; Tales from Earthsea → **2** acesas e `41%`. Sem o aviso _"Each child in a list should have a unique "key" prop"_.

Dica: usem `map` na lista `STARS`, que já está no arquivo. A estrela 3, por exemplo, fica acesa quando há 3 ou mais estrelas acesas.

### Questão 06 - Do mesmo diretor (`src/components/DirectorMovies.tsx`) (1,0)

A seção **Do mesmo diretor**, na tela de detalhes, está vazia. O `DirectorMovies` já é usado nessa tela e recebe:

- `movies`: a lista com **todos** os 22 filmes;
- `current`: o filme que está na tela;
- `onSelect`: a função que abre outro filme pelo `id` (ex.: `onSelect(movie.id)`).

Mostrem os outros filmes do mesmo diretor, **sem** o filme que está na tela. Usem um `ScrollView` horizontal (`<ScrollView horizontal contentContainerStyle={styles.list}>`) e, para cada filme, um `Pressable` com o estilo `styles.item`, contendo:

- o pôster, `movie.poster` (`Image` com o estilo `styles.poster`);
- o título (estilo `styles.title`);
- o ano (estilo `styles.year`).

Ao tocar em um filme, chamem `onSelect` com o `id` dele. Se o diretor não tiver outro filme, mostrem no lugar da lista um `Text` com o estilo `styles.empty` e a frase **Nenhum outro filme de** com o nome do diretor.

Esperado: Tales from Earthsea → From Up on Poppy Hill e Earwig and the Witch; My Neighbor Totoro → **8** filmes, sem o próprio Totoro; Whisper of the Heart → **Nenhum outro filme de Yoshifumi Kondō.**

Para conferir o toque: `onSelect` muda o `id` da tela. Se a Questão 02 ainda não estiver pronta, o filme não troca, mas os botões **← Anterior** e **Próximo →** mudam.

Dica: primeiro usem `filter` para separar os filmes em uma variável, e depois `map` para mostrar.

"comitei na main perdao kkkkk"
