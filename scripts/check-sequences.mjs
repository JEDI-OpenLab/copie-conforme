// Vérifie que les textes du jeu (sequences/*.md) sont repris mot pour mot du
// scénario détaillé : répliques, consignes, options, cellules et feedbacks.
// Les écarts de casse, d'italique, de guillemets et d'espaces sont ignorés.
// Les passages précédés d'un commentaire « Version web » sont signalés à part.
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { gfm } from 'micromark-extension-gfm';
import { gfmFromMarkdown } from 'mdast-util-gfm';
import { toString } from 'mdast-util-to-string';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const norm = (s) =>
	s
		.toLowerCase()
		.replace(/[  ]/g, ' ')
		.replace(/[*_`«»“”"]/g, '')
		.replace(/’/g, "'")
		.replace(/\s+/g, ' ')
		.replace(/^[\s.;:,]+|[\s.;:,]+$/g, '')
		.trim();
// Les mentions « (H5P …) » propres à la mise en œuvre Moodle sont retirées de la référence.
const reference = norm(
	readFileSync(join(root, 'conception/scenario-detaille.md'), 'utf8').replace(/\s*\((?:Contenu interactif, )?H5P[^)]*\)/g, ''),
);

let total = 0;
let drafts = 0;
const missing = [];
for (const file of readdirSync(join(root, 'sequences')).filter((f) => /^[0-9AB].*\.md$/.test(f))) {
	const src = readFileSync(join(root, 'sequences', file), 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '');
	const tree = fromMarkdown(src, { extensions: [gfm()], mdastExtensions: [gfmFromMarkdown()] });
	let section = '';
	let webVersion = false;
	let brouillon = false;
	const check = (text, where) => {
		const t = norm(text.replace(/^Feedback( \(Moodle\))?\.\s*/, ''));
		if (t.length < 4) return;
		if (brouillon) {
			drafts++;
			return;
		}
		total++;
		if (!reference.includes(t)) missing.push({ file, section, where, text: text.trim(), web: webVersion });
	};
	const visit = (node) => {
		if (node.type === 'heading') {
			section = toString(node);
			webVersion = false;
			// Les scripts audio sont des brouillons, absents du scénario détaillé.
			brouillon = section === 'Le script audio';
			return;
		}
		if (node.type === 'html') {
			if (/Version web/.test(node.value)) webVersion = true;
			return;
		}
		if (node.type === 'table') {
			node.children.slice(1).forEach((row) => row.children.forEach((cell) => check(toString(cell), 'tableau')));
			return;
		}
		if (node.type === 'listItem') {
			check(toString(node), 'liste');
			return;
		}
		if (node.type === 'paragraph') {
			check(toString(node), 'texte');
			return;
		}
		(node.children || []).forEach(visit);
	};
	tree.children.forEach(visit);
}

const web = missing.filter((m) => m.web);
const real = missing.filter((m) => !m.web);
console.log(`check : ${total} textes vérifiés, ${real.length} absents du scénario détaillé, ${web.length} adaptés à la version web, ${drafts} paragraphes de scripts audio (brouillons, non vérifiés).`);
for (const m of web) console.log(`  [version web] ${m.file} · ${m.section} : ${m.text.slice(0, 110)}`);
for (const m of real) console.log(`  [absent] ${m.file} · ${m.section} (${m.where}) : ${m.text.slice(0, 110)}`);
process.exitCode = real.length ? 1 : 0;
