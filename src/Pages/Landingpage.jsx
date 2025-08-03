import BenefitsSection from "../Components/BenefitsSection"
import FeaturesSection from "../Components/FeaturesSection"
import FinalCTA from "../Components/FinalCTA"
import Footer from "../Components/Footer"
import HeroSection from "../Components/HeroSection"
import Navbar from "../Components/Navbar"
import TrustSection from "../Components/TrustSection"



const Landingpage = () => {
    return (
        <div>
            <Navbar />
            <HeroSection />
            <FeaturesSection/>
            <BenefitsSection/>
            <TrustSection/>
            <FinalCTA/>
            <Footer/>
        </div>
    )
}

export default Landingpage
