# Three Kingdoms Battle (三国大战)

A Pokemon-style battle game featuring legendary generals from the Three Kingdoms period of Chinese history.

## How to Play

### Option 1: Simple (Open directly)
Just double-click `index.html` to open in your browser!

### Option 2: With a local server (recommended for best experience)
```bash
cd three-kingdoms-battle

# Using Python 3
python3 -m http.server 8080

# OR using Python 2
python -m SimpleHTTPServer 8080
```
Then open http://localhost:8080 in your browser.

## Game Features

- **18 Playable Generals** from three kingdoms: Wei (魏), Shu (蜀), and Wu (吴)
- **Turn-based Combat** with attack, defend, and special moves
- **VS AI Mode** - Battle against a computer opponent
- **VS Player Mode** - Local multiplayer (pass-and-play)
- **Speed-based Turn Order** - Faster generals attack first
- **Critical Hits & Accuracy** - Strategic depth with damage variance

## How to Play

1. Choose a game mode (vs AI or vs Player)
2. Select your kingdom
3. Pick 3 generals to form your team
4. Battle! Choose moves strategically to defeat your opponent's team

## Game Mechanics

### Stats
- **HP** - Health Points. When it reaches 0, the general is knocked out.
- **ATK** - Attack. Higher attack deals more damage.
- **DEF** - Defense. Higher defense reduces incoming damage.
- **SPD** - Speed. Determines who attacks first each turn.

### Move Types
- **Attack** - Standard damage-dealing moves
- **Defend** - Raises defense for the current turn (reduces damage by 50%)
- **Special** - Powerful attacks with higher damage but may have lower accuracy

## Kingdoms & Generals

### Shu (蜀) - The Kingdom of Virtue
- Liu Bei (刘备), Guan Yu (关羽), Zhang Fei (张飞)
- Zhao Yun (赵云), Zhuge Liang (诸葛亮), Ma Chao (马超)

### Wei (魏) - The Kingdom of Might  
- Cao Cao (曹操), Xiahou Dun (夏侯惇), Xu Chu (许褚)
- Zhang Liao (张辽), Dian Wei (典韦), Sima Yi (司马懿)

### Wu (吴) - The Kingdom of the South
- Sun Quan (孙权), Zhou Yu (周瑜), Lu Xun (陆逊)
- Gan Ning (甘宁), Taishi Ci (太史慈), Huang Gai (黄盖)

## No Installation Required!

This game runs entirely in your browser with no npm, no Node.js, no build step needed.
