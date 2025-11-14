export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-background border-b border-accent/20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-8 text-center">
          About <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Me</span>
        </h2>

        <div className="bg-card border border-border rounded-xl p-8 space-y-6 hover:shadow-lg hover:shadow-accent/20 transition-all duration-300">
          <p className="text-lg text-foreground leading-relaxed">
            I'm a passionate full-stack developer with a strong foundation in building robust, scalable applications.
            With expertise spanning both front-end and back-end technologies, I love tackling complex problems and
            delivering elegant solutions.
          </p>

          <p className="text-lg text-foreground leading-relaxed">
            My journey in development has equipped me with a deep understanding of modern web architectures, cloud
            technologies, and best practices in software engineering. I'm committed to writing clean, maintainable code
            and continuously learning new technologies to stay at the forefront of development.
          </p>

          <p className="text-lg text-foreground leading-relaxed">
            When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or
            mentoring aspiring developers. I'm always open to collaborating on exciting projects and discussing
            innovative ideas.
          </p>
        </div>
      </div>
    </section>
  )
}
