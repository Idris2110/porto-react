import { Code2, Server, Briefcase, Database } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description: "Proficient in developing web applications using PHP, JavaScript, Laravel, and CodeIgniter 4",
  },
  {
    icon: Server,
    title: "Cloud & Infrastructure",
    description: "Experienced in deploying backend infrastructure using Google Cloud Platform and managing RESTful APIs",
  },
  {
    icon: Briefcase,
    title: "Project Management",
    description: "Certified Project Manager combining technical proficiency with structured execution",
  },
  {
    icon: Database,
    title: "System Analysis",
    description: "Capable of handling the full software development life cycle, including database management with MySQL and MongoDB",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Bridging information systems
              <span className="font-serif italic font-normal text-white">
                {" "}
                with scalable development
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I am an Information Systems graduate from Universitas Andalas. My expertise lies in System Analysis and Full Stack Development, where I handle the complete <i>SDLC</i> from designing system architecture to deploying scalable web applications.
              </p>
              <p>
                To support my technical proficiency in frameworks like <i>CodeIgniter 4</i> and <i>Laravel</i>, I hold <i>BNSP</i> certifications as a Project Manager and a Junior Web Developer from <i>LSP LP3i</i>. This allows me to combine coding skills with structured project execution.
              </p>
              <p>
                As an alumni of Bangkit Academy in the Cloud Computing cohort, I have hands-on experience deploying backend infrastructure on <i>GCP</i> and developing <i>RESTful API</i> using <i>Node js</i>. I am highly motivated to contribute effectively to a dynamic team and continuously advance my technical expertise.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "Combining technical proficiency with structured execution to build scalable and reliable digital solutions"
              </p>
              
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
