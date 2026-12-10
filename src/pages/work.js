import { boot } from '../shell.js';
import { renderProjectGrid } from '../modules/corp.js';

boot(() => renderProjectGrid('#proj-grid', '#proj-filter'));
