
export default function Header() {
    return (
        <>
            <div className="flex justify-between items-center py-6 px-3 bg-gray-400">
                <span className="bg-cyan-950 text-white font-bold py-4 px-2 rounded-full">Logo</span>
                <nav className="flex gap-3 text-xl font-bold text-white">
                    <a href="">Home</a>
                    <a href="">About</a>
                    <a href="">Contact</a>
                </nav>
                <button className="bg-cyan-950 py-4 px-8 rounded-4xl text-white font-bold cursor-pointer">Login</button>
            </div>
        </>
    )
}
