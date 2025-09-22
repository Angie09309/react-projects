import { useState } from 'react'
import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard'

export default function App() {
    const [name, setName] = useState("Laura")

    console.log('render with name: ', name)
    return (
        <section className='App'>
            <TwitterFollowCard userName="Anna">
                Anna Maria
            </TwitterFollowCard>

            <TwitterFollowCard userName="sofiaR">
                Sofi Rojas
            </TwitterFollowCard>

            <TwitterFollowCard userName={name}>
                Ferndado Mayor
            </TwitterFollowCard>

            <button onClick={() => setName('pedrom')}>Cambio nombre</button>
        </section>

    )
}
