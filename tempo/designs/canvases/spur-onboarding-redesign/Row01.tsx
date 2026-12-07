import { RowBoard } from "./board";
import { Flow } from "./screens";

export default function Row01() {
  return (
    <RowBoard
      no="01"
      title="Training the agent"
      bad="Agent “trained” on nothing"
      good="Honest + 3 quick questions"
      today={0}
      boxes={[
        { n: 3, x: 574, y: 178, w: 472, h: 74 },
        { n: 1, x: 574, y: 264, w: 472, h: 43 },
        { n: 2, x: 1096, y: 570, w: 316, h: 224 },
      ]}
      fixes={[
        [1, "Says “learned” from 0 posts", "Shows “0 posts”, asks 3 questions"],
        [2, "Generic test questions", "Test chat uses the brand's answers"],
        [3, "Two different trial clocks", "One message: trial starts today"],
      ]}
    >
      <Flow start="agent" />
    </RowBoard>
  );
}
