import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope } from '@fortawesome/free-regular-svg-icons'

const email = 'hello@anthonydugarte.dev'

export const profile = {
  name: 'Anthony Dugarte',
  tagline: 'Software Engineer',
  email,
  avatar:
    'https://www.gravatar.com/avatar/dbe7c7ec5e2e6623c3cfe6272e680b5e?s=1024',
  contactLinks: [
    {
      label: 'mail',
      href: `mailto:${email}`,
      icon: faEnvelope,
    },
    {
      label: 'linkedin',
      href: 'https://www.linkedin.com/in/anthonydugarte',
      icon: faLinkedinIn,
    },
    {
      label: 'github',
      href: 'https://github.com/AnthonyDugarte',
      icon: faGithub,
    },
  ],
  bookingAddress: 'https://calendly.com/anthonydugarte',
}
