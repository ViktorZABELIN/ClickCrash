export type SheetId = 'upgrades' | 'tech' | 'help' | 'settings';

const SHEETS: SheetId[] = ['upgrades', 'tech', 'help', 'settings'];

function sheetElementId(id: SheetId): string {
  switch (id) {
    case 'upgrades':
      return 'sheetUpgrades';
    case 'tech':
      return 'sheetTech';
    case 'help':
      return 'sheetHelp';
    case 'settings':
      return 'sheetSettings';
    default: {
      const _exhaustive: never = id;
      return _exhaustive;
    }
  }
}

function openButtonId(id: SheetId): string {
  switch (id) {
    case 'upgrades':
      return 'openUpgrades';
    case 'tech':
      return 'openTech';
    case 'help':
      return 'openHelp';
    case 'settings':
      return 'openSettings';
    default: {
      const _exhaustive: never = id;
      return _exhaustive;
    }
  }
}

function closeButtonId(id: SheetId): string {
  switch (id) {
    case 'upgrades':
      return 'closeUpgrades';
    case 'tech':
      return 'closeTech';
    case 'help':
      return 'closeHelp';
    case 'settings':
      return 'closeSettings';
    default: {
      const _exhaustive: never = id;
      return _exhaustive;
    }
  }
}

export function initSheets(root: HTMLElement): () => void {
  const sheets = new Map<SheetId, HTMLElement>();
  const openButtons = new Map<SheetId, HTMLButtonElement>();
  const closeButtons = new Map<SheetId, HTMLButtonElement>();
  const cleanups: Array<() => void> = [];

  for (const id of SHEETS) {
    const sheet = root.querySelector<HTMLElement>(`#${sheetElementId(id)}`);
    const openBtn = root.querySelector<HTMLButtonElement>(`#${openButtonId(id)}`);
    const closeBtn = root.querySelector<HTMLButtonElement>(`#${closeButtonId(id)}`);
    if (!sheet || !openBtn || !closeBtn) {
      throw new Error(`Missing sheet chrome for ${id}`);
    }
    sheets.set(id, sheet);
    openButtons.set(id, openBtn);
    closeButtons.set(id, closeBtn);
  }

  const closeAll = (): void => {
    for (const sheet of sheets.values()) {
      sheet.classList.add('hidden');
      sheet.setAttribute('aria-hidden', 'true');
    }
    root.classList.remove('app-shell--sheet-open');
  };

  const open = (id: SheetId): void => {
    closeAll();
    const sheet = sheets.get(id);
    if (!sheet) return;
    sheet.classList.remove('hidden');
    sheet.setAttribute('aria-hidden', 'false');
    root.classList.add('app-shell--sheet-open');
  };

  for (const id of SHEETS) {
    const openBtn = openButtons.get(id);
    const closeBtn = closeButtons.get(id);
    if (!openBtn || !closeBtn) continue;

    const onOpen = (): void => open(id);
    const onClose = (): void => closeAll();
    openBtn.addEventListener('click', onOpen);
    closeBtn.addEventListener('click', onClose);
    cleanups.push(() => openBtn.removeEventListener('click', onOpen));
    cleanups.push(() => closeBtn.removeEventListener('click', onClose));
  }

  const onKeyDown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape') closeAll();
  };
  document.addEventListener('keydown', onKeyDown);
  cleanups.push(() => document.removeEventListener('keydown', onKeyDown));

  closeAll();

  return () => {
    for (const fn of cleanups) fn();
  };
}
