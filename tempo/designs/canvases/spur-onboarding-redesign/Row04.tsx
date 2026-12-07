import { RowBoard } from "./board";
import { Flow } from "./screens";

export default function Row04() {
  return (
    <RowBoard
      no="04"
      title="When Meta's window closes"
      bad="Start over, leave for help"
      good="Resume + help in Spur"
      today={3}
      boxes={[
        { n: 9, x: 498, y: 546, w: 684, h: 124 },
        { n: 10, x: 535, y: 628, w: 158, h: 29 },
        { n: 11, x: 764, y: 744, w: 176, h: 26 },
        { n: 11, x: 1658, y: 14, w: 100, h: 24 },
      ]}
      fixes={[
        [9, "Closes, then start from the top", "Picks up with details saved"],
        [10, "Support opens WhatsApp", "Help chat inside Spur, with context"],
        [11, "3 different help options", "One “Chat with us”"],
      ]}
    >
      <Flow start="resume" help />
    </RowBoard>
  );
}
