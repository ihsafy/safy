import SiteHeader from './components/SiteHeader.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import CursorFollower from './components/CursorFollower.jsx'
import HeroStatement from './components/HeroStatement.jsx'
import WorkIndex from './components/WorkIndex.jsx'
import AboutEditorial from './components/AboutEditorial.jsx'
import ResearchRecord from './components/ResearchRecord.jsx'
import ExperienceRows from './components/ExperienceRows.jsx'
import EducationRecord from './components/EducationRecord.jsx'
import SkillGroups from './components/SkillGroups.jsx'
import ContactClose from './components/ContactClose.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import { usePointerEffects, useRevealOnScroll, useScrollProgress } from './hooks/usePageBehaviour.js'

export default function AppShell() {
  useRevealOnScroll()
  useScrollProgress()
  usePointerEffects()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <CursorFollower />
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
