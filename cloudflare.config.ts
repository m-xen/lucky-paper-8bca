import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "lucky-paper-8bca",
		compatibilityDate: "2025-04-01",
		compatibilityFlags: [
			"nodejs_compat",
		],
		observability: {
			enabled: true,
		},
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
