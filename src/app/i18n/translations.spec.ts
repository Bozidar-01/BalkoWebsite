import { CONTACT_T } from '../pages/contact/contact.i18n';
import { FLYERS_T } from '../pages/flyers/flyers.i18n';
import { HOME } from '../pages/home/home.i18n';
import { JOBS_T } from '../pages/jobs/jobs.i18n';
import { PRIVACY_T } from '../pages/privacy/privacy.i18n';
import { STORES_T } from '../pages/stores/stores.i18n';
import { STORY_T } from '../pages/story/story.i18n';
import { FOLLOW_T } from '../shared/follow.i18n';
import { DICT } from './dict';

/** Every text field, as a dotted path, so a missing translation is named in the failure. */
function keys(v: unknown, path = ''): string[] {
  if (v === null || typeof v !== 'object') return [path];
  return Object.entries(v).flatMap(([k, x]) => keys(x, path ? `${path}.${k}` : k)).sort();
}

describe('translations', () => {
  const all: Record<string, any> = { DICT, CONTACT_T, FLYERS_T, HOME, JOBS_T, PRIVACY_T, STORES_T, STORY_T, FOLLOW_T };

  for (const [name, text] of Object.entries(all)) {
    it(`${name} has the same fields in mk, sq and en`, () => {
      expect(keys(text.sq)).toEqual(keys(text.mk));
      expect(keys(text.en)).toEqual(keys(text.mk));
    });
  }
});
