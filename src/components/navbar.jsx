import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <div className="h-14 bg-gray-100">
            <div className="max-w-7xl mx-auto flex justify-between items-center h-14">
                <div className="text-2xl italic">LOGO</div>
                <ul className="flex gap-x-4 items-center">
                    <li>
                        <Link to={'/'}>HOME</Link>
                    </li>
                    <li>
                        <Link to={'/about'}>ABOUT</Link>
                    </li>
                    <li>
                        <Link to={'/gallery'}>GALLERY</Link>
                    </li>
                    <li>
                        <Link to={'/contact'}>CONTACT</Link>
                    </li>
                </ul>
            </div>
        </div>
    )
}
