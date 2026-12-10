import { boot } from '../shell.js';
import { initBuilder } from '../modules/builder.js';
import { initReviews } from '../modules/reviews.js';
import { initIndustry } from '../modules/industry.js';
import { initBlogCards } from '../modules/blog.js';
import { renderTeamPreview } from '../modules/team.js';
import { estimate } from '../data/estimate.js';
import { fmtMoney } from '../modules/estimator.js';
import { renderServiceGroups, renderModels, renderProjectRows, renderIndustries, renderStack, fillCounts } from '../modules/corp.js';

boot(
  fillCounts,
  () => { const e = estimate({ type: 'webapp' }); const el = document.getElementById('collage-price'); if (el) el.textContent = `${fmtMoney(e.low, 'bdt')} – ${fmtMoney(e.high, 'bdt')}`; },
  () => renderServiceGroups('#svc-groups'),
  initBuilder,
  () => renderModels('#models-root'),
  () => renderProjectRows('#proj-rows', ['brightsmile', 'dhakaflatfinder', 'blockexdse']),
  () => renderIndustries('#industries-root'),
  () => renderStack('#tech-root'),
  () => renderTeamPreview('#team-preview-root'),
  initReviews,
  () => initBlogCards('#posts'),
  initIndustry,
);
