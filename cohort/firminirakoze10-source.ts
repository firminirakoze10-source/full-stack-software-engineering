
interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Irakoze Firmin",
    location: "Kakuma, Kenya",
    goals: [
        "Become a professional full-stack software developer",
        "Master TypeScript and JavaScript",
        "Build practical software solutions",
        "Contribute to open-source projects"
    ],
    githubUrl: "https://github.com/firminirakoze10-source"
};

function introduce(member: CohortMember): string {
    return `Hello, my name is ${member.name}, I am based in ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
