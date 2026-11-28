import SiteHeader from './components/SiteHeader.jsx'
import HeroStatement from './components/HeroStatement.jsx'
import WorkIndex from './components/WorkIndex.jsx'
import AboutEditorial from './components/AboutEditorial.jsx'
import ResearchRecord from './components/ResearchRecord.jsx'
import ExperienceRows from './components/ExperienceRows.jsx'
import EducationRecord from './components/EducationRecord.jsx'
import SkillGroups from './components/SkillGroups.jsx'
import ContactClose from './components/ContactClose.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import { useRevealOnScroll } from './hooks/usePageBehaviour.js'

export default function AppShell() {
  useRevealOnScroll()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <HeroStatement />
        <WorkIndex />
        <AboutEditorial />
        <ResearchRecord />
        <ExperienceRows />
        <EducationRecord />
        <SkillGroups />
        <ContactClose />
      </main>
      <SiteFooter />
    </>
  )
}
