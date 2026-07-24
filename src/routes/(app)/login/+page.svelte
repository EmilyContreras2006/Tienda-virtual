<script lang="ts">
	import { Input, Button } from '$lib';
	import { login } from '$lib/stores/auth.svelte';
	import { goto } from '$app/navigation';

	let email = $state('');
	let password = $state('');
	let error = $state('');

	function handleLogin() {
		error = '';
		const result = login(email, password);
		if (result.success) {
			goto('/admin');
		} else {
			error = result.error!;
		}
	}
</script>

<div style="display: flex; align-items: center; justify-content: center; min-height: 80vh; padding: 32px; font-family: 'Afacad Flux', sans-serif;">
	<div style="background: #fff; border-radius: 16px; padding: 48px; width: 100%; max-width: 400px; box-shadow: 0 1px 3px rgba(0,0,0,0.08); border: 1px solid #e5e5e5;">
		<h1 style="margin: 0 0 8px; font-size: 1.5rem; font-weight: 700; color: #111;">Iniciar sesión</h1>
		<p style="margin: 0 0 32px; color: #666; font-size: 0.9rem;">
			Ingresa tus credenciales para acceder al panel
		</p>

		<div style="display: flex; flex-direction: column; gap: 20px;">
			<div>
				<label style="display: block; margin-bottom: 6px; font-weight: 600; font-size: 0.85rem; color: #333;">Email</label>
				<Input bind:value={email} placeholder="tu@email.com" type="email" width={100} />
			</div>

			<div>
				<label style="display: block; margin-bottom: 6px; font-weight: 600; font-size: 0.85rem; color: #333;">Contraseña</label>
				<input
					type="password"
					bind:value={password}
					placeholder="••••••••"
					style="width: 100%; padding: 14px 16px; border-radius: 12px; border: 1.5px solid #d1d1d1; font-size: 1rem; outline: none; box-sizing: border-box; font-family: inherit; transition: border-color 0.2s; background: #fff; color: #111;"
					onfocus={(e) => e.target.style.borderColor = '#000'}
					onblur={(e) => e.target.style.borderColor = '#d1d1d1'}
					oninput={() => error = ''}
				/>
			</div>

			{#if error}
				<p style="color: #d32f2f; font-size: 0.85rem; margin: 0; padding: 12px; background: #fef2f2; border-radius: 8px; border: 1px solid #fecaca;">
					{error}
				</p>
			{/if}

			<Button text="Iniciar sesión" onclick={handleLogin} fullWidth={true} color="#000" />

			<p style="text-align: center; font-size: 0.85rem; color: #888; margin: 0;">
				¿No tienes cuenta?
				<a href="/registro" style="color: #000; font-weight: 600;">Regístrate</a>
			</p>
		</div>
	</div>
</div>
