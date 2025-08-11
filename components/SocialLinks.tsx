import { Github, Linkedin, Twitter } from "lucide-react"

export const SOCIAL_LINKS = {
    linkedin: "https://www.linkedin.com/in/danielabece",
    github: "https://github.com/danielabece",
    twitter: "https://x.com/danielabece_"
} as const;

export const SocialLinks = () => {
    return (
        <>
            <a href={SOCIAL_LINKS.linkedin} className="p-3 transform-gpu bg-transparent rounded-full  transition-all duration-300 hover:bg-purple-100 hover:scale-105">
                <Linkedin className="w-6 h-6 text-gray-600" />
            </a>
            <a href={SOCIAL_LINKS.github} className="p-3 bg-transparent transform-gpu rounded-full  transition-all duration-300 hover:bg-purple-100 hover:scale-105">
                <Github className="w-6 h-6 text-gray-800" />
            </a>
            <a href={SOCIAL_LINKS.twitter} className="p-3 bg-transparent  transform-gpu rounded-full  transition-all duration-300 hover:bg-purple-100 hover:scale-105">
                <Twitter className="w-6 h-6 text-gray-800" />
            </a>
        </>
    )
}