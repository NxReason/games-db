<script lang="ts">
  import type { PageProps } from './$types';
  import Modal from '#lib/components/Modal.svelte';

  let { data }: PageProps = $props();
  // svelte-ignore state_referenced_locally
  let games = $state(data.games);

  let isModalOpen = $state(false);

  let newGame = $state({ name: '' });
  async function saveNewGame() {
    const res = await fetch('http://localhost:3000/games', {
      body: JSON.stringify(newGame),
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (res.ok) {
      const game = await res.json();
      games.push(game);
      isModalOpen = false;
    } else {
      console.error(res.status);
    }
  }

  async function deleteGame(id: number) {
    const res = await fetch('http://localhost:3000/games/' + id, {
      method: 'DELETE',
    });

    if (res.ok) {
      games = games.filter(game => game.id !== id);
    } else {
      console.error(res.status);
    }
  }
</script>

<div class="container">
  <header>
    <h1>Games</h1>
    <button class="btn" onclick={() => (isModalOpen = true)}>+ Add</button>
  </header>

  <ul class="games-list">
    {#each games as game}
      <li class="game-item">
        <span class="game-name">{game.name}</span>
        <button class="btn" onclick={() => deleteGame(game.id!)}>Del</button>
      </li>
    {/each}
  </ul>
</div>

{#if isModalOpen}
  <Modal
    content={NewGameForm}
    onSave={saveNewGame}
    onClose={() => (isModalOpen = false)}
  />
{/if}

{#snippet NewGameForm()}
  <div class="form-field">
    <label for="game-name" class="input-label">Name</label>
    <input
      type="text"
      class="text-input"
      placeholder="Witcher 3"
      bind:value={newGame.name}
    />
  </div>
{/snippet}

<style>
  .container {
    padding: 16px;
  }

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .games-list {
    list-style: none;
    display: flex;
    flex-direction: column;
  }
  .game-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 2px 4px;
    background-color: var(--surface);
  }
  .game-item:nth-of-type(odd) {
    background-color: var(--elevated-surface);
  }

  .form-field {
    width: 500px;
    display: grid;
    grid-template-columns: min-content 1fr;
    gap: 8px;
  }
  .input-label {
    justify-self: end;
    align-self: center;
  }
</style>
