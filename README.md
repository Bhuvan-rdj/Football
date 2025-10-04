# ⚽ Penalty Shootout Game

A fun and interactive web-based penalty shootout game where you take shots against a goalkeeper with random AI behavior. Test your skills and see how many goals you can score!

## 🎮 Game Features

### Core Gameplay
- **Random Goalkeeper AI**: The goalkeeper randomly dives left, right, or stays center on each shot
- **Power Meter System**: Adjustable shot power (1-100%) that affects scoring probability
- **Three Shot Directions**: Choose to shoot left, center, or right
- **Scoring System**: Track your successful shots and total attempts
- **Smooth Animations**: Realistic ball movement with physics-based animations

### Visual Design
- **Modern UI**: Beautiful gradient backgrounds and smooth transitions
- **Football Field**: Realistic field with goal posts, net, and field markings
- **Animated Goalkeeper**: Visual representation of goalkeeper position and dive direction
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

## 🎯 How to Play

1. **Adjust Power**: Use the power slider to set your shot strength (1-100%)
2. **Choose Direction**: Click one of the three direction buttons:
   - ← **Shoot Left**
   - ↑ **Shoot Center** 
   - → **Shoot Right**
3. **Watch the Action**: The goalkeeper will randomly dive, and your ball will animate toward the goal
4. **Score Points**: Successful shots increase your score counter
5. **Reset Game**: Click "New Game" to start fresh anytime

## 🧠 Game Mechanics

### Scoring Logic
- If the goalkeeper and your shot are in the same direction, it's usually a save
- Higher power increases your chance of scoring even when the goalkeeper is close
- The game uses a combination of direction matching and power bonuses to determine success

### Power System
- **Low Power (1-50%)**: More precise but easier to save
- **Medium Power (51-80%)**: Balanced accuracy and power
- **High Power (81-100%)**: Maximum power with higher success rate

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software or installations required!

### Installation
1. Download or clone this repository
2. Open `index.html` in your web browser
3. Start playing immediately!

### File Structure
```
penalty-shootout-game/
├── index.html          # Main game page
├── script.js           # Game logic and AI
├── style.css           # Styling and responsive design
└── README.md           # This file
```

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Game structure and canvas element
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **JavaScript**: Game logic, AI behavior, and animations
- **Canvas API**: 2D graphics rendering for the game field

### Browser Compatibility
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## 🎨 Customization

### Modifying Game Difficulty
You can adjust the game difficulty by modifying the scoring logic in `script.js`:

```javascript
// In the determineGoal() function, adjust these values:
const powerBonus = this.power / 100;
const randomFactor = Math.random();

// Change the base success rate (currently 0.7 = 70%)
return randomFactor < (0.7 + powerBonus * 0.2);
```

### Visual Customization
- **Colors**: Modify the color scheme in `style.css`
- **Field Size**: Adjust canvas dimensions in `index.html`
- **Animations**: Customize animation timing in `script.js`

## 📱 Mobile Support

The game is fully responsive and optimized for mobile devices:
- Touch-friendly buttons
- Responsive canvas sizing
- Optimized UI for smaller screens
- Works on both portrait and landscape orientations

## 🏆 Tips for High Scores

1. **Study the Pattern**: While the goalkeeper is random, observe the timing
2. **Use Power Wisely**: Higher power isn't always better - find the sweet spot
3. **Mix Your Shots**: Don't always shoot in the same direction
4. **Practice Timing**: Get familiar with the animation timing

## 🐛 Troubleshooting

### Common Issues
- **Game not loading**: Ensure you're opening `index.html` in a modern browser
- **Canvas not displaying**: Check that JavaScript is enabled in your browser
- **Mobile issues**: Try refreshing the page or clearing browser cache

### Performance
- The game is optimized for smooth 60fps animations
- Canvas automatically adjusts to screen size
- No external dependencies for fast loading

## 🤝 Contributing

Feel free to contribute to this project by:
- Adding new features
- Improving the AI behavior
- Enhancing the visual design
- Optimizing performance
- Adding sound effects

## 📄 License

This project is open source and available under the MIT License.

## 🎉 Enjoy Playing!

Have fun with the penalty shootout game! Challenge your friends to beat your high score and see who has the best penalty-taking skills.

---

**Made with ❤️ for football fans everywhere!**
