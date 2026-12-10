import { boot } from '../shell.js';
import { $ } from '../lib/core.js';
import { initBlogCards } from '../modules/blog.js';

boot(() => initBlogCards('#posts', { exclude: $('#posts')?.dataset.exclude }));
