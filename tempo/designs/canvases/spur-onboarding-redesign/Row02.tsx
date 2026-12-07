import { RowBoard } from "./board";
import { NumberScreen } from "./screens";

export default function Row02() {
  return (
    <RowBoard
      no="02"
      title="Choosing how to connect"
      bad="Tech jargon to choose from"
      good="One plain question"
      today={1}
      boxes={[
        { n: 4, x: 498, y: 344, w: 684, h: 286 },
        { n: 5, x: 500, y: 646, w: 682, h: 44 },
      ]}
      fixes={[
        [4, "API, Twilio, 360dialog…", "“Is this number on WhatsApp?”"],
        [5, "Deciding rule hidden in footnotes", "Each answer explains itself"],
      ]}
    >
      <NumberScreen />
    </RowBoard>
  );
}
