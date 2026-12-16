// data.js – Recipe database
const recipes = [
  // ── Favourites ──
  { id: 'f1', name: 'Lemon Ricotta Pasta with Zucchini & Basil', section: 'favourites', servings: 2, prepMin: 10, cookMin: 15 },
  { id: 'f2', name: 'Two-Ingredient Crispy Oven BBQ Chicken',  section: 'favourites', servings: 4, prepMin: 5,  cookMin: 45 },
  { id: 'f3', name: 'Panko Crusted Salmon with Garlic & Herbs', section: 'favourites', servings: 2, prepMin: 10, cookMin: 12 },
  { id: 'f4', name: 'Watermelon Feta Salad',                    section: 'favourites', servings: 4, prepMin: 10, cookMin: 0  },
  { id: 'f5', name: 'Greek Feta & Tomato Sandwich',             section: 'favourites', servings: 1, prepMin: 5,  cookMin: 5  },

  // ── Breakfast ──
  { id: 'b1', name: 'Fluffy Pancakes with Berry Compote',       section: 'breakfast',  servings: 4, prepMin: 10, cookMin: 15 },
  { id: 'b2', name: 'Avocado Toast with Poached Egg',           section: 'breakfast',  servings: 2, prepMin: 5,  cookMin: 10 },
  { id: 'b3', name: 'Greek Yogurt Parfait with Granola & Honey',section: 'breakfast',  servings: 2, prepMin: 5,  cookMin: 0  },
  { id: 'b4', name: 'Shakshuka – Eggs in Spicy Tomato Sauce',   section: 'breakfast',  servings: 3, prepMin: 10, cookMin: 20 },
  { id: 'b5', name: '2-Ingredient Banana Oat Pancakes',         section: 'breakfast',  servings: 4, prepMin: 5,  cookMin: 10 },

  // ── Lunch ──
  { id: 'l1', name: 'Grilled Caprese Panini',                   section: 'lunch',      servings: 2, prepMin: 5,  cookMin: 5  },
  { id: 'l2', name: 'Grilled Chicken Caesar Wrap',              section: 'lunch',      servings: 2, prepMin: 10, cookMin: 10 },
  { id: 'l3', name: 'Miso Ramen Bowl with Soft Egg',            section: 'lunch',      servings: 2, prepMin: 10, cookMin: 15 },
  { id: 'l4', name: 'Grilled Halloumi & Roasted Pepper Salad',  section: 'lunch',      servings: 4, prepMin: 10, cookMin: 12 },
  { id: 'l5', name: 'Thai Peanut Noodle Bowl',                  section: 'lunch',      servings: 2, prepMin: 10, cookMin: 10 },

  // ── Dinner ──
  { id: 'd1', name: 'Creamy Garlic Mushroom Pasta',             section: 'dinner',     servings: 4, prepMin: 10, cookMin: 20 },
  { id: 'd2', name: 'Beef and Broccoli Stir Fry',               section: 'dinner',     servings: 2, prepMin: 10, cookMin: 10 },
  { id: 'd3', name: 'Baked Cod with Lemon Butter & Asparagus',  section: 'dinner',     servings: 2, prepMin: 10, cookMin: 15 },
  { id: 'd4', name: 'Stuffed Bell Peppers with Rice & Cheese',  section: 'dinner',     servings: 4, prepMin: 15, cookMin: 35 },
  { id: 'd5', name: 'Chicken Tikka Masala',                     section: 'dinner',     servings: 4, prepMin: 15, cookMin: 30 },
];   