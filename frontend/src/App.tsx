import { useState } from 'react'
import './index.css'
import Splash from './components/Splash'
import Main from './pages/Main'

function App() {
	const [showSplash, setShowSplash] = useState(true)

	return showSplash ? (
		<Splash onNext={() => setShowSplash(false)} />
	) : (
		<Main />
	)
}

export default App
