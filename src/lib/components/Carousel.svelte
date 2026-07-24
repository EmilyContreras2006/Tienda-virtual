<script lang="ts">
	let {
		slides = $bindable([]),
		autoPlay = true,
		interval = 4,
		showArrows = true,
		showIndicators = true,
		showInfo = true,
		showButton = true,
		arrowColor = '#ae6abf',
		arrowOpacity = 0.8,
		alignY = 'justify-center',
		alignX = 'items-center',
		width = 450,
		height = 300,
		onchange
	}: {
		slides?: Array<{ id: number | string; title?: string; description?: string; image: string; buttonText?: string; textColor?: string; buttonColor?: string }>;
		autoPlay?: boolean;
		interval?: number;
		showArrows?: boolean;
		showIndicators?: boolean;
		showInfo?: boolean;
		showButton?: boolean;
		arrowColor?: string;
		arrowOpacity?: number;
		alignY?: string;
		alignX?: string;
		width?: number;
		height?: number;
		onchange?: (index: number) => void;
		onbuttonclick?: (slide: { id: number | string; title?: string; description?: string; image: string; buttonText?: string; textColor?: string; buttonColor?: string }) => void;
	} = $props();

	let currentIndex = $state(0);

	function move(dir: number) {
		if (slides.length === 0) return;
		currentIndex = (currentIndex + dir + slides.length) % slides.length;
		onchange?.(currentIndex);
	}

	$effect(() => {
		if (autoPlay && slides.length > 0) {
			const id = setInterval(() => move(1), interval * 1000);
			return () => clearInterval(id);
		}
	});
</script>

<div class="carousel-container" style="width: {width}px; height: {height}px;">
	{#if slides.length > 0}
		{@const slide = slides[currentIndex]}
		<img src={slide.image} alt={slide.title || ''} class="carousel-bg" />

		<div class="carousel-overlay"></div>

		<div class="carousel-content {alignY} {alignX}">
			{#if showInfo}
				<h4 class="carousel-title" style="color: {slide.textColor || '#fff'};">
					{slide.title}
				</h4>
				<p class="carousel-desc" style="color: {slide.textColor || '#fff'};">
					{slide.description}
				</p>
			{/if}
			{#if showButton && slide.buttonText}
				<button class="carousel-btn" style="background-color: {slide.buttonColor || '#000'}; color: #fff;" onclick={() => onbuttonclick?.(slide)}>
					{slide.buttonText}
				</button>
			{/if}
		</div>

		{#if showArrows}
			<button class="carousel-arrow carousel-arrow-left" style="background-color: {arrowColor}; opacity: {arrowOpacity};" onclick={() => move(-1)}>
				&lt;
			</button>
			<button class="carousel-arrow carousel-arrow-right" style="background-color: {arrowColor}; opacity: {arrowOpacity};" onclick={() => move(1)}>
				&gt;
			</button>
		{/if}

		{#if showIndicators}
			<div class="carousel-indicators">
				{#each slides as _, i}
					<div class="carousel-dot" class:dot-active={i === currentIndex}></div>
				{/each}
			</div>
		{/if}
	{/if}
</div>

<style>
	.carousel-container {
		position: relative;
		border-radius: 24px;
		overflow: hidden;
		background: #1a1a1a;
		display: flex;
		flex-direction: column;
		box-shadow: 0 8px 30px rgba(0,0,0,0.2);
	}

	.carousel-bg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		z-index: 0;
	}

	.carousel-overlay {
		position: absolute;
		inset: 0;
		background: rgba(0,0,0,0.3);
		z-index: 1;
	}

	.carousel-content {
		position: relative;
		z-index: 2;
		padding: 24px;
		display: flex;
		flex-direction: column;
		height: 100%;
		box-sizing: border-box;
	}

	.carousel-title {
		font-size: 1.3rem;
		font-weight: 700;
		margin: 0;
		line-height: 1.2;
	}

	.carousel-desc {
		font-size: 0.8rem;
		margin: 4px 0 0;
		opacity: 0.8;
	}

	.carousel-btn {
		margin-top: 12px;
		padding: 10px 20px;
		border-radius: 12px;
		border: none;
		font-size: 0.85rem;
		font-weight: 600;
		cursor: pointer;
		transition: transform 0.15s;
		width: fit-content;
	}
	.carousel-btn:active {
		transform: scale(0.95);
	}

	.carousel-arrow {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		width: 40px;
		height: 40px;
		border-radius: 50%;
		border: none;
		color: white;
		font-size: 1.2rem;
		font-weight: bold;
		cursor: pointer;
		z-index: 3;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: transform 0.2s;
		box-shadow: 0 4px 12px rgba(0,0,0,0.3);
	}
	.carousel-arrow:hover {
		transform: translateY(-50%) scale(1.1);
	}
	.carousel-arrow-left { left: 16px; }
	.carousel-arrow-right { right: 16px; }

	.carousel-indicators {
		position: absolute;
		bottom: 16px;
		left: 0;
		right: 0;
		display: flex;
		justify-content: center;
		gap: 6px;
		z-index: 3;
	}

	.carousel-dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: rgba(255,255,255,0.4);
		transition: all 0.3s;
	}

	.carousel-dot.dot-active {
		width: 20px;
		border-radius: 4px;
		background: white;
	}
</style>
