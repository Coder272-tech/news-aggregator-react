import Header from './components/Header';

export default function App() {
		return (
			<div className="min-h-screen bg-gray-100">
				<Header />
				<main className="p-4 text-center text-gray-700">
					<p>Welcome to the React News Aggregator!</p>
				</main>
			</div>
		);
}