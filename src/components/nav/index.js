import React from 'react'

export function NavBar() {
    return (
        <nav>
            <ul>
                <li><a href={'/'}>Home</a></li>
                <li><a href={'/about'}>About</a></li>
                <li><a href={'/contact'}>Contact</a></li>
                <li><a href={'/login'}>Log In</a></li>
                <li><a href={'/signup'} className="signup-btn">Sign Up</a></li>
            </ul>
        </nav>
    )
}

export default NavBar