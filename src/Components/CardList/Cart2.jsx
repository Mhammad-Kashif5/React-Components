import backend from "../../assets/backend.png"

export const Cart2 = (() => {
    const skills = ["Node.js", "Express.js", "Next.js", "TailwindCSS"]
    return <>
        <div className="cart2">
            <img src={backend} alt="Backend" />
            <h2>Backend Web Developer</h2>
            <p>Build responsive and user-friendly websites</p>
            <ul >
                {skills.map((skill) => {
                    return (<li>{skill}</li>)
                })}
            </ul>
            <button >Contact Now</button>

        </div>
    </>
})