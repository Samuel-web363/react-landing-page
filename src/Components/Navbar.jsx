import upgradeLogo from '../assets/upgrade-inc.png';

const Navbar = () => {
    return (
        <div className="Navbar">

            <img src={upgradeLogo} alt="Upgrade Logo" />

            <ul className='Navlinks'>
                <li>Personal Loan</li>
                <li>One Card</li>
                <li>Savings</li>
                <li>Checking</li>
                <li>Help</li>
            </ul>

            <button>Sign In</button>
        </div>
    )
}

export default Navbar
