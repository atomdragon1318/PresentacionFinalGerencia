import { DeckShell } from './components/deck/DeckShell';
import { SLIDES_META } from './data/projectData';
import { useDeckNavigation } from './hooks/useDeckNavigation';
import { Slide01Cover } from './slides/Slide01Cover';
import { Slide02Diagnostic } from './slides/Slide02Diagnostic';
import { Slide03ObjectivesScope } from './slides/Slide03ObjectivesScope';
import { Slide04Architecture } from './slides/Slide04Architecture';
import { Slide05Fjssp } from './slides/Slide05Fjssp';
import { Slide06FactorizationMachines } from './slides/Slide06FactorizationMachines';
import { Slide07KdsRoles } from './slides/Slide07KdsRoles';
import { Slide08Evaluation } from './slides/Slide08Evaluation';
import { Slide09Governance } from './slides/Slide09Governance';
import { Slide10UsmScrum } from './slides/Slide10UsmScrum';
import { Slide11CostsRaci } from './slides/Slide11CostsRaci';
import { Slide12RisksOkr } from './slides/Slide12RisksOkr';
import { Slide13Closing } from './slides/Slide13Closing';

export function App() {
  const nav = useDeckNavigation(SLIDES_META.length);

  const slides = [
    <Slide01Cover key="s1" onStart={nav.nextSlide} onOpenOverview={() => nav.setIsOverviewOpen(true)} />,
    <Slide02Diagnostic key="s2" />,
    <Slide03ObjectivesScope key="s3" />,
    <Slide04Architecture key="s4" />,
    <Slide05Fjssp key="s5" />,
    <Slide06FactorizationMachines key="s6" />,
    <Slide07KdsRoles key="s7" />,
    <Slide08Evaluation key="s8" />,
    <Slide09Governance key="s9" />,
    <Slide10UsmScrum key="s10" />,
    <Slide11CostsRaci key="s11" />,
    <Slide12RisksOkr key="s12" />,
    <Slide13Closing key="s13" />,
  ];

  return <DeckShell slides={slides} {...nav} />;
}

export default App;
