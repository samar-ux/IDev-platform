
interface SplashProps {
	onNext: () => void
}

function Splash({ onNext }: SplashProps) {
	return (
		<div className="splash">
			<img className="splash-logo" src="/logo.svg" alt="Logo" />
			<div className="splash-content">
				<img className="splash-avatar" src="/mr-dev.svg" alt="Mr. Dev" />
			</div>
			<button className="splash-next" onClick={onNext}>Next</button>
		</div>
	)
}

export default Splash