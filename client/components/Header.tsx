import Link from "next/link"

/**
 * Header component renders the navigation bar with links and buttons.
 * It includes a dropdown menu(dummy model), a title link, a search button(dummy model), and a notifications button(dummy model).
 */
export default async function Header() {
    return (
        <>
            {/* Navbar container with gradient background */}
            <div className="navbar bg-gradient-to-r from-purple-400 to-indigo-400 text-yellow-50 p-4">
                
                {/* Navbar start section with dropdown dummy model */}
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                            {/* Menu icon dummy */}
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /> 
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Navbar center section with title link */}
                <div className="navbar-center">
                    <Link href="/" className="font-thin tracking-widest btn btn-ghost text-4xl">
                        E-Commerce
                    </Link>
                </div>

                {/* Navbar end section with search and notification buttons dummy model */}
                <div className="navbar-end">
                    {/* Search button dummy*/}
                    <button className="btn btn-ghost btn-circle mr-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /> 
                        </svg>
                    </button>
                    {/* Notifications button with indicator dummy model */}
                    <button className="btn btn-ghost btn-circle">
                        <div className="indicator">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /> 
                            </svg>
                            <span className="badge badge-xs badge-primary indicator-item"></span>
                        </div>
                    </button>
                </div>
            </div>
        </>
    )
}
