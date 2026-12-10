/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./index.html", "./index.js"],
	theme: {
		extend: {
			animation: {
				gradient: "gradient 3s linear infinite",
				float: "float 6s ease-in-out infinite",
				glow: "glow 2s ease-in-out infinite alternate",
			},
			keyframes: {
				gradient: {
					"0%, 100%": { backgroundPosition: "0% 50%" },
					"50%": { backgroundPosition: "100% 50%" },
				},
				float: {
					"0%, 100%": { transform: "translateY(0px)" },
					"50%": { transform: "translateY(-20px)" },
				},
				glow: {
					"0%": { boxShadow: "0 0 20px rgba(139, 92, 246, 0.4)" },
					"100%": { boxShadow: "0 0 40px rgba(139, 92, 246, 0.8)" },
				},
			},
		},
	},
	plugins: [],
};
