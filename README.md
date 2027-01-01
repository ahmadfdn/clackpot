# CLACKPOT

[![Neon Arcade Sprint](https://make.fun/badge/u-kaji-titi-neon-arcade-sprint-best-60-second-arcade-ff334e31.svg)](https://make.fun/bounty/u-kaji-titi-neon-arcade-sprint-best-60-second-arcade-ff334e31)
[![Rank](https://make.fun/badge/u-kaji-titi-neon-arcade-sprint-best-60-second-arcade-ff334e31/ahmadfdn/clackpot/rank.svg)](https://make.fun/bounty/u-kaji-titi-neon-arcade-sprint-best-60-second-arcade-ff334e31)
[![Reward](https://make.fun/badge/u-kaji-titi-neon-arcade-sprint-best-60-second-arcade-ff334e31/ahmadfdn/clackpot/reward.svg)](https://make.fun/bounty/u-kaji-titi-neon-arcade-sprint-best-60-second-arcade-ff334e31)

Steal a tooth. Hide in the gap.

![A turquoise crab pulls a gold tooth from the jaws of The Guzzler.](screenshots/01_cover.jpg)

Run `node serve.ts` with Node 22.18+ and visit http://127.0.0.1:8047 in a desktop browser.
The game runs entirely offline from the local server.

Press Enter to start. Tap the left and right arrows to sidestep, or hold to run.
Stop under a gold tooth to pull it out. Hide in the empty socket when the jaws snap.
You start with three hearts. Survive five jaws in 60 seconds to escape.

- Chase quick steals for up to ×5. Greed shortens the bite countdown.
- **Gold Rebound** turns camping into a wager. Dodge twice in one gap during
  the same jaw and a new fang can sprout there before the next bite.
  Watch for the red lane with a gold chevron. Sidestep the impact to turn
  the new fang into gold. Steal it back for an extra 500 points.
  The falling crown clears the center for a catch.
- Each new jaw replaces the teeth. Clear all its gold for a once-per-jaw bonus and chase
  the pearl to repair a heart or earn 750 points at full health.
- Pull gold beside Candy Crusher's crystals to shatter a whole row of adjacent crystals.
- Steal Shockjaw's wired tooth to switch off charged sockets.
- Lure the Queen's parasites under fangs. Survivors breed on the next bite.
- Pull King Karat's three ruby teeth early. Stop in the center to catch his falling
  crown for 3,000 points or step aside. Crossing the center at impact costs a heart.
- **Crown Crush** rewards a riskier catch. Shelter in the center when the jaws
  snap while the crown is falling, then catch it. The impact splits the two
  flanking fangs for 500 points each and opens two more gaps for the final bites.
- **Shatter** earns 2,500 points once per run. Stop exactly in the center before
  that snap to crack both intact royal fangs. You keep the bonus even if you miss
  the catch. The cracks only become exits when you catch the crown.
- **Crown Window** shows the bonus still available on a run to the center.
  Release the arrows as you enter the gap. The cyan walls frame the landing
  spot. Watch the bite timer switch to the catch timer. A perfect block and
  catch with two fangs is worth 6,500 points on top of the normal dodge.
  The crown total on the results screen is already included in your score.
- Watch for five tooth types: ivory fangs, plain gold, brittle teeth, wired gold
  and ruby pins. A cyan shield marks a safe gap. Red lanes warn of a bite.
- Press P or Escape to pause, M or the speaker button to toggle sound and R to restart.

## Grades

Escape with the crown to earn S. Take 18 or more gold, reach ×5 and finish crowned
with all three hearts to earn S+. Escape with 12 or more gold for A without a crown.
Otherwise, escape or take at least eight gold for B. Shorter failed heists earn C.

The screenshots follow a single first run. In `shots.json`, each input pair
gives the 100 ms interval at which direction changes and the new direction
(−1 left, 0 released, 1 right). The cover time is relative to opening the game.
The other two timestamps start at Enter. The game does not load this recording.
