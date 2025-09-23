import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard'


const users = [
    {
        userName: 'LanaLopez',
        name: 'Lana Maria',
        isFollowing: true
    },
    {
        userName: 'Juan1',
        name: 'Juanito Perez',
        isFollowing: false
    },
    {
        userName: 'PacoH',
        name: 'Paco Hermano',
        isFollowing: true
    }
]

export default function App() {
    return (
        <section className="App">
            {
                users.map(({ userName, name, isFollowing }) => (
                    <TwitterFollowCard
                        key={userName}
                        userName={userName}
                        initialIsFollowing={isFollowing}
                    >
                        {name}
                    </TwitterFollowCard>
                ))
            }
        </section>
    )
}
