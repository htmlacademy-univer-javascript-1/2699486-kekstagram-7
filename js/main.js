import { generatePhotos } from './photo.js';
import { renderThumbnails } from './render-thumbnails.js';

const myPhotos = generatePhotos();
renderThumbnails(myPhotos);

generatePhotos();
