import { Canvas, Storyboard } from "tempo-sdk/canvas";
import Phone01 from "./Phone01";
import Phone02 from "./Phone02";
import Phone03 from "./Phone03";
import Phone04 from "./Phone04";
import Prototype from "./Prototype";
import Screen05 from "./Screen05";
import Overview2 from "./Overview";
import Row012 from "./Row01";
import Row022 from "./Row02";
import Row032 from "./Row03";
import Row042 from "./Row04";
import Screen012 from "./Screen01";
import Screen01empty from "./Screen01Empty";
import Screen022 from "./Screen02";
import Screen02cards from "./Screen02Cards";
import Screen032 from "./Screen03";
import Screen03error from "./Screen03Error";
import Screen042 from "./Screen04";
import Screen04closed from "./Screen04Closed";

export default function SpurOnboardingRedesignCanvas() {
  return (
    <Canvas name="Spur Onboarding Redesign">
      <Storyboard
        id="Overview"
        name="Overview"
        component={Overview2}
        layout={{ x: 0, y: 0 }}
      />
      <Storyboard
        id="Prototype"
        name="Clickable prototype: start here"
        component={Prototype}
        layout={{ x: 4488, y: 0 }}
      />
      <Storyboard
        id="Screen05"
        name="05 · Live"
        component={Screen05}
        layout={{ x: 6078, y: 0 }}
      />
      <Storyboard
        id="Row01"
        name="01 · Training the agent"
        component={Row012}
        layout={{ x: 0, y: 1080 }}
      />
      <Storyboard
        id="Row02"
        name="02 · Choosing how to connect"
        component={Row022}
        layout={{ x: 0, y: 2920 }}
      />
      <Storyboard
        id="Row03"
        name="03 · Getting ready for Meta"
        component={Row032}
        layout={{ x: 0, y: 4760 }}
      />
      <Storyboard
        id="Row04"
        name="04 · When Meta's window closes"
        component={Row042}
        layout={{ x: 0, y: 6600 }}
      />
      <Storyboard
        id="Screen01"
        name="01 · Clean screen"
        component={Screen012}
        layout={{ x: 4488, y: 1408 }}
      />
      <Storyboard
        id="Screen01Empty"
        name="01 · Before any answers"
        component={Screen01empty}
        layout={{ x: 6078, y: 1408 }}
      />
      <Storyboard
        id="Screen02"
        name="02 · Clean screen"
        component={Screen022}
        layout={{ x: 4488, y: 3248 }}
      />
      <Storyboard
        id="Screen02Cards"
        name="02 · Alternate: illustrated cards"
        component={Screen02cards}
        layout={{ x: 6078, y: 3248 }}
      />
      <Storyboard
        id="Screen03"
        name="03 · Clean screen"
        component={Screen032}
        layout={{ x: 4488, y: 5088 }}
      />
      <Storyboard
        id="Screen03Error"
        name="03 · Meta needs access"
        component={Screen03error}
        layout={{ x: 6078, y: 5088 }}
      />
      <Storyboard
        id="Screen04"
        name="04 · Clean screen"
        component={Screen042}
        layout={{ x: 4488, y: 6928 }}
      />
      <Storyboard
        id="Screen04Closed"
        name="04 · Help chat closed"
        component={Screen04closed}
        layout={{ x: 6078, y: 6928 }}
      />
      <Storyboard
        id="Phone01"
        name="01 · Phone"
        component={Phone01}
        layout={{ x: 7668, y: 1408 }}
      />
      <Storyboard
        id="Phone02"
        name="02 · Phone"
        component={Phone02}
        layout={{ x: 7668, y: 3248 }}
      />
      <Storyboard
        id="Phone03"
        name="03 · Phone"
        component={Phone03}
        layout={{ x: 7668, y: 5088 }}
      />
      <Storyboard
        id="Phone04"
        name="04 · Phone"
        component={Phone04}
        layout={{ x: 7668, y: 6928 }}
      />
    </Canvas>
  );
}
