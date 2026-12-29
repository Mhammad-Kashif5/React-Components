import frontend from "../../assets/frontend.png"
export const Cart1 = (() => {
    const skills = ["HTML5", "CSS3", "JavaScript", "React.js", "TailwindCSS", "TypeScript"]
    return <>
        <div className="cart1">
            <img src={frontend} alt="Frontend" />
            <h2>Frontend Web Developer</h2>
            <p>Build responsive and user-friendly websites</p>
            <ul >
                {skills.map((skill) => {
                    return (<li>{skill}</li>)
                })}
            </ul>
            <button>Contact Now</button>

        </div>
    </>
})