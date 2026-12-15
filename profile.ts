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
      icon: '/icons/email.svg',
    },
    {
      label: 'linkedin',
      href: 'https://www.linkedin.com/in/anthonydugarte',
      icon: '/icons/linkedin.svg',
    },
    {
      label: 'github',
      href: 'https://github.com/AnthonyDugarte',
      icon: '/icons/github.svg',
    },
  ],
  bookingAddress: 'https://calendly.com/anthonydugarte',
}
