<script>
	/** A field people never see. Bots fill it in, and the endpoint then sends nothing. */
	let { value = $bindable('') } = $props();
</script>

<div class="trap" aria-hidden="true">
	<label>Website <input type="text" name="website" bind:value tabindex="-1" autocomplete="off" /></label>
</div>

<style>
	.trap {
		position: absolute;
		left: -9999px;
		height: 0;
		overflow: hidden;
	}
</style>
