import { Pressable, Text, useWindowDimensions, View } from "react-native";
import { Button, s } from "./ui";

export default function Game({ game, userId, act }) {
  const isUser2 = userId === game.user2Id; // only user2 can accept and start
  const myTurn = game.turnUserId === userId;

  // Square board that follows the screen (40 = the screen's left and right padding)
  const { width, height } = useWindowDimensions();
  const boardSize = Math.min(width - 40, height * 0.75);
  const lineSize = Math.max(10, boardSize * 0.025); // dot size and line thickness
  const markSize = boardSize / 22; // x and o inside a box

  function message() {
    if (game.status === "pending") return isUser2 ? "You have been challenged." : `Waiting for ${game.user2Name} to accept.`;
    if (game.status === "accepted") return isUser2 ? "Ready when you are." : `Waiting for ${game.user2Name} to start.`;
    if (game.status === "in_progress") return myTurn ? "Your turn." : "Waiting for the other player.";
    if (game.winnerId === null) return "It’s a draw.";
    return game.winnerId === userId ? "You won!" : "You lost.";
  }

  return (
    <View style={{ gap: 12 }}>
      <Text style={s.text}>
        {game.user2Name} is <Text style={s.x}>x</Text>, {game.user1Name} is <Text style={s.o}>o</Text>
      </Text>
      <Text style={s.heading}>{message()}</Text>
      {isUser2 && game.status === "pending" && <Button title="Accept" onPress={() => act(`games/${game.id}/accept`)} />}
      {isUser2 && game.status === "accepted" && <Button title="Start game" onPress={() => act(`games/${game.id}/start`)} />}
      <Text style={s.text}>x: {game.boxes.filter(b => b === "x").length} boxes, o: {game.boxes.filter(b => b === "o").length} boxes</Text>
      <View style={[s.board, { width: boardSize, height: boardSize }]}>
        {Array.from({ length: 19 }, (_, y) => (
          <View key={y} style={[s.boardRow, y % 2 ? s.tall : { height: lineSize }]}>
            {Array.from({ length: 19 }, (_, x) => {
              const size = x % 2 ? s.wide : { width: lineSize };
              if (y % 2 === 0 && x % 2 === 0) return <View key={x} style={[size, s.dot]} />;
              if (y % 2 && x % 2) {
                const owner = game.boxes[((y - 1) / 2) * 9 + (x - 1) / 2];
                return <View key={x} style={[size, s.center]}><Text style={[s.mark, { fontSize: markSize }, owner === "x" ? s.x : s.o]}>{owner}</Text></View>;
              }
              const i = y % 2 ? 90 + ((y - 1) / 2) * 10 + x / 2 : (y / 2) * 9 + (x - 1) / 2;
              const mark = game.board[i];
              return <Pressable key={x} hitSlop={5} disabled={!myTurn || mark !== ""}
                accessibilityLabel={`Line ${i + 1}: ${mark || "empty"}`}
                style={[size, s.line, mark === "x" && s.lineX, mark === "o" && s.lineO]}
                onPress={() => act(`games/${game.id}/moves`, { position: i })} />;
            })}
          </View>
        ))}
      </View>
    </View>
  );
}
