import finalimage from "../assets/Frame 1000011483.png"
import finalimage2 from "../assets/Frame 1000011484.png"
import finalimage3 from "../assets/Group 469293.png"

const FinalCTA = () => {
    return (
        <div>
            <img src={finalimage} alt="" className="final" />
            <img src={finalimage2} alt="" className="final2" />

            <div className="textcontainer">
                <div className="textcont2">

                    <h1>ARE YOU READY</h1>
                    <h1>START?</h1>
                    
                    <p>Personalize your settings, follow your progress, archive your highlights and notes automatically Glose is the ultimate reading</p>

                    <button className="get-started-button">Get Started →</button>
                </div>

                <div>
                    <img src={finalimage3} alt="" className="finalimage3"/>
                </div>
            </div>
        </div>
    )
}

export default FinalCTA
