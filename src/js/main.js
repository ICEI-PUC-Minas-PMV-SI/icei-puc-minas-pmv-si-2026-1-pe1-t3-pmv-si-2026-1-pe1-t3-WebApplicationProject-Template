import { appConfig } from './modules/app-config.js';

const title = document.querySelector('title');

if (title) {
  title.textContent = appConfig.appName;
}

console.info(`${appConfig.appName} carregado com sucesso.`);
