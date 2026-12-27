<script lang="ts">
  import './styles.css';

  import favicon from '#lib/assets/favicon.svg';
  import type { LayoutProps } from './$types';
  import { globalStore } from './GlobalStore.svelte';
  let { children, data }: LayoutProps = $props();

  // svelte-ignore state_referenced_locally
  globalStore.games = data.gamesServer;
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<div class="container">
  {@render children()}
</div>

<style>
  .container {
    padding: 16px;
  }
</style>
