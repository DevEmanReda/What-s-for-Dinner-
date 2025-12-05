
let titleRecipe = document.querySelector(".title");
let desRecipe = document.querySelector(".description");
let levelRecipe = document.querySelector(".level");
let countryRecipe = document.querySelector(".country");
let imgRecipe = document.querySelector("#imgRecipe");
let prepTime = document.querySelector(".prepTime");
let cookTime = document.querySelector(".cookTime");
let people = document.querySelector(".people");
let rateRecipe = document.querySelector(".rateRecipe");
let reviews = document.querySelector(".reviews");

let listIngredient = document.querySelector(".listIngredient");
let listInstructions = document.querySelector(".list-instructions");

let caloryRecipe = document.querySelector(".calory");
let carbohydrateRecipe = document.querySelector(".carbohydrate");
let fiberRecipe = document.querySelector(".fiber");
let proteinRecipe = document.querySelector(".protein");
let fatRecipe = document.querySelector(".fat");
let sodiumRecipe = document.querySelector(".sodium");

let tipsRecipe = document.querySelector(".tips-recipe");

let warningMsg =document.querySelector(".warningMsg")

// recipes 
let recipes=[
    // recipe 1
    {
        title:"Honey Garlic Salmon",
        description:"Pan-seared salmon with a sweet and savory glaze",
        wayRecipe:"easy",
        typeRecipe:"Seafood",
        imgRecipe:"./photes/recipe1.avif",
        prepTime:10,
        cookTime:15,
        people:2,
        rateRecipe:4.9,
        reviews:187,
        ingredients: [
            "2 salmon fillets (6oz each)",
            "3 tablespoons honey",
            "2 tablespoons soy sauce",
            "4 cloves garlic, minced",
            "1 tablespoon olive oil",
            "1 teaspoon fresh ginger, grated",
            "Sesame seeds for garnish",
            "Green onions, sliced"
        ],
        instructions:[
            "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
            "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
            "Heat olive oil in a large skillet over medium-high heat.",
            "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
            "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
            "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice."
        ],
        nutrition:{
            Calories:380,
            Carbohydrates:28,
            Fiber:0,
            Protein:35,
            Fat:14,
            Sodium:720
        },
        tips:[
            "Don't overcook salmon - it should be slightly pink in the center",
            "Use wild-caught salmon for best flavor and nutrition",
            "Let the sauce caramelize slightly for deeper flavor",
            "Pair with steamed broccoli or asparagus for a complete meal"
        ],
    },
    // recipe 2
    {
        title:"Margherita Pizza",
        description:"Classic Italian pizza with fresh mozzarella and basil",
        wayRecipe:"Intermediate",
        typeRecipe:"Italian",
        imgRecipe:"./photes/recipe2.avif",
        prepTime:90,
        cookTime:12,
        people:2,
        rateRecipe:4.9,
        reviews:512,
        ingredients: [
            "300g pizza dough",
            "200g crushed tomatoes",
            "250g fresh mozzarella",
            "Fresh basil leaves",
            "2 tablespoons olive oil",
            "2 cloves garlic, minced",
            "Salt and pepper to taste",
            "Parmesan cheese for topping"
        ],
        instructions:[
            "Let pizza dough come to room temperature and rest for 1 hour.",
            "Preheat oven to maximum temperature (usually 250°C/480°F).",
            "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
            "Roll out dough on a floured surface to desired thickness.",
            "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
            "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.",
        ],
        nutrition:{
            Calories:580,
            Carbohydrates:68,
            Fiber:4,
            Protein:24,
            Fat:22,
            Sodium:920
        },
        tips:[
            "Use a pizza stone for crispier crust",
            "Don't overload with toppings - less is more",
            "Add basil after baking to keep it fresh",
            "Let dough rest properly for best texture"
        ],
    },
    // recipe 3
    {
        title:"Mediterranean Quinoa Bowl",
        description:"Healthy bowl with quinoa, vegetables, and tahini dressing",
        wayRecipe:"Easy",
        typeRecipe:"Mediterranean",
        imgRecipe:"./photes/recipe3.avif",
        prepTime:20,
        cookTime:35,
        people:2,
        rateRecipe:4.5,
        reviews:156,
        ingredients: [
            "1 cup quinoa",
            "Cherry tomatoes, halved",
            "Cucumber, diced",
            "Red onion, sliced",
            "Kalamata olives",
            "Feta cheese, crumbled",
            "Fresh parsley",
            "Tahini dressing"
        ],
        instructions:[
            "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
            "While quinoa cooks, prepare all vegetables and set aside.",
            "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
            "Fluff cooked quinoa with a fork and let cool slightly.",
            "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
            "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing.",
        ],
        nutrition:{
            Calories:480,
            Carbohydrates:58,
            Fiber:10,
            Protein:18,
            Fat:20,
            Sodium:540
        },
        tips:[
            "Rinse quinoa well to remove bitter coating",
            "Let quinoa cool before adding fresh ingredients",
            "Make extra tahini dressing - it keeps well in the fridge",
            "Add grilled chicken or chickpeas for extra protein"
        ],
    },
    // recipe 4
    {
        title:"Classic Beef Burger",
        description:"Juicy homemade burger with all the fixings",
        wayRecipe:"Easy",
        typeRecipe:"American",
        imgRecipe:"./photes/recipe 4.avif",
        prepTime:15,
        cookTime:20,
        people:4,
        rateRecipe:4.6,
        reviews:421,
        ingredients: [
            "500g ground beef (80/20)",
            "4 burger buns",
            "4 slices cheddar cheese",
            "Lettuce leaves",
            "Tomato slices",
            "Red onion, sliced",
            "Pickles",
            "Burger sauce or condiments"
        ],
        instructions:[
            "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
            "Season patties generously with salt and pepper on both sides.",
            "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
            "Add cheese slices in the last minute of cooking and cover to melt.",
            "Toast burger buns lightly on the grill or in a pan.",
            "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce.",
        ],
        nutrition:{
            Calories:650,
            Carbohydrates:42,
            Fiber:2,
            Protein:38,
            Fat:35,
            Sodium:920
        },
        tips:[
            "Don't press down on burgers while cooking - keeps them juicy",
            "Make indent in center to prevent burger from puffing up",
            "Let patties rest for 2-3 minutes before serving",
            "Toast buns for better texture and flavor"
        ],
    },
    // recipe 5
    {
        title:"Beef Tacos",
        description:"Flavorful Mexican tacos with seasoned ground beef",
        wayRecipe:"Easy",
        typeRecipe:"American",
        imgRecipe:"./photes/recipe 5.avif",
        prepTime:15,
        cookTime:20,
        people:4,
        rateRecipe:4.6,
        reviews:278,
        ingredients: [
            "500g ground beef",
            "8 taco shells",
            "1 onion, diced",
            "2 tablespoons taco seasoning",
            "Shredded lettuce",
            "Diced tomatoes",
            "Shredded cheddar cheese",
            "Sour cream",
            "Salsa"
        ],
        instructions:[
            "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
            "Add diced onion and cook until softened, about 5 minutes.",
            "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
            "Warm taco shells according to package directions.",
            "Fill each shell with seasoned beef.",
            "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.",
        ],
        nutrition:{
            Calories:420,
            Carbohydrates:32,
            Fiber:4,
            Protein:26,
            Fat:20,
            Sodium:780
        },
        tips:[
            "Drain excess fat from beef for healthier tacos",
            "Warm shells in oven for better texture",
            "Prepare all toppings before cooking beef",
            "Use ground turkey for a lighter option"
        ],
    },
    // recipe 6
    {
        title:"Vegetable Curry",
        description:"Hearty vegetarian curry with coconut milk",
        wayRecipe:"Easy",
        typeRecipe:"Asian",
        imgRecipe:"./photes/recipe 6.avif",
        prepTime:20,
        cookTime:30,
        people:4,
        rateRecipe:4.6,
        reviews:289,
        ingredients: [
            "2 potatoes, cubed",
            "1 cauliflower, florets",
            "2 carrots, sliced",
            "1 can chickpeas",
            "400ml coconut milk",
            "3 tablespoons curry powder",
            "1 onion, diced",
            "3 cloves garlic, minced",
            "Fresh spinach"
        ],
        instructions:[
            "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
            "Add potatoes and carrots, cook for 5 minutes.",
            "Pour in coconut milk and 1 cup water. Bring to simmer.",
            "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
            "Stir in fresh spinach and cook until wilted.",
            "Serve hot over basmati rice or with naan bread.",
        ],
        nutrition:{
            Calories:380,
            Carbohydrates:48,
            Fiber:12,
            Protein:14,
            Fat:16,
            Sodium:480
        },
        tips:[
            "Add vegetables in order of cooking time needed",
            "Adjust curry powder amount to taste",
            "Use full-fat coconut milk for creamier curry",
            "Add protein like tofu or paneer if desired"
        ],
    },
    // recipe 7
    {
        title:"French Onion Soup",
        description:"Rich beef broth with caramelized onions and melted cheese",
        wayRecipe:"Intermediate",
        typeRecipe:"Mediterranean",
        imgRecipe:"./photes/recipe 7.avif",
        prepTime:15,
        cookTime:60,
        people:4,
        rateRecipe:4.7,
        reviews:267,
        ingredients: [
            "4 large onions, thinly sliced",
            "4 tablespoons butter",
            "1 liter beef broth",
            "1/2 cup white wine",
            "2 bay leaves",
            "Fresh thyme",
            "Baguette slices",
            "200g Gruyère cheese, grated"
        ],
        instructions:[
            "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
            "Add white wine and deglaze the pot, scraping up brown bits.",
            "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
            "Meanwhile, toast baguette slices until golden.",
            "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
            "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot.",
        ],
        nutrition:{
            Calories:380,
            Carbohydrates:36,
            Fiber:4,
            Protein:18,
            Fat:18,
            Sodium:980
        },
        tips:[
            "Patience is key - don't rush the onion caramelization",
            "Use good quality beef broth for best flavor",
            "Gruyère can be substituted with Swiss cheese",
            "AWatch carefully when broiling to avoid burning"
        ],
    },
    // recipe 8
    {
        title:"Thai Green Curry",
        description:"Vibrant and aromatic curry with vegetables and coconut milk",
        wayRecipe:"Intermediate",
        typeRecipe:"Asian",
        imgRecipe:"./photes/recipe 8.avif",
        prepTime:15,
        cookTime:25,
        people:4,
        rateRecipe:4.7,
        reviews:312,
        ingredients: [
            "2 tablespoons green curry paste",
            "400ml coconut milk",
            "300g chicken breast, sliced",
            "1 red bell pepper, sliced",
            "100g green beans",
            "1 eggplant, cubed",
            "2 tablespoons fish sauce",
            "1 tablespoon palm sugar",
            "Fresh Thai basil leaves"
        ],
        instructions:[
            "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
            "Add half the coconut milk and stir to combine with the curry paste.",
            "Add sliced chicken and cook until no longer pink, about 5 minutes.",
            "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
            "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
            "Stir in fresh Thai basil leaves. Serve hot with jasmine rice.",
        ],
        nutrition:{
            Calories:420,
            Carbohydrates:22,
            Fiber:5,
            Protein:26,
            Fat:26,
            Sodium:890
        },
        tips:[
            "Adjust spice level by using more or less curry paste",
            "Add vegetables in stages based on cooking time needed",
            "Fresh Thai basil is essential for authentic flavor",
            "Use full-fat coconut milk for richest, creamiest sauce"
        ],
    },
    // recipe 9
    {
        title:"Creamy Spaghetti Carbonara",
        description:"A classic Italian pasta dish with eggs, cheese, and pancetta",
        wayRecipe:"Easy",
        typeRecipe:"Italian",
        imgRecipe:"./photes/recipe 9.avif",
        prepTime:15,
        cookTime:20,
        people:4,
        rateRecipe:4.8,
        reviews:234,
        ingredients: [
            "400g spaghetti pasta",
            "200g pancetta or guanciale, diced",
            "4 large eggs",
            "100g Pecorino Romano cheese, grated",
            "50g Parmesan cheese, grated",
            "Freshly ground black pepper",
            "Salt for pasta water"
        ],
        instructions:[
            "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
            "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
            "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
            "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
            "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
            "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!",
        ],
        nutrition:{
            Calories:520,
            Carbohydrates:62,
            Fiber:3,
            Protein:28,
            Fat:18,
            Sodium:680
        },
        tips:[
            "Use room temperature eggs for a smoother sauce consistency",
            "Work quickly when mixing eggs with hot pasta to avoid scrambling",
            "Reserve extra pasta water - it's the secret to perfect creaminess",
            "Freshly grated cheese makes all the difference in flavor",
            "Never add cream - authentic carbonara is made with eggs only"
        ],
    },
    // recipe 10
    {
        title:"Chicken Stir-Fry",
        description:"Quick and healthy stir-fry with colorful vegetables",
        wayRecipe:"Easy",
        typeRecipe:"Asian",
        imgRecipe:"./photes/recipe 10.avif",
        prepTime:15,
        cookTime:15,
        people:4,
        rateRecipe:4.5,
        reviews:324,
        ingredients: [
            "500g chicken breast, sliced",
            "2 bell peppers, sliced",
            "1 broccoli head, florets",
            "2 carrots, julienned",
            "3 tablespoons soy sauce",
            "2 tablespoons oyster sauce",
            "1 tablespoon sesame oil",
            "2 cloves garlic, minced",
            "Fresh ginger, grated"
        ],
        instructions:[
            "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
            "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
            "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
            "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
            "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
            "Serve immediately over steamed rice or noodles.",
        ],
        nutrition:{
            Calories:320,
            Carbohydrates:18,
            Fiber:5,
            Protein:34,
            Fat:12,
            Sodium:840
        },
        tips:[
            "Cut all ingredients before starting to cook",
            "Keep heat high for authentic stir-fry texture",
            "Don't overcrowd the wok or vegetables will steam",
            "Add cashews or peanuts for extra crunch",
        ],
    },
    // recipe 11
    {
        title:"Lasagna Bolognese",
        description:"Layered Italian pasta with rich meat sauce and béchamel",
        wayRecipe:"Intermediate",
        typeRecipe:"Italian",
        imgRecipe:"./photes/recipe 11.avif",
        prepTime:30,
        cookTime:90,
        people:4,
        rateRecipe:4.9,
        reviews:478,
        ingredients: [
            "12 lasagna sheets",
            "500g ground beef",
            "400g canned tomatoes",
            "1 onion, diced",
            "2 carrots, diced",
            "500ml béchamel sauce",
            "200g mozzarella, grated",
            "100g parmesan cheese",
            "Fresh basil"
        ],
        instructions:[
            "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
            "Cook lasagna sheets according to package directions. Drain and set aside.",
            "Preheat oven to 180°C (350°F).",
            "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
            "Top final layer with béchamel, mozzarella, and parmesan cheese.",
            "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving.",
        ],
        nutrition:{
            Calories:680,
            Carbohydrates:58,
            Fiber:6,
            Protein:42,
            Fat:28,
            Sodium:920
        },
        tips:[
            "Make bolognese sauce a day ahead for better flavor",
            "Don't skip the resting time after baking",
            "Use fresh pasta sheets for best texture",
            "Freeze leftovers in individual portions",
        ],
    },

];

