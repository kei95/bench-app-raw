import { Flex } from "layout";
import {
  Button,
  ButtonGroup,
  IconButton,
  InputField,
  Logo,
  Navigation,
  NavigationPill,
  Text,
  TextSmall,
  TextSmallStrong,
  TextSubtitle,
  TextTitleHero,
  TextareaField,
} from "primitives";
import {
  IconInstagram,
  IconLinkedin,
  IconMenu,
  IconTwitter,
  IconYoutube,
} from "icons";

const navItems = [
  "Products",
  "Solutions",
  "Community",
  "Resources",
  "Pricing",
  "Contact",
];

const fields = ["Name", "Surname", "Email"];

const footerGroups = [
  {
    title: "Use cases",
    links: [
      "UI design",
      "UX design",
      "Wireframing",
      "Diagramming",
      "Brainstorming",
      "Online whiteboard",
      "Team collaboration",
    ],
  },
  {
    title: "Explore",
    links: [
      "Design",
      "Prototyping",
      "Development features",
      "Design systems",
      "Collaboration features",
      "Design process",
      "FigJam",
    ],
  },
  {
    title: "Resources",
    links: [
      "Blog",
      "Best practices",
      "Colors",
      "Color wheel",
      "Support",
      "Developers",
      "Resource library",
    ],
  },
];

const socialLinks = [
  { label: "Twitter", icon: <IconTwitter size="16" /> },
  { label: "Instagram", icon: <IconInstagram size="16" /> },
  { label: "YouTube", icon: <IconYoutube size="16" /> },
  { label: "LinkedIn", icon: <IconLinkedin size="16" /> },
];

function ContactForm() {
  return (
    <form className="contact-form">
      {fields.map((field) => (
        <InputField
          key={field}
          label={field}
          placeholder="Value"
          name={field.toLowerCase()}
        />
      ))}
      <TextareaField
        label="Message"
        placeholder="Value"
        name="message"
        isResizable
      />
      <ButtonGroup align="justify">
        <Button type="submit">Submit</Button>
      </ButtonGroup>
    </form>
  );
}

function Header() {
  return (
    <header className="site-header">
      <Logo className="site-logo" href="#" />

      <div className="desktop-header-actions">
        <Navigation className="site-nav" aria-label="Primary navigation">
          {navItems.map((item, index) => (
            <NavigationPill key={item} href="#" isSelected={index === 0}>
              {item}
            </NavigationPill>
          ))}
        </Navigation>
        <ButtonGroup className="auth-actions">
          <Button size="small" variant="neutral">
            Sign in
          </Button>
          <Button size="small">Register</Button>
        </ButtonGroup>
      </div>

      <IconButton
        className="menu-button"
        variant="subtle"
        aria-label="Open navigation"
      >
        <IconMenu size="20" />
      </IconButton>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-section">
      <Flex className="hero-content" direction="column" gap="800">
        <div className="hero-copy">
          <TextTitleHero>Title</TextTitleHero>
          <TextSubtitle>Subtitle</TextSubtitle>
        </div>
        <ContactForm />
      </Flex>
    </section>
  );
}

function FooterLinks() {
  return (
    <div className="footer-link-grid">
      {footerGroups.map((group) => (
        <nav
          key={group.title}
          className="footer-link-group"
          aria-label={group.title}
        >
          <TextSmallStrong>{group.title}</TextSmallStrong>
          <ul>
            {group.links.map((link) => (
              <li key={link}>
                <a href="#">{link}</a>
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Logo className="site-logo" href="#" />
        <div className="social-links" aria-label="Social links">
          {socialLinks.map((link) => (
            <a key={link.label} href="#" aria-label={link.label}>
              {link.icon}
            </a>
          ))}
        </div>
      </div>
      <FooterLinks />
    </footer>
  );
}

function App() {
  return (
    <main className="contact-page">
      <Header />
      <Hero />
      <Footer />
      <Text className="sr-only">
        Simple Design System contact page benchmark implementation.
      </Text>
    </main>
  );
}

export default App;
