<script lang="ts">
	import { page } from '$app/state';
	import { Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from '@sveltestrap/sveltestrap';
</script>

<div data-bs-theme="dark">
	<h1>
		{page.status}
	</h1>

	<h3>{page.error?.message}</h3>

	<Dropdown direction="down">
		<DropdownToggle color="primary" caret>Dropdown</DropdownToggle>
		<DropdownMenu>
			<DropdownItem header>Header</DropdownItem>
			<DropdownItem>Some Action</DropdownItem>
			<DropdownItem disabled>Action (disabled)</DropdownItem>
			<DropdownItem divider />
			<DropdownItem>Foo Action</DropdownItem>
			<DropdownItem>Bar Action</DropdownItem>
			<DropdownItem>Quo Action</DropdownItem>
		</DropdownMenu>
	</Dropdown>
</div>
