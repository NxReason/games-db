<script lang="ts">
  import { globalStore } from '../../GlobalStore.svelte';
  import type { PageProps } from './$types';
  const { data, params }: PageProps = $props();

  // svelte-ignore state_referenced_locally
  let game = $derived(
    globalStore.games.find(game => game.id! === parseInt(params.id)),
  );

  let isNameChange = $state(false);
  // svelte-ignore state_referenced_locally
  let oldName = $state(game ? game.name : '');
  // svelte-ignore state_referenced_locally
  let newName = $state(game ? game.name : '');

  function startNameChange() {
    isNameChange = true;
    oldName = game?.name ?? '';
    newName = oldName;
  }
  async function commitNameChange() {
    console.log('commiting');
    const res = await fetch('http://localhost:3000/games', {
      method: 'PUT',
      body: JSON.stringify({ ...game, name: newName }),
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (res.ok && game) {
      const updGame = await res.json();
      globalStore.updateGame(updGame);
      isNameChange = false;
    } else {
      console.error(res.status);
    }
  }
  function cancelNameChange() {
    isNameChange = false;
  }
</script>

<a href="/games" class="btn-back"> &lt Return to games list </a>

{#if game}
  {#if isNameChange}
    <form class="name-change-form" onsubmit={commitNameChange}>
      <input type="text" class="text-input" bind:value={newName} />
      <button class="btn">Save</button>
      <button class="btn" onclick={cancelNameChange}>Cancel</button>
    </form>
  {:else}
    <h1>
      <button onclick={startNameChange}>{game.name}</button>
    </h1>
  {/if}
{:else}
  <p>Can't find a game with id {params.id}</p>
{/if}

<style>
  .btn-back {
    border-bottom: 2px solid transparent;
    transition: border 0.15s ease;
  }
  .btn-back:hover {
    border-bottom-color: var(--primary);
  }
</style>
