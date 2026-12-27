<script lang="ts">
  import Modal from '#lib/components/Modal.svelte';
  import { globalStore } from '../GlobalStore.svelte';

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
      globalStore.games.push(game);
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
      globalStore.removeGame(id);
    } else {
      console.error(res.status);
    }
  }
</script>

<header>
  <h1>Games</h1>
  <button class="btn" onclick={() => (isModalOpen = true)}>+ Add</button>
</header>

<ul class="games-list">
  {#each globalStore.games as game}
    <li class="game-item">
      <a href="/games/{game.id!}" class="game-link">
        <span class="game-name">{game.name}</span>
      </a>
      <button class="btn" onclick={() => deleteGame(game.id!)}>Del</button>
    </li>
  {/each}
</ul>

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
    display: grid;
    grid-template-columns: 1fr 50px;
    gap: 8px;
    align-items: center;
    padding: 2px 4px 2px 8px;
    background-color: var(--surface);
  }
  .game-item:nth-of-type(odd) {
    background-color: var(--elevated-surface);
  }
  .game-item:hover {
    padding-left: 5px;
    border-left: 3px solid var(--primary);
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
