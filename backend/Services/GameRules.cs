// Turn order and marks. Box scoring is in DotsRules.cs.
using DotsAndBoxes.Models;

namespace DotsAndBoxes.Services;

public static class GameRules
{
    // user2 ("x") moves first, then turns alternate
    public static int WhoseTurn(Game game, int movesPlayed) =>
        movesPlayed % 2 == 0 ? game.User2Id : game.User1Id;

    public static string MarkFor(Game game, int userId) => userId == game.User2Id ? "x" : "o";
}
