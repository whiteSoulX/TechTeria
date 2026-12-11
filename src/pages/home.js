import { boot } from '../shell.js';
import { initBuilder } from '../modules/builder.js';
import { initReviews } from '../modules/reviews.js';
import { initIndustry } from '../modules/industry.js';
import { renderTeamPreview } from '../modules/team.js';
import { renderBento, renderSoftwareList, renderWays, fillCounts } from '../modules/corp.js';
import { initHeroChat, initWordReveal } from '../modules/motion.js';

boot(
  fillCounts,
  initHeroChat,
  initWordReveal,
  initBuilder,
  () => renderBento('#bento', ['brightsmile', 'dhakaflatfinder', 'blockexdse']),
  () => renderSoftwareList('#sw-list'),
  () => renderWays('#ways'),
  () => renderTeamPreview('#team-preview-root'),
  initReviews,
  initIndustry,
);
