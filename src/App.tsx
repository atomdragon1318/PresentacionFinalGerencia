import { DeckShell } from './components/deck/DeckShell';
import { SLIDES_META } from './data/projectData';
import { useDeckNavigation } from './hooks/useDeckNavigation';
import { Slide01PhasesHitos } from './slides/Slide01PhasesHitos';
import { Slide02CostsEvm } from './slides/Slide02CostsEvm';
import { Slide03Risks } from './slides/Slide03Risks';
import { Slide04DishTimes } from './slides/Slide04DishTimes';
import { Slide05Limits } from './slides/Slide05Limits';
import { Slide06AppRoles } from './slides/Slide06AppRoles';
import { Slide07ValueSales } from './slides/Slide07ValueSales';

export function App() {
  const nav = useDeckNavigation(SLIDES_META.length);

  const slides = [
    <Slide01PhasesHitos key="s1" />,
    <Slide02CostsEvm key="s2" />,
    <Slide03Risks key="s3" />,
    <Slide04DishTimes key="s4" />,
    <Slide05Limits key="s5" />,
    <Slide06AppRoles key="s6" />,
    <Slide07ValueSales key="s7" />,
  ];

  return <DeckShell slides={slides} {...nav} />;
}

export default App;
