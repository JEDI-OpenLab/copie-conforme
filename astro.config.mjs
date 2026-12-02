// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://jedi-openlab.github.io',
	base: '/copie-conforme',
	integrations: [
		starlight({
			title: 'Copie conforme ?',
			description:
				"Serious game d'autoformation pour les enseignants du supérieur : une enquête sur une réponse d'IA, conçue et documentée en ressource éducative libre.",
			defaultLocale: 'root',
			locales: { root: { label: 'Français', lang: 'fr' } },
			logo: { src: './src/assets/jedi-openlab.png', alt: 'JEDI-OpenLab' },
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/JEDI-OpenLab/copie-conforme' },
			],
			customCss: ['./src/styles/custom.css'],
			components: {
				SiteTitle: './src/components/SiteTitle.astro',
				SocialIcons: './src/components/SocialIcons.astro',
			},
			lastUpdated: false,
			// Le site en parties : jouer, la conception (ingénierie pédagogique),
			// le développement, le projet.
			sidebar: [
				{ label: 'Accueil', link: '/' },
				{
					label: 'Jouer',
					items: [
						{ label: 'Le jeu et son mode d’emploi', link: '/jouer/' },
						{ label: 'Lancer le jeu', link: '/jeu/' },
					],
				},
				{
					label: 'Ingénierie pédagogique',
					items: [
						{ label: 'Analyse · Fiche de conception', link: '/conception/fiche-de-conception/' },
							{ label: 'Analyse · Objectifs et compétences en IA', link: '/conception/referentiel-ia/' },
						{ label: 'Design · Macro-scénario', link: '/conception/macro-scenario/' },
						{ label: 'Design · Scénario détaillé', link: '/conception/scenario-detaille/' },
						{ label: 'Journal de conception', link: '/journal/' },
					],
				},
				{
					label: 'Développement',
					items: [
						{ label: 'Les textes du jeu', link: '/developpement/textes-du-jeu/' },
						{
							label: 'Le code du jeu',
							link: 'https://github.com/JEDI-OpenLab/copie-conforme/tree/main/src/game',
							attrs: { target: '_blank', rel: 'noopener' },
						},
					],
				},
				{
					label: 'Le projet',
					items: [
						{ label: 'Présentation', link: '/presentation/' },
						{ label: 'Licence', link: '/licence/' },
					],
				},
			],
		}),
	],
});
