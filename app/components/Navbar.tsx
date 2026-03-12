import Link from "next/link"

const Navbar = () => {
  return (
    <>
        <nav className="flex justify-between items-center text-xl border-b border-gray-300 px-10 py-4 bg-white shadow-sm">
            <div className="flex gap-5">
                <Link href="/">Home</Link>
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
            </div>

            <div className="flex gap-5">
                <Link href="/login">Login</Link>
                <Link href="/register">Register</Link>
            </div>

        </nav>
    </>
  )
}
export default Navbar