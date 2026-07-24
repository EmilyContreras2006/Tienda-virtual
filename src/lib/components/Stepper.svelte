<script lang="ts">
	import { calcularColorTexto } from '$lib/utils/contrast';

	let {
		steps = [{ id: 1, label: 'Inicio', content: 'Descripción del paso actual.' }, { id: 2, label: 'Detalles', content: 'Descripción del paso actual.' }, { id: 3, label: 'Revisión', content: 'Descripción del paso actual.' }, { id: 4, label: 'Finalizado', content: 'Descripción del paso actual.' }],
		current = $bindable(1),
		activeColor = '#ae6abf',
		backColor = '#000000',
		nextColor = '#ae6abf',
		allowSkip = false,
		onchange
	}: {
		steps?: Array<{ id: number | string; label: string; content?: string }>;
		current?: number;
		activeColor?: string;
		backColor?: string;
		nextColor?: string;
		allowSkip?: boolean;
		onchange?: (step: number) => void;
	} = $props();

	function next() {
		if (current < steps.length) {
			current++;
			onchange?.(current);
		}
	}

	function prev() {
		if (current > 1) {
			current--;
			onchange?.(current);
		}
	}

	function goTo(index: number) {
		if (allowSkip || index <= current) {
			current = index + 1;
			onchange?.(current);
		}
	}
</script>

<div class="stepper-container">
	<div class="stepper-track">
		<div class="stepper-progress-wrap">
			<div class="stepper-progress-bg"></div>
			<div class="stepper-progress-fill" style="width: {((current - 1) / (steps.length - 1)) * 100}%; background-color: {activeColor};"></div>
		</div>

		{#each steps as step, index (step.id)}
			<div class="stepper-step" onclick={() => goTo(index)}>
				<div
					class="stepper-circle"
					style="background-color: {current >= index + 1 ? activeColor : '#d1d5db'}; color: {current >= index + 1 ? calcularColorTexto(activeColor) : '#666'};"
				>
					{#if current > index + 1}
						✓
					{:else}
						{index + 1}
					{/if}
				</div>
				<span class="stepper-label" class:stepper-label-active={current === index + 1}>
					{step.label}
				</span>
			</div>
		{/each}
	</div>

	<div class="stepper-body">
		<h3 class="stepper-body-title">{steps[current - 1]?.label ?? 'Paso ' + current}</h3>
		<p class="stepper-body-desc">{steps[current - 1]?.content ?? ''}</p>

		<div class="stepper-actions">
			<button
				class="stepper-btn stepper-btn-back"
				style="border-color: {backColor}; color: {backColor};"
				onclick={prev}
				disabled={current === 1}
			>
				Volver
			</button>
			<button
				class="stepper-btn stepper-btn-next"
				style="background-color: {nextColor}; color: {calcularColorTexto(nextColor)};"
				onclick={next}
				disabled={current === steps.length}
			>
				Siguiente
			</button>
		</div>
	</div>
</div>

<style>
	.stepper-container {
		width: 100%;
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	.stepper-track {
		position: relative;
		display: flex;
		justify-content: space-between;
		margin-bottom: 48px;
		flex-shrink: 0;
	}

	.stepper-progress-wrap {
		position: absolute;
		top: 20px;
		left: 44px;
		right: 44px;
		height: 4px;
		transform: translateY(-50%);
		z-index: 0;
	}

	.stepper-progress-bg {
		position: absolute;
		inset: 0;
		background: #e4e4e7;
		border-radius: 2px;
	}

	.stepper-progress-fill {
		position: absolute;
		top: 0;
		left: 0;
		height: 100%;
		transition: width 0.5s;
		z-index: 1;
		border-radius: 2px;
	}

	.stepper-step {
		display: flex;
		flex-direction: column;
		align-items: center;
		position: relative;
		z-index: 2;
		cursor: pointer;
		margin: 0 24px;
	}

	.stepper-circle {
		width: 40px;
		height: 40px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-weight: bold;
		font-size: 0.9rem;
		transition: all 0.3s;
	}

	.stepper-label {
		margin-top: 8px;
		font-size: 0.8rem;
		font-weight: 500;
		color: #a1a1aa;
		transition: color 0.3s;
	}

	.stepper-label-active {
		color: #18181b;
		font-weight: 700;
	}

	.stepper-body {
		background: #fafafa;
		padding: 32px;
		border-radius: 24px;
		border: 1px solid #e4e4e7;
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	.stepper-body-title {
		font-size: 1.1rem;
		font-weight: 700;
		margin: 0 0 12px;
	}

	.stepper-body-desc {
		color: #52525b;
		font-size: 0.9rem;
		margin: 0 0 24px;
		line-height: 1.6;
		flex: 1;
	}

	.stepper-actions {
		display: flex;
		gap: 16px;
		justify-content: center;
	}

	.stepper-btn {
		padding: 12px 24px;
		border-radius: 12px;
		font-weight: 700;
		font-size: 0.9rem;
		cursor: pointer;
		transition: opacity 0.2s;
	}

	.stepper-btn:disabled {
		opacity: 0.3;
		cursor: not-allowed;
	}

	.stepper-btn-back {
		background: transparent;
		border: 2px solid;
	}

	.stepper-btn-next {
		border: none;
	}

	.stepper-btn-next:hover:not(:disabled),
	.stepper-btn-back:hover:not(:disabled) {
		opacity: 0.85;
	}
</style>
