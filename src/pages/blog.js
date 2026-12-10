import { boot } from '../shell.js';
import { initBlogCards } from '../modules/blog.js';

boot(() => initBlogCards('#posts'));
