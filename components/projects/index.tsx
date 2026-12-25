import PageHead from "../layout/pageHead";
import ProjectTile from "./projectTile";

const headInfo = {
  headline: "My Projects",
  text: "Here are some of the projects I have worked on. I have worked on a lot of projects, but these are the ones I am most proud of. They range from React and TypeScript web apps to a native macOS app built with SwiftUI."
}

export const projectsArr: {
  id: number
  imgSrc: string
  title: string
  blurb: string
  link?: string
}[] = [
  {
    id: 3,
    imgSrc: '/images/tasktalk.png',
    title: "TaskTalk",
    blurb: "TaskTalk is a team chat where messages turn into tasks. Built with Next.js, React, TypeScript, Redux Toolkit, Firebase and Cloudflare Workers.",
    link: "https://tasktalk.io/"
  },
  {
    id: 4,
    imgSrc: '/images/aitokenbar.png',
    title: "AI Token Bar",
    blurb: "AI Token Bar is an open-source macOS menu bar app showing token usage, plan limits and cost for Claude, ChatGPT, Copilot and more. Built in SwiftUI.",
    link: "https://serefkaynak.github.io/AITokenBar/"
  },
  {
    id: 5,
    imgSrc: '/images/stepwave.png',
    title: "Stepwave",
    blurb: "Stepwave detects motion at home from WiFi signal swings, with no camera or extra hardware. TypeScript and Node.js on macOS, Windows and Linux."
  },
  {
    id: 0,
    imgSrc: '/images/project.png',
    title: "Onpro Project",
    blurb: "Onpro is a access control management platform that allows you to manage access to your data. I worked on the frontend part of the project. That part was built with React, Redux, and Typescript. The backend part was built with Node.js, and PosgreSQL.",
    link: "www.onpro.com"
  },
  {
    id: 1,
    imgSrc: "https://tenis.io/images/logo.svg",
    title: "Tenis.io",
    blurb: "Tenis.io is a social network for people who play tennis. It was built with React,Next.js, Typescript, and Tailwind CSS. I worked on the project management and frontend part of the project.",
    link: "https://tenis.io/"
  },
  {
    id: 2,
    imgSrc: '/images/project.png',
    title: "Bounce Action",
    blurb: "Bounce Action is a manage your ball project.",
    link: "https://bounce-action.vercel.app/"
  }
]


export default function Projects() {
  return (
    <div data-testid="projects-index">
      <PageHead {...headInfo} />
      <div className="flex flex-row flex-wrap">
        {projectsArr.map((i) => (
          <div key={i.id} className="md:w-1/2 px-2">
            <ProjectTile {...i} />
          </div>
        ))}
      </div>
    </div>
  )
}