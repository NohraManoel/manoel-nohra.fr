// Catches content mistakes the build doesn't see: missing files, bad links, forgotten translations.
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { test } from 'node:test';
import { projects } from '../src/data/projects.ts';
import { resumeData } from '../src/data/resume.ts';
import { translations } from '../src/data/translations.ts';
import { getYoutubeEmbedUrl } from '../src/utils/youtube.ts';

// Listed rather than checked with existsSync: Windows ignores case, the web server doesn't
const publicFiles = new Set(
  readdirSync('public', { recursive: true }).map((file) => '/' + file.replaceAll('\\', '/')),
);
const assertPublicFile = (path) => assert.ok(publicFiles.has(path), `missing file: public${path}`);

test('YouTube links are recognised', () => {
  const embed = /^https:\/\/www\.youtube\.com\/embed\/KRVpX3zIQgg\?/;
  assert.match(getYoutubeEmbedUrl('https://youtu.be/KRVpX3zIQgg?si=abc'), embed);
  assert.match(getYoutubeEmbedUrl('https://www.youtube.com/watch?t=5&v=KRVpX3zIQgg'), embed);
  assert.equal(getYoutubeEmbedUrl('/images/EOD/Craft.png'), null);
});

test('project media are YouTube links or existing files', () => {
  for (const src of projects.flatMap((p) => p.media)) {
    if (!getYoutubeEmbedUrl(src)) assertPublicFile(src);
  }
});

test('projects have the same content in both languages', () => {
  for (const { title, description, tags } of projects) {
    // [].concat: a description is a string or a list of paragraphs
    assert.equal([].concat(description.en).length, [].concat(description.fr).length, `${title}: description`);
    assert.equal(tags.en.length, tags.fr.length, `${title}: tags`);
  }
});

test('project dates can be sorted', () => {
  for (const { title, date } of projects) {
    if (date) assert.match(date, /^(ongoing|\d{4}-(0[1-9]|1[0-2]))$/, title);
  }
});

test('resume logos and CVs exist', () => {
  for (const lang of ['en', 'fr']) {
    const { skills, internships, education, extracurriculars } = resumeData[lang];
    const logos = [...internships, ...education, ...extracurriculars].map((e) => e.companyLogo);
    const icons = skills.flatMap((s) => s.items).map((s) => s.icon);
    [...logos, ...icons].filter((path) => path?.startsWith('/')).forEach(assertPublicFile);
    assertPublicFile(translations[lang].cvHref);
  }
});
