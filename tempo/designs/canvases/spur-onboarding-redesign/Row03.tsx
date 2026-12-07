import { RowBoard } from "./board";
import { MetaScreen } from "./screens";

export default function Row03() {
  return (
    <RowBoard
      no="03"
      title="Getting ready for Meta"
      bad="4 checks + homework"
      good="2 pre-filled steps"
      today={2}
      boxes={[
        { n: 6, x: 543, y: 302, w: 616, h: 246 },
        { n: 7, x: 547, y: 563, w: 149, h: 27 },
        { n: 8, x: 640, y: 819, w: 401, h: 34 },
      ]}
      fixes={[
        [6, "Homework in Meta's settings", "3 steps shown before Meta opens"],
        [7, "Brand ticks “Everything checks out”", "Meta checks; we explain any error"],
        [8, "Button locked until 4 steps", "Details pre-filled, button ready"],
      ]}
    >
      <MetaScreen />
    </RowBoard>
  );
}
