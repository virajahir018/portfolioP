function Skills() {
    const skills = [
        "HTML",
        "CSS",
        "JavaScript",
        "Bootstrap",
        "React",
        "Git"
    ];

    return (
        <section id="skills" className="bg-light py-5">
            <div className="container">
                <h2 className="text-center mb-4">
                    Skills
                </h2>

                <div className="row">
                    {skills.map((skill, index) => (
                        <div className="col-md-4 mb-3" key={index}>
                            <div className="card text-center shadow">
                                <div className="card-body">
                                    <h5>{skill}</h5>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;