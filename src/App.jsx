import React from 'react'
import './App.css'
import users from './components/employee_data.json'
import ProfileCard from './components/ProfileCard'

export default function App() {
	return (
		<div className="app-root">
			<header className="app-header">
				<h1>Employee Profiles</h1>
				
			</header>

			<main className="cards-container">
				{users.map(user => (
					<ProfileCard key={user.id} user={user} />
				))}
			</main>
		</div>
	)
}

