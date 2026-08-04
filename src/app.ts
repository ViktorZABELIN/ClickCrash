import { Game } from './game/Game';
import { mountShell } from './game/view/shell';

export function startApp(host: HTMLElement): () => void {
  const dom = mountShell(host);
  const game = new Game(dom);
  return () => game.dispose();
}
