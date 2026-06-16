function Projects() {
  return (
    <section id="projects" className="container py-5">
      <h2 className="text-center mb-4">
        Projects
      </h2>

      <div className="row">

        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h5>Movie Search App</h5>

              <p>
                React + API based movie searching application.
              </p>

              <button className="btn btn-primary">
                Live Demo
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h5>Weather App</h5>

              <p>
                Real time  <br />weather application.
              </p>

              <button className="btn btn-primary">
                Live Demo
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h5>Portfolio Website</h5>

              <p>
                Personal portfolio website using React.
              </p>

              <button className="btn btn-primary">
                Live Demo
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Projects;