import { Game } from './game/Game';
import { initSheets } from './game/view/sheets';
import { mountShell } from './game/view/shell';

export function startApp(host: HTMLElement): () => void {
  const dom = mountShell(host);
  const disposeSheets = initSheets(dom.root);
  const game = new Game(dom);
  return () => {
    disposeSheets();
    game.dispose();
  };
}
