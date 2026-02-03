import type { PageLoad } from './$types';
import type Content from '$lib/classes/meta_props';

export const load: PageLoad = ({ params }: any) => {
	const classes_dir = import.meta.glob('$lib/classes/**/meta.ts');
	const classes = Object.keys(classes_dir);

	let props: Array<Content> = [];
	for (let i = 0; i < classes.length; i++) {
		import(/* @vite-ignore */ classes[i]).then((module) => {
			props.push(module.default as Content);
			//console.log(module.default)
		});
	}
	return {
		post: props
	};
};
