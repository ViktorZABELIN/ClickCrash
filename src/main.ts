import { startApp } from './app';
import './styles/main.css';

const host = document.getElementById('app');
if (!host) {
  throw new Error('Missing #app');
}

startApp(host);
