# app-react-native

Aplicativo de tarefas em **React Native + TypeScript** (Expo), projeto de portfólio de **Rodrigo Lopes da Silva**.

Funcionalidades:

- Adicionar tarefas
- Marcar tarefas como concluídas (toque na tarefa)
- Excluir tarefas
- Contador de tarefas pendentes
- Estado local com React Hooks (`useState` / `useMemo`) — sem backend

## Stack

- React Native 0.76
- Expo SDK 52
- TypeScript

## Como rodar

Pré-requisitos: Node.js 18 ou superior e o app **Expo Go** no celular (ou um emulador Android/iOS).

```bash
npm install
npm start
```

Depois escaneie o QR Code com o Expo Go, ou rode direto:

```bash
npm run android   # emulador/dispositivo Android
npm run ios       # simulador iOS (macOS)
```

## Scripts

| Comando             | Descrição                            |
| ------------------- | ------------------------------------ |
| `npm start`         | Inicia o Expo                        |
| `npm run android`   | Inicia já apontando para o Android   |
| `npm run ios`       | Inicia já apontando para o iOS       |
| `npm run typecheck` | Verifica os tipos com `tsc --noEmit` |

## Estrutura

```
App.tsx                    # tela principal e estado das tarefas
src/
  types.ts                 # tipo Task
  components/
    TaskItem.tsx           # item da lista (concluir/excluir)
app.json                   # configuração do Expo
babel.config.js            # preset do Babel (Expo)
```
