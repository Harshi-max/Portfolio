export class Experience {
  constructor(data) {
    this.id = data.id || null;
    this.company = data.company || "";
    this.role = data.role || "";
    this.description = data.description || "";
    this.start_date = data.start_date || "";
    this.end_date = data.end_date || null;
    this.location = data.location || "";
    this.link = data.link || "";
  }

  static async list(orderBy = "-start_date") {
    // In a real app, this would fetch from an API
    // For now, returning static data based on resume
    const experiences = [
      {
        id: "1",
        company: "Newton School of Technology",
        role: "Technical Interviewer",
        description: "Conducted 400+ technical interviews on DSA topics (greedy, sliding window, recursion, DP), standardizing the evaluation process for hundreds of candidates. Optimized the interview and hiring process, increasing overall efficiency and candidate throughput by 80%.",
        start_date: "2025-05-01T00:00:00Z",
        end_date: "2025-07-31T00:00:00Z",
        location: "Remote",
        link: "#"
      },
      {
        id: "2",
        company: "Ceeras (Start Up)",
        role: "Frontend Developer Intern",
        description: "Engineered responsive UI using React.js, Next.js, and TailwindCSS, reducing page load times by 25% and improving cross-device performance. Integrated REST APIs and optimized workflows, increasing user engagement by 15% and enabling scalable frontend architecture for future expansion.",
        start_date: "2025-02-01T00:00:00Z",
        end_date: "2025-06-30T00:00:00Z",
        location: "Remote",
        link: "#"
      }
    ];

    return experiences.sort((a, b) => {
      if (orderBy.startsWith("-")) {
        const field = orderBy.substring(1);
        return new Date(b[field]) - new Date(a[field]);
      }
      return new Date(a[orderBy]) - new Date(b[orderBy]);
    });
  }
}

