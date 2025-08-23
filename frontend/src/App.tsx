import { useMemo } from 'react'

const Section = ({ id, title, children, className = '' }: { id?: string; title?: string; children: React.ReactNode; className?: string }) => (
	<section id={id} className={`mx-auto max-w-7xl px-6 py-16 ${className}`}>
		{title ? (
			<div className="mb-10">
				<h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">{title}</h2>
			</div>
		) : null}
		{children}
	</section>
)

function App() {
	const features = useMemo(
		() => [
			{ title: 'On-chain Tracking', desc: 'Immutable shipment records managed by canisters on ICP.' },
			{ title: 'EVM Outcalls', desc: 'Interact with EVM chains directly via HTTPS outcalls.' },
			{ title: 'Escrow Payments', desc: 'Trustless settlement with canister-controlled escrow.' },
			{ title: 'Identity & Access', desc: 'Secure roles for customers, merchants, and drivers.' },
			{ title: 'Real-time Status', desc: 'Live shipment updates and notifications.' },
			{ title: 'Analytics', desc: 'Operational KPIs and performance insights.' },
		],
		[]
	)

	return (
		<div>
			{/* Navbar */}
			<nav className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
				<div className="text-2xl font-bold">Web3Ship</div>
				<div className="hidden md:flex items-center gap-6 text-sm text-gray-300">
					<a href="#features" className="hover:text-white">Features</a>
					<a href="#process" className="hover:text-white">Process</a>
					<a href="#metrics" className="hover:text-white">Metrics</a>
					<a href="#cta" className="hover:text-white">Get Started</a>
				</div>
				<a href="#cta" className="rounded-lg bg-indigo-600 px-4 py-2 font-medium hover:bg-indigo-500">Launch App</a>
			</nav>

			{/* Hero: blend of both designs (left text, right visual) */}
			<Section>
				<div className="grid md:grid-cols-2 gap-10 items-center">
					<div>
						<h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
							Decentralized Shipping on ICP
						</h1>
						<p className="mt-4 text-gray-300 max-w-xl">
							Secure, transparent logistics powered by Web3. Connect to EVM networks, manage escrow payments,
							and track shipments on-chain with auditable records.
						</p>
						<div className="mt-8 flex gap-4">
							<a href="#cta" className="rounded-lg bg-indigo-600 px-5 py-3 font-medium hover:bg-indigo-500 shadow-glow">Get Started</a>
							<a href="#features" className="rounded-lg bg-gray-800 px-5 py-3 font-medium hover:bg-gray-700">Explore Features</a>
						</div>
					</div>
					<div className="relative">
						<div className="aspect-video rounded-xl bg-gradient-to-br from-indigo-700/30 to-indigo-400/10 ring-1 ring-white/10" />
						<div className="absolute inset-0 -z-10 blur-3xl bg-gradient-to-tr from-brand-600/20 to-brand-500/10" />
					</div>
				</div>
			</Section>

			{/* Features grid */}
			<Section id="features" title="Why Web3Ship">
				<div className="grid md:grid-cols-3 gap-6">
					{features.map((f) => (
						<div key={f.title} className="rounded-xl bg-gray-900 p-6 ring-1 ring-white/5">
							<h3 className="font-semibold">{f.title}</h3>
							<p className="mt-2 text-sm text-gray-300">{f.desc}</p>
						</div>
					))}
				</div>
			</Section>

			{/* Process / How it works */}
			<Section id="process" title="How it works">
				<ol className="grid md:grid-cols-3 gap-6 list-decimal list-inside text-gray-300">
					<li className="rounded-xl bg-gray-900 p-6 ring-1 ring-white/5">
						<span className="block text-white font-semibold">Create shipment</span>
						Provide details and escrow payment on-chain.
					</li>
					<li className="rounded-xl bg-gray-900 p-6 ring-1 ring-white/5">
						<span className="block text-white font-semibold">Assign driver</span>
						Match and verify through identity roles.
					</li>
					<li className="rounded-xl bg-gray-900 p-6 ring-1 ring-white/5">
						<span className="block text-white font-semibold">Deliver & release</span>
						Confirm delivery and release escrow atomically.
					</li>
				</ol>
			</Section>

			{/* Metrics / Social proof */}
			<Section id="metrics" title="Built for scale">
				<div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
					<div className="rounded-xl bg-gray-900 p-6 ring-1 ring-white/5">
						<div className="text-3xl font-bold">99.99%</div>
						<div className="text-sm text-gray-300">Uptime</div>
					</div>
					<div className="rounded-xl bg-gray-900 p-6 ring-1 ring-white/5">
						<div className="text-3xl font-bold"><span className="align-top text-base">$</span>0.001</div>
						<div className="text-sm text-gray-300">Per update</div>
					</div>
					<div className="rounded-xl bg-gray-900 p-6 ring-1 ring-white/5">
						<div className="text-3xl font-bold">24/7</div>
						<div className="text-sm text-gray-300">Support</div>
					</div>
					<div className="rounded-xl bg-gray-900 p-6 ring-1 ring-white/5">
						<div className="text-3xl font-bold">1M+</div>
						<div className="text-sm text-gray-300">Shipments</div>
					</div>
				</div>
			</Section>

			{/* CTA */}
			<Section id="cta" className="text-center">
				<h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Start shipping on ICP</h2>
				<p className="mt-4 text-gray-300">Deploy the canisters and launch your logistics dashboard.</p>
				<div className="mt-8 flex items-center justify-center gap-4">
					<a href="#" className="rounded-lg bg-indigo-600 px-5 py-3 font-medium hover:bg-indigo-500">Deploy Locally</a>
					<a href="#" className="rounded-lg bg-gray-800 px-5 py-3 font-medium hover:bg-gray-700">View Docs</a>
				</div>
			</Section>

			{/* Footer */}
			<footer className="mx-auto max-w-7xl px-6 py-12 text-sm text-gray-400">
				<div className="flex flex-col md:flex-row items-center justify-between gap-4">
					<div>© {new Date().getFullYear()} Web3Ship. All rights reserved.</div>
					<div className="flex gap-4">
						<a href="#features" className="hover:text-white">Features</a>
						<a href="#process" className="hover:text-white">Process</a>
						<a href="#metrics" className="hover:text-white">Metrics</a>
					</div>
				</div>
			</footer>
		</div>
	)
}

export default App