let currentIndex=0
function showRecipe(){

    let currentRecipe= recipes[currentIndex];
    
    titleRecipe.innerHTML=currentRecipe.title;
    desRecipe.innerHTML=currentRecipe.description;
    levelRecipe.innerHTML=currentRecipe.wayRecipe;
    countryRecipe.innerHTML=currentRecipe.typeRecipe;
    imgRecipe.src=currentRecipe.imgRecipe;
    prepTime.innerHTML=currentRecipe.prepTime + " min";
    cookTime.innerHTML=currentRecipe.cookTime + " min";
    people.innerHTML=currentRecipe.people + " people";
    rateRecipe.innerHTML=currentRecipe.rateRecipe;
    reviews.innerHTML=`(${currentRecipe.reviews} reviews)`;

    // ingredients
    listIngredient.innerHTML = "";
    for(let i=0;i<currentRecipe.ingredients.length;i++){
        let num =i+1;
        let ingredient =currentRecipe.ingredients[i];

        listIngredient.innerHTML +=`
        <li>
            <span class="ingredient-number numbering">${num}</span>  ${ingredient}
        </li>
        `
    }

    // instructions
    listInstructions.innerHTML = "";
    for(let i=0 ;i<currentRecipe.instructions.length;i++){
        let number=i+1;
        let instruction =currentRecipe.instructions[i];

        listInstructions.innerHTML +=`
        <li>
            <span class="instruction-number numbering">${number}</span> ${instruction}
        </li>
        `
    }

    // nutrition
    caloryRecipe.innerHTML=currentRecipe.nutrition.Calories +" cal";
    carbohydrateRecipe.innerHTML=currentRecipe.nutrition.Carbohydrates+" g"
    fiberRecipe.innerHTML=currentRecipe.nutrition.Fiber+" g"
    proteinRecipe.innerHTML=currentRecipe.nutrition.Protein+" g"
    fatRecipe.innerHTML=currentRecipe.nutrition.Fat +" g";
    sodiumRecipe.innerHTML=currentRecipe.nutrition.Sodium+" g";

    // tips
    tipsRecipe.innerHTML = "";
    for(let i=0 ;i<currentRecipe.tips.length;i++){
        let tip=currentRecipe.tips[i];
        tipsRecipe.innerHTML +=`
        <li>
            <span class="check-tips numbering"><i class="fa-solid fa-check"></i></span> ${tip}
        </li>
        `
    }

    // warning msg
    if(currentRecipe.cookTime + currentRecipe.prepTime <45){
        warningMsg.classList.add("d-none")
    }else{
        warningMsg.classList.remove("d-none")
    }

    currentIndex++;
    if(currentIndex >=recipes.length){
        currentIndex =0;
    }
}