// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 PHP

(() => {
  const REFRESH_INTERVAL_MS = 30_000;
  const CLICK_IMMEDIATELY = false;

  const REFRESH_WORDS = [
    "refresh",
    "refresh results",
    "reload",
    "atualizar",
    "recarregar",
    "actualizar",
  ];

  const SELECTOR_CANDIDATES = [
    'button[aria-label*="refresh" i]',
    'button[title*="refresh" i]',
    '[role="button"][aria-label*="refresh" i]',
    '[role="button"][title*="refresh" i]',
    'a[aria-label*="refresh" i]',
    'a[title*="refresh" i]',
    '[data-testid*="refresh" i]',
    '[aria-label*="refresh" i]',
    '[title*="refresh" i]',
    'button[aria-label*="atualizar" i]',
    'button[title*="atualizar" i]',
    '[role="button"][aria-label*="atualizar" i]',
    '[role="button"][title*="atualizar" i]',
    'a[aria-label*="atualizar" i]',
    'a[title*="atualizar" i]',
    '[aria-label*="atualizar" i]',
    '[title*="atualizar" i]',
    'button[aria-label*="recarregar" i]',
    'button[title*="recarregar" i]',
    '[role="button"][aria-label*="recarregar" i]',
    '[role="button"][title*="recarregar" i]',
    'a[aria-label*="recarregar" i]',
    'a[title*="recarregar" i]',
    '[aria-label*="recarregar" i]',
    '[title*="recarregar" i]',
  ];

  if (window.jiraFilterAutoRefresh?.stop) {
    window.jiraFilterAutoRefresh.stop();
  }

  function getClickableElement(element) {
    return element.closest('button, a, [role="button"]') || element;
  }

  function isVisible(element) {
    const style = window.getComputedStyle(element);
    return (
      style.display !== "none" &&
      style.visibility !== "hidden" &&
      element.getClientRects().length > 0
    );
  }

  function isDisabled(element) {
    return (
      element.disabled === true ||
      element.getAttribute("aria-disabled") === "true" ||
      element.closest('[aria-disabled="true"]') !== null
    );
  }

  function getSearchText(element) {
    const searchParts = [
      element.getAttribute("aria-label"),
      element.getAttribute("title"),
      element.getAttribute("data-testid"),
      element.innerText,
      element.textContent,
    ];

    element.querySelectorAll("[aria-label], [title], [data-testid]").forEach((child) => {
      searchParts.push(
        child.getAttribute("aria-label"),
        child.getAttribute("title"),
        child.getAttribute("data-testid"),
      );
    });

    return searchParts.filter(Boolean).join(" ").toLowerCase();
  }

  function hasRefreshText(element) {
    const searchText = getSearchText(element);
    return REFRESH_WORDS.some((word) => searchText.includes(word));
  }

  function querySelectorCandidates() {
    const matches = new Set();

    for (const selector of SELECTOR_CANDIDATES) {
      try {
        document.querySelectorAll(selector).forEach((element) => {
          matches.add(getClickableElement(element));
        });
      } catch {
        // Keep trying other selectors if the browser rejects one selector.
      }
    }

    document.querySelectorAll('button, a, [role="button"]').forEach((element) => {
      if (hasRefreshText(element)) {
        matches.add(element);
      }
    });

    return [...matches];
  }

  function findRefreshButton() {
    return querySelectorCandidates().find(
      (element) => isVisible(element) && !isDisabled(element) && hasRefreshText(element),
    );
  }

  function refreshNow() {
    const button = findRefreshButton();

    if (!button) {
      console.warn("[Jira auto refresh] Refresh button was not found.");
      return false;
    }

    button.click();
    console.info(`[Jira auto refresh] Clicked refresh at ${new Date().toLocaleTimeString()}.`);
    return true;
  }

  const timerId = window.setInterval(refreshNow, REFRESH_INTERVAL_MS);

  window.jiraFilterAutoRefresh = {
    refreshNow,
    stop() {
      window.clearInterval(timerId);
      console.info("[Jira auto refresh] Stopped.");
    },
  };

  if (CLICK_IMMEDIATELY) {
    refreshNow();
  }

  console.info("[Jira auto refresh] Started. Refresh will run every 30 seconds.");
})();
