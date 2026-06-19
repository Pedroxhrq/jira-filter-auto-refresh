# Jira Filter Auto Refresh

## English

### Overview

Jira Filter Auto Refresh is a small browser script for Jira filter pages. It finds the page refresh control and clicks it every 30 seconds while the tab remains open.

The script is intended for quick manual use from the browser DevTools console. It does not require a build step, package manager, browser extension, or Jira administration access.

### Project Files

- `jira-filter-auto-refresh.js`: the script to paste into the browser console.
- `README.md`: project documentation in English and Brazilian Portuguese.
- `LICENSE`: GNU General Public License text.

### Requirements

- A modern browser.
- Access to a Jira filter page.
- Permission to run JavaScript in your browser DevTools console.

### How To Use

1. Open the Jira filter page that you want to refresh automatically.
2. Open browser DevTools.
3. Go to the Console tab.
4. Paste the contents of `jira-filter-auto-refresh.js`.
5. Press Enter.

After it starts, the script logs this message:

```text
[Jira auto refresh] Started. Refresh will run every 30 seconds.
```

### Available Commands

Stop the automatic refresh timer:

```js
window.jiraFilterAutoRefresh.stop();
```

Trigger one refresh manually using the same button finder:

```js
window.jiraFilterAutoRefresh.refreshNow();
```

### How It Works

The script searches the current page for common Jira refresh controls. It checks:

- `aria-label`
- `title`
- `data-testid`
- visible button or link text
- elements with `button`, `a`, or `role="button"`

It supports common English and Portuguese refresh words, including:

- `refresh`
- `refresh results`
- `reload`
- `atualizar`
- `recarregar`
- `actualizar`

The script skips hidden controls and disabled controls before clicking.

If you paste the script more than once, it stops the previous timer before creating a new one. This prevents multiple refresh timers from running at the same time.

### Configuration

Open `jira-filter-auto-refresh.js` and edit these values if needed:

```js
const REFRESH_INTERVAL_MS = 30_000;
const CLICK_IMMEDIATELY = false;
```

- `REFRESH_INTERVAL_MS`: refresh interval in milliseconds. The default is 30 seconds.
- `CLICK_IMMEDIATELY`: when `true`, the script clicks refresh immediately after starting. When `false`, it waits for the first 30-second interval.

If Jira changes its markup or your Jira instance uses a custom language, update:

- `REFRESH_WORDS`
- `SELECTOR_CANDIDATES`

### Troubleshooting

If the refresh button is not found, the console shows:

```text
[Jira auto refresh] Refresh button was not found.
```

Check that:

- The Jira filter page is fully loaded.
- The refresh button is visible.
- The refresh button is not disabled.
- The button label, title, or accessibility text contains one of the configured refresh words.

If needed, inspect the refresh button in DevTools and add a more specific selector to `SELECTOR_CANDIDATES`.

### Limitations

- The script only runs while the tab is open.
- Reloading or closing the tab stops the script.
- Browser or Jira security policies can block manual console scripts in some managed environments.
- This script clicks an existing Jira page control. It does not call Jira APIs directly.

### License

This project is distributed under the GNU General Public License version 3. See `LICENSE`.

## Português (Brasil)

### Visão Geral

Jira Filter Auto Refresh é um pequeno script de navegador para páginas de filtro do Jira. Ele encontra o controle de atualização da página e clica nele a cada 30 segundos enquanto a aba permanece aberta.

O script foi feito para uso manual rápido no console do DevTools do navegador. Ele não precisa de etapa de build, gerenciador de pacotes, extensão de navegador ou acesso administrativo ao Jira.

### Arquivos Do Projeto

- `jira-filter-auto-refresh.js`: o script para colar no console do navegador.
- `README.md`: documentação do projeto em inglês e português do Brasil.
- `LICENSE`: texto da GNU General Public License.

### Requisitos

- Um navegador moderno.
- Acesso a uma página de filtro do Jira.
- Permissão para executar JavaScript no console do DevTools do navegador.

### Como Usar

1. Abra a página de filtro do Jira que você quer atualizar automaticamente.
2. Abra o DevTools do navegador.
3. Entre na aba Console.
4. Cole o conteúdo de `jira-filter-auto-refresh.js`.
5. Pressione Enter.

Depois de iniciar, o script registra esta mensagem:

```text
[Jira auto refresh] Started. Refresh will run every 30 seconds.
```

### Comandos Disponíveis

Parar o temporizador de atualização automática:

```js
window.jiraFilterAutoRefresh.stop();
```

Executar uma atualização manual usando o mesmo localizador de botão:

```js
window.jiraFilterAutoRefresh.refreshNow();
```

### Como Funciona

O script procura na página atual por controles comuns de atualização do Jira. Ele verifica:

- `aria-label`
- `title`
- `data-testid`
- texto visível de botões ou links
- elementos com `button`, `a` ou `role="button"`

Ele suporta palavras comuns de atualização em inglês e português, incluindo:

- `refresh`
- `refresh results`
- `reload`
- `atualizar`
- `recarregar`
- `actualizar`

O script ignora controles ocultos e controles desabilitados antes de clicar.

Se você colar o script mais de uma vez, ele para o temporizador anterior antes de criar um novo. Isso evita que vários temporizadores de atualização rodem ao mesmo tempo.

### Configuração

Abra `jira-filter-auto-refresh.js` e edite estes valores se necessário:

```js
const REFRESH_INTERVAL_MS = 30_000;
const CLICK_IMMEDIATELY = false;
```

- `REFRESH_INTERVAL_MS`: intervalo de atualização em milissegundos. O padrão é 30 segundos.
- `CLICK_IMMEDIATELY`: quando `true`, o script clica em atualizar imediatamente após iniciar. Quando `false`, ele espera o primeiro intervalo de 30 segundos.

Se o Jira mudar a marcação HTML ou se a sua instância do Jira usar um idioma customizado, atualize:

- `REFRESH_WORDS`
- `SELECTOR_CANDIDATES`

### Solução De Problemas

Se o botão de atualização não for encontrado, o console mostra:

```text
[Jira auto refresh] Refresh button was not found.
```

Verifique se:

- A página de filtro do Jira carregou completamente.
- O botão de atualização está visível.
- O botão de atualização não está desabilitado.
- O rótulo, título ou texto de acessibilidade do botão contém uma das palavras de atualização configuradas.

Se necessário, inspecione o botão de atualização no DevTools e adicione um seletor mais específico em `SELECTOR_CANDIDATES`.

### Limitações

- O script só roda enquanto a aba está aberta.
- Recarregar ou fechar a aba para o script.
- Políticas de segurança do navegador ou do Jira podem bloquear scripts manuais no console em alguns ambientes gerenciados.
- Este script clica em um controle existente da página do Jira. Ele não chama APIs do Jira diretamente.

### Licença

Este projeto é distribuído sob a GNU General Public License versão 3. Consulte `LICENSE`.
