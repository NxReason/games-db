<script lang="ts">
  import { onMount } from 'svelte';
  import { globalStore } from '../../GlobalStore.svelte';
  import type { PageProps } from './$types';
  import { io } from 'socket.io-client';
  const { params }: PageProps = $props();

  // svelte-ignore state_referenced_locally
  let game = $derived(
    globalStore.games.find(game => game.id! === parseInt(params.id)),
  );

  onMount(() => {
    const socket = io('http://localhost:3000');

    socket.on('connect', () => {
      if (!game) return;

      socket.emit('game.join', game.id);
    });

    socket.on('screenshot.created', screenshot => {
      if (!game) return;

      globalStore.addScreenshot(game, screenshot);
    });

    return () => {
      socket.disconnect();
    };
  });

  /*
   * Game edit
   */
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

  /*
   * Recording
   */
  type RecordingState = 'running' | 'idle' | 'switching';
  let recState: RecordingState = $state('idle');

  async function toggleRecording() {
    const prevState = recState;
    const endpoint = prevState === 'idle' ? 'start' : 'stop';
    recState = 'switching';

    const res = await fetch(
      `http://localhost:3000/games/${game?.id}/recording/${endpoint}`,
    );
    if (res.ok) {
      recState = prevState === 'idle' ? 'running' : 'idle';
    } else {
      recState = prevState;
      console.error(res.status);
    }
  }

  let recordBtnMessage = $derived(
    recState === 'idle'
      ? 'Start recording'
      : recState === 'running'
        ? 'Stop recording'
        : '...',
  );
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

<button
  class="btn btn-rec"
  disabled={recState === 'switching'}
  onclick={toggleRecording}
>
  {recordBtnMessage}
</button>

{#if game}
  <div class="gallery">
    {#each game.screenshots as screenshot}
      <img
        src={`http://localhost:3000/uploads/screenshots/${screenshot.filename}`}
        alt="Game screenshot"
        class="screenshot"
      />
    {/each}
  </div>
{/if}

<style>
  .btn-back {
    border-bottom: 2px solid transparent;
    transition: border 0.15s ease;
  }
  .btn-back:hover {
    border-bottom-color: var(--primary);
  }

  .btn-rec {
    width: 150px;
  }

  .gallery {
    padding: 16px 0;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 8px;
  }
  .screenshot {
    width: 100%;
    max-height: 200px;
    object-fit: contain;
  }
</style>
