<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();

	console.log(data.post);
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<button type="button" class="btn btn-primary">Primary</button>

{#each data.post as post}
	{post.title}
{/each}
