<script lang="ts">
    import type { PageProps } from "./$types";

    let data: PageProps = $props()
    console.log(data.params.number)
</script>

<h1>{ data.params.number }</h1>
