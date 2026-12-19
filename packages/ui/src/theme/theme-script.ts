export const THEME_STORAGE_KEY = 'rastro-theme';

/**
 * Script inline para o <head>: aplica o tema salvo antes da primeira pintura, sem piscar.
 * Sem tema salvo, o CSS segue a preferência do sistema.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;}}catch(e){}})();`;
