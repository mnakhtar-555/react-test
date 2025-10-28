import NetflixSeries from "./components/NetflixSeries";
import "./components/Netflix.css";
import { EventHandling } from "./components/EventHandling";
import { EventProps } from "./components/EventProps";
import {State} from "./components/hooks/State";
import { DerivedState } from "./components/DerivedState";

const App = () => {

  return (
    
  <section className="container">
    {/* <h1 className="list-heading">List of Best Netflix series</h1>
    <NetflixSeries /> */}
    {/* <EventHandling /> */}
    {/* <EventProps /> */}
    {/* <State /> */}
    <DerivedState />
  </section>
  );
};

export default App;