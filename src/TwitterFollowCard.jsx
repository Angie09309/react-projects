import { useState } from "react"
export function TwitterFollowCard({ children, userName }) {
    const [isFollowing, setIsFollowing] = useState(false)

    console.log('[TwitterFollowCard] render with userName: ', userName)

    const text = isFollowing ? 'Siguendo' : 'Seguir'
    const buttonClasName = isFollowing ? 'tw-folloxCard-button is-following' : 'tw-folloxCard-button'

    const handleClick = () => {
        setIsFollowing(!isFollowing)
    }
    return (
        <article className='tw-folloxCard'>
            <header className='tw-folloxCard-header'>
                <img
                    className='tw-folloxCard-avatar'
                    src={`https://unavatar.io/${userName}`}
                    alt="Avatar" />
                <div className='tw-folloxCard-info'>
                    <strong>{children}</strong>
                    <span className='tw-folloxCard-infoUserName'>@{userName}</span>
                </div>
            </header>

            <aside>
                <button className={buttonClasName} onClick={handleClick}>
                    {text}
                </button>
            </aside>
        </article>
    )
}