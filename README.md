# Registro de Ocorrências

Aplicativo móvel feito com **React Native, TypeScript e Expo** para registrar ocorrências do dia a dia (problemas, defeitos, incidentes). Para cada ocorrência são guardados título, local, descrição, gravidade, status e uma foto opcional.

## Vídeo de demonstração

[▶️ Assistir ao vídeo do app funcionando](video-app.mp4) (4 min 42 s)

O vídeo mostra a navegação entre telas, o cadastro, a listagem, a alteração e a exclusão de registros, a persistência dos dados e o recurso nativo (câmera e galeria).

## Funcionalidades implementadas

- **Cadastro** de ocorrências com os campos título, local, descrição, gravidade e foto.
- **Validação** dos campos obrigatórios (título, local e descrição) antes de salvar. Os campos com erro ficam destacados em vermelho e mostram uma mensagem.
- **Listagem** das ocorrências com `FlatList`, mostrando o total e quantas estão abertas, e uma mensagem quando a lista está vazia.
- **Consulta**: tocar em uma ocorrência abre a tela de detalhes.
- **Alteração**: o botão *Marcar como resolvida* / *Reabrir* muda o status, e o botão *Editar* permite mudar qualquer campo.
- **Exclusão**, com mensagem de confirmação.
- A lista é **atualizada automaticamente** sempre que a tela volta a aparecer.
- Mensagens de sucesso e de erro (`Alert`) ao salvar.

## Mecanismo de persistência

**AsyncStorage** (`@react-native-async-storage/async-storage`). A lista de ocorrências é salva em formato JSON na chave `@ocorrencias` (arquivo `src/storage/ocorrenciaStorage.ts`). Cada cadastro, alteração e exclusão grava a lista no aparelho. Ao abrir o app, os dados são lidos de novo, então tudo continua lá depois de fechar e reabrir.

## Recurso nativo implementado

**Câmera e galeria de imagens** (`expo-image-picker`), no arquivo `src/services/foto.ts`. No formulário, o usuário pode tirar uma foto ou escolher uma da galeria para anexar à ocorrência. A foto aparece na tela de detalhes.

- Se o usuário **negar a permissão**, o app mostra um aviso e a ocorrência pode ser salva sem foto.
- Se a **câmera não estiver disponível** (por exemplo, em um emulador), o app avisa e sugere usar a galeria.

## Navegação

Navegação em pilha (**Stack**) com React Navigation e três telas:

| Tela | Finalidade |
| --- | --- |
| `ListaScreen` | Tela inicial: nome do app, resumo e lista de ocorrências |
| `FormularioScreen` | Cadastro e edição de uma ocorrência |
| `DetalhesScreen` | Consulta, mudança de status e exclusão |

## Organização do código

```
App.tsx                         navegação (Stack) com as três telas
src/
├── types/ocorrencia.ts         tipos TypeScript (Ocorrencia, Gravidade, Status, rotas)
├── storage/ocorrenciaStorage.ts  salvar, buscar, alterar e excluir no AsyncStorage
├── services/foto.ts            câmera e galeria
├── components/
│   ├── Botao.tsx               botão padrão (props: titulo, onPress, cor)
│   ├── Campo.tsx               campo de texto com rótulo e erro
│   └── OcorrenciaCard.tsx      item da lista
└── screens/
    ├── ListaScreen.tsx
    ├── FormularioScreen.tsx
    └── DetalhesScreen.tsx
```

## Instalação e execução

Requisitos: Node.js 20 ou mais recente e o aplicativo **Expo Go** no celular.

```bash
npm install
```

```bash
npx expo start
```

Leia o QR code com o Expo Go (Android) ou com a câmera do iPhone.

## Bibliotecas adicionais utilizadas

| Biblioteca | Uso |
| --- | --- |
| `@react-navigation/native` e `@react-navigation/native-stack` | Navegação entre telas |
| `react-native-screens` e `react-native-safe-area-context` | Dependências da navegação |
| `@react-native-async-storage/async-storage` | Persistência dos dados |
| `expo-image-picker` | Câmera e galeria |
