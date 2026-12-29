import fullStack from "../../assets/fullStack.png"

export const Cart3 = (() => {
    const skills = ["Frontend Web Developer  ", "Backend Web Developer"]
    return <>
        <div className="cart3">
            <img src={fullStack} alt="Full-Sack" />
            <h2>Full-Stack Developer</h2>
            <p>Build responsive and user-friendly websites</p>
            <ul>
                {skills.map((skill) => {
                    return (<li>{skill}</li>)
                })}
            </ul>
            <button >Contact Now</button>

        </div>
    </>
})