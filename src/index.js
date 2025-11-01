import { showMessage } from './message.js';
import './styles.css';

showMessage('Webpack works!');

// A15:
import logoUrl from './wallpaperflare.com_wallpaper.png';
const img = document.createElement('img');
img.src = logoUrl;
img.alt = 'Logo';
document.body.appendChild(img);

// A16: Dynamic import 
const btn = document.createElement('button');
btn.innerText = 'Load Feature';
btn.onclick = () => import('./feature.js').then(mod => mod.feature());
document.body.appendChild(btn);

// A17: Tree Shaking 
import { used /*, unused*/ } from './util.js';
used();
