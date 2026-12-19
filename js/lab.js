import { bindTheme } from './theme.js';
import { installRefraction } from './glass.js';

bindTheme();
installRefraction(document.querySelector('.nav'));
