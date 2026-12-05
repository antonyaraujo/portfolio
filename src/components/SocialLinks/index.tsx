
import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import { SiBluesky } from "react-icons/si";

const socialLinks = [
    {
        name: "GitHub",
        icon: <Github size={24} />,
        url: "https://github.com/antonyaraujo"
    },
    {
        name: "LinkedIn",
        icon: <Linkedin size={24} />,
        url: "https://linkedin.com/in/antonyoaraujo"
    },
    {
        name: "Bluesky",
        icon: <SiBluesky size={24} />,
        url: "https://bsky.app/profile/antonyaraujo.is-a.dev"
    }
];

export function SocialLinks() {
    return (
        <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 1.5 }}
            className="flex items-center gap-5">
            {socialLinks.map((link, index) => (
                <motion.a
                    key={index}
                    href={link.url}
                    aria-label={link.name}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{
                        scale: 1.2,
                        y: -5,
                        color: '#86adff',
                        transition: { duration: 0.2 }
                    }}
                    className="text-text/60 hover:text-primary">
                    {link.icon}
                </motion.a>
            ))}

        </motion.div>
    );
}
