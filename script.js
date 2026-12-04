const dishes = [
      { id: "chicken65", name: "Andhra Chicken 65", category: "non-veg", price: 320, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85", description: "Crispy, fiery chicken tossed with curry leaves, green chilli and spices." },
      { id: "chicken-dum-biryani", name: "Chicken Dum Biryani", category: "non-veg", price: 380, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=85", description: "Fragrant basmati rice and spiced chicken, slow-cooked dum-style with herbs." },
      { id: "gongura", name: "Gongura Mutton", category: "non-veg", price: 480, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=85", description: "Tender mutton slow-cooked in a tangy, spicy gongura leaf masala." },
      { id: "royyala", name: "Royyala Iguru", category: "non-veg", price: 440, image: "https://tse2.mm.bing.net/th/id/OIP.rtgCzhlgGQzmIU3Jhiya-wHaFj?r=0&pid=Api&h=220&P=0", description: "Andhra-style prawns simmered in a rich, chilli-forward coastal masala." },
      { id: "natukodi", name: "Natu Kodi Pulusu", category: "non-veg", price: 460, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=900&q=85", description: "Country chicken cooked low and slow in a bold Andhra chilli and tamarind gravy." },
      { id: "fishpulusu", name: "Andhra Chepala Pulusu", category: "non-veg", price: 420, image: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?auto=format&fit=crop&w=900&q=85", description: "Fish simmered in a tangy tamarind broth with coastal spices and curry leaves." },
      { id: "kodivepudu", name: "Kodi Vepudu", category: "non-veg", price: 340, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85", description: "Andhra-style chicken fry tossed with roasted spices, garlic and curry leaves." },
      { id: "mutton-dum-biryani", name: "Mutton Dum Biryani", category: "non-veg", price: 460, image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=900&q=85", description: "Tender mutton and aromatic basmati rice slow-cooked with fragrant spices." },
      { id: "andhra-chicken-curry", name: "Andhra Chicken Curry", category: "non-veg", price: 360, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=85", description: "Tender chicken simmered in a rich, home-style curry with roasted Andhra spices." },
      { id: "gongura-chicken", name: "Gongura Chicken", category: "non-veg", price: 390, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85", description: "A bold Andhra chicken curry balanced with the tangy flavor of gongura leaves." },
      { id: "andhra-fish-fry", name: "Andhra Fish Fry", category: "non-veg", price: 360, image: "https://tse3.mm.bing.net/th/id/OIP.KW-r9fT3IeYEg_2Wf439egHaE8?r=0&pid=Api&h=220&P=0", description: "Fresh fish coated in a peppery chilli masala and pan-fried until crisp." },
      { id: "guthivankaya", name: "Guthi Vankaya", category: "veg", price: 280, image: "https://tse1.mm.bing.net/th/id/OIP.pvV-jSFh_EBY9lb0ViuZ1gHaEL?r=0&pid=Api&h=220&P=0", description: "Baby brinjals stuffed with a fragrant peanut, sesame and spice paste." },
      { id: "paneer-65", name: "Paneer 65", category: "veg", price: 260, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=85", description: "Crisp paneer tossed with green chilli, curry leaves and a lively spice blend." },
      { id: "ulavacharu veg biryani", name: "Ulavacharu veg Biryani", category: "veg", price: 180, image: "https://tse3.mm.bing.net/th/id/OIP.zWXzW_5t0DzQRC3CaEDL2AHaE7?r=0&pid=Api&h=220&P=0", description: "Fragrant vegetable biryani layered with the earthy tang of Andhra horse gram broth." },
      { id: "ulavacharu-chicken-biryani", name: "Ulavacharu Chicken Biryani", category: "non-veg", price: 300, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=85", description: "Chicken biryani layered with aromatic rice and tangy ulavacharu horse gram broth." },
      { id: "pulihora", name: "Andhra Pulihora", category: "veg", price: 160, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85", description: "Tangy tamarind rice tempered with crunchy peanuts, chilli and curry leaves." },
      { id: "punugulu", name: "Punugulu", category: "veg", price: 140, image: "https://t3.ftcdn.net/jpg/15/76/53/62/360_F_1576536240_sgZ2FFwuHHh5I4If6ZgrNIfWT5Dd7Abu.jpg", description: "Golden, crunchy batter bites served with coconut and ginger chutneys." },
      { id: "tomato-pappu", name: "Andhra Tomato Pappu", category: "veg", price: 220, image: "https://tse1.mm.bing.net/th/id/OIP.1o_w8knsp_DJdRYpQlMxxAHaEK?r=0&pid=Api&h=220&P=0", description: "Comforting lentils simmered with tomato, garlic and a spicy Andhra tempering." },
      { id: "samosa", name: "Samosa", category: "veg", price: 120, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85", description: "Crispy pastry pockets filled with spiced potato, peas and aromatic herbs." },
      { id: "chicken-roll", name: "Chicken Roll", category: "non-veg", price: 120, image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=900&q=85", description: "Spiced chicken and vegetables wrapped in a soft paratha with creamy sauce." },
      { id: "veg-pizza", name: "Garden Veg Pizza", category: "veg", price: 280, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85", description: "A crisp pizza base topped with tomato sauce, melted cheese, capsicum, onion, and sweet corn." },
      { id: "chicken-pizza", name: "Spicy Chicken Pizza", category: "non-veg", price: 350, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=900&q=85", description: "A cheesy pizza topped with seasoned chicken, peppers, onion, and a lively chilli sauce." },
      { id: "veg-burger", name: "Crispy Veg Burger", category: "veg", price: 160, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85", description: "A crunchy vegetable patty with lettuce, tomato, and house sauce in a toasted bun." },
      { id: "chicken-burger", name: "Grilled Chicken Burger", category: "non-veg", price: 220, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=85", description: "A seasoned chicken patty with fresh lettuce, tomato, and creamy sauce in a toasted bun." },
      { id: "french-fries", name: "Crispy French Fries", category: "veg", price: 100, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85", description: "Golden potato fries, lightly salted and served hot with a dipping sauce." },
      { id: "garden-vegetable-pasta", name: "Garden Vegetable Pasta", category: "veg", price: 240, image: "https://images.pexels.com/photos/8156470/pexels-photo-8156470.jpeg?auto=compress&cs=tinysrgb&w=900", description: "Pasta tossed with seasonal vegetables in a rich tomato and herb sauce." },
      { id: "chicken-alfredo-pasta", name: "Chicken Alfredo Pasta", category: "non-veg", price: 290, image: "https://images.pexels.com/photos/13294544/pexels-photo-13294544.jpeg?auto=compress&cs=tinysrgb&w=900", description: "Creamy Alfredo pasta with tender chicken, parmesan, and a touch of herbs." },
      { id: "cheesy-garlic-bread", name: "Cheesy Garlic Bread", category: "veg", price: 140, image: "https://images.pexels.com/photos/13062441/pexels-photo-13062441.jpeg?auto=compress&cs=tinysrgb&w=900", description: "Toasted bread spread with garlic butter, herbs, and melted cheese." },
      { id: "crispy-chicken-nuggets", name: "Crispy Chicken Nuggets", category: "non-veg", price: 180, image: "https://images.pexels.com/photos/39853099/pexels-photo-39853099.jpeg?auto=compress&cs=tinysrgb&w=900", description: "Bite-sized chicken pieces coated in a crisp golden crumb, served with dip." },
      { id: "chocolate Brownie", name: "Chocolate Brownie", category: "dessert", price: 130, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85", description: "Rich, fudgy chocolate brownie with a soft center and crisp edges." },
      { id: "chocolate-cake", name: "Chocolate Cake", category: "dessert", price: 130, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85", description: "Moist chocolate cake frosted with a rich, smooth chocolate ganache." },
      { id: "belgian-chocolate-waffle", name: "Belgian Chocolate Waffle", category: "dessert", price: 190, image: "https://images.pexels.com/photos/7786846/pexels-photo-7786846.jpeg?auto=compress&cs=tinysrgb&w=900", description: "A golden Belgian waffle drizzled with chocolate sauce and finished with fresh berries." },
      { id: "gulab-jamun", name: "Gulab Jamun", category: "dessert", price: 110, image: "https://images.pexels.com/photos/7406887/pexels-photo-7406887.jpeg?auto=compress&cs=tinysrgb&w=900", description: "Soft milk-based dumplings soaked in warm cardamom sugar syrup." },
      { id: "rasgulla", name: "Rasgulla", category: "dessert", price: 120, image: "https://images.pexels.com/photos/35921862/pexels-photo-35921862.jpeg?auto=compress&cs=tinysrgb&w=900", description: "Light, spongy chenna balls served in delicate sugar syrup." },
      { id: "jalebi", name: "Jalebi", category: "dessert", price: 150, image: "https://images.pexels.com/photos/39852669/pexels-photo-39852669.jpeg?auto=compress&cs=tinysrgb&w=900", description: "Crisp, golden spirals soaked in fragrant sugar syrup." },
      { id: "matka-kulfi", name: "Matka Kulfi", category: "dessert", price: 140, image: "https://images.pexels.com/photos/29699512/pexels-photo-29699512.jpeg?auto=compress&cs=tinysrgb&w=900", description: "Slow-churned, creamy Indian kulfi served in an earthen pot." },
      { id: "shahi-tukda", name: "Shahi Tukda", category: "dessert", price: 160, image: "https://images.pexels.com/photos/20446398/pexels-photo-20446398.jpeg?auto=compress&cs=tinysrgb&w=900", description: "Golden fried bread layered with saffron rabri and crunchy nuts." },
      { id: "shawarma", name: "Chicken Shawarma", category: "non-veg", price: 120, image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=900&q=85", description: "Marinated chicken wrapped in flatbread with vegetables, garlic sauce and fries." },
      { id: "fried-chicken", name: "Andhra Fried Chicken", category: "non-veg", price: 260, image: "https://tse4.mm.bing.net/th/id/OIP.0t9vcRN20Q40N7_aRBFcrAHaEQ?r=0&pid=Api&h=220&P=0", description: "Chicken pieces marinated in chilli and spices, then deep-fried until crisp." },
      { id: "vennela-banana-milkshake", name: "Vanilla Banana Milkshake", category: "drink", price: 170, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=900&q=85", description: "Creamy banana milkshake blended with vanilla and chilled milk." },
      { id: "majjiga", name: "Spiced Majjiga", category: "drink", price: 70, image: "https://tse1.mm.bing.net/th/id/OIP.ADo1y5Dy_X-qbf7-gKen_AHaHa?r=0&pid=Api&h=220&P=0", description: "Chilled buttermilk blended with ginger, green chilli and fresh curry leaves." },
      { id: "mango-lassi", name: "Mango Lassi", category: "drink", price: 120, image: "https://tse3.mm.bing.net/th/id/OIP._A7Y7jPSZtDmftQ0iUF3TwHaFS?r=0&pid=Api&h=220&P=0", description: "A cool, creamy yoghurt drink blended with sweet mango." },
      { id: "nannari", name: "Nannari Sharbat", category: "drink", price: 90, image: "https://paattiskitchen.com/_astro/nannari-sarbath-recipe-hero.gEL7IB_C_Z1W4C7s.webp", description: "Refreshing Indian sarsaparilla syrup served over ice with a squeeze of lime." },
      { id: "rose-milk", name: "Rose Milk", category: "drink", price: 80, image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85", description: "Chilled milk flavored with rose syrup and served with ice." },
      { id: "tender-coconut", name: "Tender Coconut Water", category: "drink", price: 100, image: "https://tse4.mm.bing.net/th/id/OIP.5JsY3JVqXDq_1jWVPHomPwHaFj?r=0&pid=Api&h=220&P=0", description: "Naturally sweet, chilled coconut water served fresh." },
      { id: "Chocolate milk shake", name: "Chocolate Milk Shake", category: "drink", price: 130, image: "https://tse3.mm.bing.net/th/id/OIP.ALGo7gtTc3UH7Rd8kY-6EAHaFW?r=0&pid=Api&h=220&P=0", description: "Rich, creamy chocolate milk shake with a hint of vanilla." },
      { id: "masala-chai", name: "Masala Chai", category: "drink", price: 60, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=85", description: "A comforting cup of black tea simmered with milk, ginger and warming spices." },
      { id: "filter-coffee", name: "South Indian Filter Coffee", category: "drink", price: 75, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85", description: "Strong filter coffee blended with creamy milk and served piping hot." },
      { id: "veggie-meals", name: "Andhra Veg Meals", category: "veg", price: 220, image: "https://tse1.mm.bing.net/th/id/OIP.svnvvKnvEgNGAsHUaJe-DQAAAA?r=0&pid=Api&h=220&P=0", description: "A complete Andhra-style platter with rice, pappu, sambar, curry, chutney and curd." },
      { id: "gutthi-dondakaya", name: "Gutthi Dondakaya", category: "veg", price: 250, image: "https://tse2.mm.bing.net/th/id/OIP.aacDb7BbulEKPgC_iseB_wHaE8?r=0&pid=Api&h=220&P=0", description: "Tender ivy gourds stuffed with a spicy peanut and sesame masala." },
      { id: "bendakaya-fry", name: "Bendakaya Fry", category: "veg", price: 180, image: "https://tse4.mm.bing.net/th/id/OIP.Rz8KbX2wZXu65nFhYCEUCwHaEK?r=0&pid=Api&h=220&P=0", description: "Crispy fried okra tossed with onions, curry leaves and Andhra spices." },
      { id: "pesarattu", name: "Pesarattu", category: "veg", price: 150, image: "https://tse1.mm.bing.net/th/id/OIP.wHlG92tswJdlDHJpJGwB2QHaEb?r=0&pid=Api&h=220&P=0", description: "A golden green gram dosa served with ginger chutney and upma." },
      { id: "brinjal-curry", name: "Vankaya Pachi Pulusu", category: "veg", price: 210, image: "https://tse4.mm.bing.net/th/id/OIP.NEbKMbckh0MAk4oKfeu9PwHaE7?r=0&pid=Api&h=220&P=0", description: "Smoky brinjal cooked in a tangy raw tamarind and chilli broth." },
      { id: "chicken-masala", name: "Chicken Masala", category: "non-veg", price: 350, image: "https://tse4.mm.bing.net/th/id/OIP.k-YD-d7i5vwzRvXjLJupoQHaEJ?r=0&pid=Api&h=220&P=0", description: "Chicken in a rich onion-tomato gravy finished with curry leaves and spices." },
      { id: "pepper-chicken", name: "Andhra Pepper Chicken", category: "non-veg", price: 340, image: "https://tse2.mm.bing.net/th/id/OIP.0Po_z4J9qFAJrfr71sZJcwHaEc?r=0&pid=Api&h=220&P=0", description: "Tender chicken stir-fried with crushed black pepper, garlic and curry leaves." },
      { id: "prawn-fry", name: "Prawns Fry", category: "non-veg", price: 430, image: "https://tse1.mm.bing.net/th/id/OIP.q9sQ0X419YDV7svLzVZEBwHaD4?r=0&pid=Api&h=220&P=0", description: "Crispy prawns coated in a bold chilli and coriander masala." },
      { id: "mutton-fry", name: "Mutton Fry", category: "non-veg", price: 470, image: "https://mearogyam.com/wp-content/uploads/2023/05/Spiecial-Mutton-Fry-Recipe-In-Telugu.webp", description: "Slow-cooked mutton tossed with roasted spices and fried onions." },
      { id: "chicken-pulao", name: "Chicken Pulao", category: "non-veg", price: 300, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=85", description: "Fragrant basmati rice cooked with chicken, herbs and mild whole spices." },
      { id: "chicken-tikka", name: "Andhra Chicken Tikka", category: "non-veg", price: 330, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=85", description: "Char-grilled chicken marinated with yoghurt, chilli and roasted spices." },
      { id: "chicken-lollipop", name: "Chicken Lollipop", category: "non-veg", price: 310, image: "https://tse2.mm.bing.net/th/id/OIP.3r98TYVTpVecqZg2UXnFlgHaE8?r=0&pid=Api&h=220&P=0", description: "Crispy chicken drumettes coated in a spicy Andhra chilli glaze." },
      { id: "chicken-sukka", name: "Chicken Sukka", category: "non-veg", price: 360, image: "https://tse2.mm.bing.net/th/id/OIP.OjHF0KbFvpcSb2Td32frEQHaHa?r=0&pid=Api&h=220&P=0", description: "Dry chicken roast with coconut, fennel, chilli and curry leaves." },
      { id: "mutton-chops", name: "Mutton Chops", category: "non-veg", price: 490, image: "https://tse3.mm.bing.net/th/id/OIP.0T3wOunzlpnkEWs-x_tziwHaHa?r=0&pid=Api&h=220&P=0", description: "Tender mutton chops cooked with onion, pepper and Andhra spices." },
      { id: "mutton-keema", name: "Mutton Keema", category: "non-veg", price: 390, image: "https://tse4.mm.bing.net/th/id/OIP.lRej3VT7ZrC80y0TateUJAHaE8?r=0&pid=Api&h=220&P=0", description: "Minced mutton cooked with peas, tomato and aromatic spices." },
      { id: "mutton-pulao", name: "Mutton Pulao", category: "non-veg", price: 440, image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=900&q=85", description: "Mild aromatic rice cooked with tender mutton and whole spices." },
      { id: "beef-fry", name: "Beef Fry", category: "non-veg", price: 350, image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85", description: "Beef slow-fried with chilli, black pepper, coconut and curry leaves." },
      { id: "beef-curry", name: "Beef Curry", category: "non-veg", price: 380, image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=900&q=85", description: "Tender beef simmered in a spicy onion-tomato Andhra gravy." },
      { id: "pork-curry", name: "Andhra Pork Curry", category: "non-veg", price: 400, image: "https://images.unsplash.com/photo-1547928576-b822bc410bdf?auto=format&fit=crop&w=900&q=85", description: "Pork cooked with chilli, tamarind, ginger and garlic." },
      { id: "pork-vindaloo", name: "Pork Vindaloo", category: "non-veg", price: 420, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=85", description: "Spicy pork curry with vinegar, red chilli and warm spices." },
      { id: "duck-curry", name: "Duck Curry", category: "non-veg", price: 520, image: "https://as1.ftcdn.net/jpg/09/73/08/84/1000_F_973088488_mNDsdBSQpgxn1c5nSJlpO9qs7lxRuebm.jpg", description: "Duck cooked low and slow in a rich chilli and coconut masala." },
      { id: "fish-curry", name: "Nellore Fish Curry", category: "non-veg", price: 410, image: "https://tse4.mm.bing.net/th/id/OIP.jOMn0d9UbgMCPS6rtw4cCAHaEK?r=0&pid=Api&h=220&P=0", description: "Fresh fish simmered in tangy tamarind gravy with red chilli." },
      { id: "fish-fry", name: "Crispy Fish Fry", category: "non-veg", price: 370, image: "https://tse2.mm.bing.net/th/id/OIP.thbyi4ElStPfwouvvZB2sgHaE8?r=0&pid=Api&h=220&P=0", description: "Fish fillet marinated in spices and shallow-fried until crisp." },
      { id: "prawn-biryani", name: "Prawn Biryani", category: "non-veg", price: 480, image: "https://tse2.mm.bing.net/th/id/OIP.c_muzaEDdrZRBOrzWRlRwQHaEK?r=0&pid=Api&h=220&P=0", description: "Basmati rice layered with prawns, saffron, herbs and Andhra spices." },
      { id: "prawn-curry", name: "Prawn Masala", category: "non-veg", price: 440, image: "https://tse4.mm.bing.net/th/id/OIP.XsdoMC--bamQbnXzV8jwegHaEK?r=0&pid=Api&h=220&P=0", description: "Prawns cooked in a creamy tomato, onion and chilli masala." },
      { id: "crab-curry", name: "Crab Masala", category: "non-veg", price: 520, image: "https://s3-ap-southeast-1.amazonaws.com/img.tasteofcity.com/tasteimages/201702/image_original/295FABDC4379C96C_crab_masala.jpg", description: "Crab pieces cooked in a spicy coastal onion-tomato gravy." },
      { id: "squid-fry", name: "Squid Fry", category: "non-veg", price: 390, image: "https://1.bp.blogspot.com/-90-_JH2FKmw/VolczvyDAoI/AAAAAAAAVg4/1Z4z7UvnG7U/s1600/Squid%2BMasala%2BFry%2B%25283%2529%2B-%2B1.jpg", description: "Tender squid stir-fried with chilli, garlic and curry leaves." },
      { id: "lobster-fry", name: "Lobster Fry", category: "non-veg", price: 690, image: "https://tse4.mm.bing.net/th/id/OIP.wJQogRie0wgI0IDDOkL6nwHaHa?r=0&pid=Api&h=220&P=0", description: "Lobster tossed in a fiery chilli masala and finished with lemon." },
      { id: "egg-curry", name: "Andhra Egg Curry", category: "non-veg", price: 220, image: "https://tse2.mm.bing.net/th/id/OIP.nLNKPixg7GNIj0BeBnQpGwHaEK?r=0&pid=Api&h=220&P=0", description: "Boiled eggs in a spicy onion-tomato gravy with curry leaves." },
      { id: "egg-bhurji", name: "Egg Bhurji", category: "non-veg", price: 180, image: "https://tse4.mm.bing.net/th/id/OIP.Ui8FCukHcuVYBGeEvrdzSgHaE8?r=0&pid=Api&h=220&P=0", description: "Scrambled eggs cooked with tomato, onion, green chilli and coriander." },
      { id: "egg-pulao", name: "Egg Pulao", category: "non-veg", price: 240, image: "https://vismaifood.com/storage/app/uploads/public/604/c4c/d51/604c4cd512c3a789226977.jpg", description: "Fragrant rice cooked with boiled eggs, herbs and mild spices." },
      { id: "chicken-kabab", name: "Chicken Seekh Kebab", category: "non-veg", price: 320, image: "https://tse2.mm.bing.net/th/id/OIP.CphmmAurWZJ8a1BEnhJSugHaEK?r=0&pid=Api&h=220&P=0", description: "Minced chicken shaped around skewers and cooked over a smoky flame." },
      { id: "chicken-shawarma", name: "Chicken Shawarma", category: "non-veg", price: 180, image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=900&q=85", description: "Spiced chicken wrapped with vegetables and garlic sauce." },
      { id: "turkey-fry", name: "Turkey Fry", category: "non-veg", price: 430, image: "https://tse1.mm.bing.net/th/id/OIP.l_2dSZ-56OgRaBdITbtPYgHaE6?r=0&pid=Api&h=220&P=0", description: "Turkey pieces roasted with Andhra spices and crisp onions." }
    ];

    dishes.forEach(function (dish) {
      dish.originalPrice = dish.price;
      dish.price = QualitySpiceSession.getDiscountedPrice(dish.originalPrice);
    });

    const cart = new Map();
    const site = document.getElementById("site");
    const welcomeText = document.getElementById("welcomeText");
    const menuSearch = document.getElementById("menuSearch");
    const menuGrid = document.getElementById("menuGrid");
    const cartCount = document.getElementById("cartCount");
    const categoryButtons = document.querySelectorAll(".category-button");
    const menuSort = document.getElementById("menuSort");
    const menuResultCount = document.getElementById("menuResultCount");
    const savedFilter = document.getElementById("savedFilter");
    const toast = document.getElementById("toast");
    let activeCategory = "all";
    let searchTerm = "";
    let sortBy = "featured";
    let showSavedOnly = false;
    let toastTimer;
    const favorites = new Set();
    let selectedDishId = null;

    const appSession = QualitySpiceSession.read();
    if (!appSession || !appSession.name) {
      window.location.replace("login.html");
    } else {
      welcomeText.textContent = "Welcome, " + appSession.name;
      (appSession.favorites || []).forEach(function (id) { favorites.add(id); });
      appSession.cart.forEach(function (item) {
        cart.set(item.id, item.quantity);
      });
      site.hidden = false;
    }

    function formatPrice(amount) {
      return "₹" + amount.toLocaleString("en-IN");
    }

    function getPreparation(dish) {
      const preparations = {
        "chocolate Brownie": "Chocolate batter is mixed, baked until set with a fudgy center, then cut into portions.",
        "chocolate-cake": "Chocolate cake layers are baked, cooled, and covered with smooth chocolate ganache.",
        "belgian-chocolate-waffle": "A light waffle batter is cooked in a hot waffle iron until crisp outside and fluffy inside, then topped with chocolate sauce and berries.",
        "garden-vegetable-pasta": "Pasta is boiled until just tender, then tossed with sauteed vegetables, tomato sauce, and herbs.",
        "chicken-alfredo-pasta": "Pasta is boiled until just tender, then coated in a creamy parmesan sauce with sauteed chicken.",
        "cheesy-garlic-bread": "Bread is spread with garlic butter, herbs, and cheese, then toasted until the edges are crisp and the cheese melts.",
        "crispy-chicken-nuggets": "Bite-sized chicken pieces are seasoned, coated in breadcrumbs, and fried or baked until golden and cooked through.",
        "gulab-jamun": "Milk-dough balls are gently fried until golden, then soaked in warm cardamom sugar syrup.",
        "rasgulla": "Fresh chenna is kneaded into soft balls and simmered in light sugar syrup until spongy.",
        "jalebi": "Fermented batter is piped into hot oil in spirals, fried crisp, and dipped in sugar syrup.",
        "matka-kulfi": "Sweetened milk is slowly reduced with cardamom, chilled in a clay pot, and set until creamy.",
        "shahi-tukda": "Bread slices are toasted until golden and served with thickened saffron milk and nuts.",
        "vennela-banana-milkshake": "Banana, vanilla, and chilled milk are blended until smooth and creamy.",
        "mango-lassi": "Yoghurt and mango are blended with a little sweetness, then served chilled.",
        "rose-milk": "Chilled milk is stirred with rose syrup and served over ice.",
        "nannari": "Nannari syrup is mixed with chilled water, lime, and ice.",
        "majjiga": "Yoghurt is whisked with water, ginger, green chilli, and herbs, then served chilled.",
        "tender-coconut": "Fresh tender coconut water is chilled and served straight from the coconut.",
        "Chocolate milk shake": "Milk, chocolate, and ice cream are blended until thick and frothy.",
        "masala-chai": "Tea is simmered with milk, ginger, and warming spices, then strained.",
        "filter-coffee": "Strong coffee decoction is brewed and mixed with hot milk.",
        "chicken65": "Chicken is marinated with chilli, ginger, garlic, and spices, fried until crisp, then tossed with curry leaves.",
        "chicken-dum-biryani": "Marinated chicken and partially cooked basmati rice are layered with herbs and gently finished on dum.",
        "mutton-dum-biryani": "Spiced mutton is layered with fragrant rice, herbs, and fried onions, then slow-cooked on dum.",
        "ulavacharu veg biryani": "Vegetables and rice are layered with ulavacharu and spices, then gently cooked until the flavours combine.",
        "ulavacharu-chicken-biryani": "Spiced chicken and rice are layered with ulavacharu and herbs, then slowly finished on dum.",
        "prawn-biryani": "Seasoned prawns are layered with aromatic basmati rice and herbs, then gently cooked together.",
        "chicken-pulao": "Chicken and basmati rice are simmered together with whole spices and herbs in one pot.",
        "mutton-pulao": "Tender mutton and rice are gently simmered with whole spices until aromatic.",
        "egg-pulao": "Boiled eggs and basmati rice are cooked together with herbs and mild whole spices.",
        "pulihora": "Cooked rice is folded through a tangy tamarind sauce with a mustard, chilli, and peanut tempering.",
        "punugulu": "A fermented lentil batter is spooned into hot oil and fried until crisp and golden.",
        "tomato-pappu": "Lentils and tomatoes are simmered until soft, then finished with a garlic and chilli tempering.",
        "samosa": "Spiced potato filling is wrapped in pastry and fried until crisp and golden.",
        "pesarattu": "Soaked green gram is ground into batter, spread thin on a hot griddle, and cooked until crisp at the edges.",
        "veggie-meals": "Rice and individual vegetable, lentil, and side dishes are cooked separately and served together as a platter."
      };
      if (preparations[dish.id]) return preparations[dish.id];

      const name = dish.name.toLowerCase();
      if (name.includes("pizza")) {
        const topping = dish.category === "veg" ? "vegetables" : "seasoned chicken";
        return "A pizza base is spread with tomato sauce, topped with " + topping + " and cheese, then baked until the crust is crisp and the cheese melts.";
      }
      if (name.includes("burger")) {
        const patty = dish.category === "veg" ? "vegetable patty" : "chicken patty";
        return "The " + patty + " is cooked until golden and placed in a toasted bun with fresh vegetables and sauce.";
      }
      if (name.includes("fries")) {
        return "Potatoes are cut into strips, fried until golden and crisp, lightly salted, and served hot.";
      }
      if (name.includes("tikka") || name.includes("kebab")) {
        return "The seasoned mixture is shaped or skewered, then grilled until browned and cooked through.";
      }
      if (name.includes("biryani")) {
        return "Spiced ingredients and partially cooked basmati rice are layered with herbs, then slowly finished together on dum.";
      }
      if (name.includes("pulusu")) {
        return "The main ingredient is gently simmered in a tangy tamarind gravy with chilli, spices, and curry leaves.";
      }
      if (name.includes("fry") || name.includes("vepudu") || name.includes("sukka") || name.includes("65")) {
        return "The main ingredient is seasoned with Andhra spices, then pan-fried or roasted with garlic and curry leaves.";
      }
      if (name.includes("curry") || name.includes("masala") || name.includes("iguru") || name.includes("chops")) {
        return "Onion, aromatics, and spices are cooked into a masala; the main ingredient is added and simmered until tender.";
      }
      if (name.includes("pappu")) {
        return "Lentils are simmered until soft, then seasoned with a hot tempering of spices and aromatics.";
      }
      if (dish.category === "dessert") {
        return "The sweet is prepared with its main ingredients, gently cooked or baked, then finished with its traditional garnish.";
      }
      if (dish.category === "drink") {
        return "The ingredients are blended or stirred together, chilled, and served fresh.";
      }
      return "The ingredients are seasoned with Andhra spices and cooked until tender, then finished with a fragrant tempering.";
    }

    function renderMenu() {
      const query = searchTerm.trim().toLowerCase();
      let visibleDishes = dishes.filter(function (dish) {
        const matchesCategory = activeCategory === "all" ||
          dish.category.toLowerCase() === activeCategory;
        const searchableText = (dish.name + " " + dish.description + " " + dish.category).toLowerCase();
        const matchesSaved = !showSavedOnly || favorites.has(dish.id);
        return matchesCategory && searchableText.includes(query) && matchesSaved;
      });
      if (sortBy === "price-low") visibleDishes.sort(function (a, b) { return a.price - b.price; });
      if (sortBy === "price-high") visibleDishes.sort(function (a, b) { return b.price - a.price; });
      if (sortBy === "name") visibleDishes.sort(function (a, b) { return a.name.localeCompare(b.name); });
      menuResultCount.textContent = visibleDishes.length +
        (visibleDishes.length === 1 ? " dish" : " dishes");
      if (visibleDishes.length === 0) {
        const message = showSavedOnly && favorites.size === 0
          ? "Your saved dishes will show up here. Tap the heart on anything you love."
          : "No dishes match those filters. Try another category or search.";
        menuGrid.innerHTML = '<div class="menu-empty"><span aria-hidden="true">⌕</span><p>' + message + '</p></div>';
        return;
      }
      menuGrid.innerHTML = visibleDishes.map(function (dish) {
        const saved = favorites.has(dish.id);
        const quantity = cart.get(dish.id) || 0;
        const dietaryLabel = dish.category === "veg" ? "Vegetarian" :
          dish.category === "non-veg" ? "Non-vegetarian" : dish.category;
        return '<article class="dish" data-dish="' + dish.id + '">' +
          '<div class="dish-media">' +
          '<button class="dish-image-button" type="button" data-details="' + dish.id + '" aria-label="View details for ' + dish.name + '">' +
          '<img class="dish-art" src="' + dish.image + '" alt="' + dish.name + '" loading="lazy" width="640" height="420" onerror="this.onerror=null;this.classList.add(\'image-unavailable\');this.alt=\'Image unavailable\';this.src=\'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 640 420%22%3E%3Crect width=%22640%22 height=%22420%22 fill=%22%23f3eee8%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-size=%2228%22 fill=%22%236a625a%22%3EImage%20unavailable%3C/text%3E%3C/svg%3E\'"></button>' +
          '<span class="dish-discount-badge">' + QualitySpiceSession.discountPercent + '% OFF</span>' +
          '<button class="favorite-button' + (saved ? ' is-saved' : '') + '" type="button" data-favorite="' + dish.id + '" aria-label="' + (saved ? 'Remove ' + dish.name + ' from saved dishes' : 'Save ' + dish.name) + '" aria-pressed="' + saved + '"><span aria-hidden="true">' + (saved ? '♥' : '♡') + '</span></button>' +
          '</div><div class="dish-info"><div class="dish-meta"><span class="dietary-mark ' + (dish.category === "veg" ? "is-veg" : dish.category === "non-veg" ? "is-non-veg" : "is-other") + '" aria-hidden="true"></span>' + dietaryLabel + '</div>' +
          '<div class="dish-title-row"><h3><button class="dish-details-button" type="button" data-details="' + dish.id + '">' + dish.name + '</button></h3><span class="dish-pricing"><span class="price">' + formatPrice(dish.price) + '</span><del class="original-price">' + formatPrice(dish.originalPrice) + '</del></span></div>' +
          '<p class="dish-description">' + dish.description + '</p>' +
          '<div class="dish-actions">' +
          '<button class="add-button" type="button" data-add="' + dish.id + '" aria-label="' + (quantity ? "Add another " : "Add ") + dish.name + ' to cart">ADD TO CART</button>' +
          '<button class="place-order-button" type="button" data-order="' + dish.id + '" aria-label="Place order for ' + dish.name + '">PLACE ORDER</button>' +
          '</div></div></article>';
      }).join("");
    }

    categoryButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        activeCategory = button.dataset.category;
        categoryButtons.forEach(function (categoryButton) {
          categoryButton.setAttribute("aria-pressed", categoryButton === button ? "true" : "false");
        });
        renderMenu();
      });
    });

    menuSearch.addEventListener("input", function () {
      searchTerm = menuSearch.value;
      renderMenu();
    });

    menuSort.addEventListener("change", function () {
      sortBy = menuSort.value;
      renderMenu();
    });

    savedFilter.addEventListener("click", function () {
      showSavedOnly = !showSavedOnly;
      savedFilter.setAttribute("aria-pressed", String(showSavedOnly));
      renderMenu();
    });

    function showToast(message) {
      toast.textContent = message;
      toast.hidden = false;
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(function () { toast.hidden = true; }, 2800);
    }

    function saveFavorites() {
      if (appSession) QualitySpiceSession.setFavorites(Array.from(favorites));
    }

    function renderCart() {
      let totalItems = 0;
      cart.forEach(function (quantity) {
        totalItems += quantity;
      });
      cartCount.textContent = totalItems;
      const items = Array.from(cart.entries()).map(function (entry) {
        const dish = dishes.find(function (item) { return item.id === entry[0]; });
        if (!dish) throw new Error("Cannot save an unknown menu item: " + entry[0]);
        return {
          id: dish.id,
          name: dish.name,
          price: dish.price,
          originalPrice: dish.originalPrice,
          quantity: entry[1],
          image: dish.image
        };
      });
      if (appSession) QualitySpiceSession.setCart(items);
    }

    function startOrder(dish, destination) {
      if (!dish) throw new Error("Choose a menu item before starting an order.");
      cart.set(dish.id, (cart.get(dish.id) || 0) + 1);
      renderCart();
      window.location.href = destination;
    }

    let dishDialogScrollY = 0;

    menuGrid.addEventListener("click", function (event) {
      const favoriteButton = event.target.closest("[data-favorite]");
      if (favoriteButton) {
        const id = favoriteButton.dataset.favorite;
        if (favorites.has(id)) favorites.delete(id);
        else favorites.add(id);
        saveFavorites();
        renderMenu();
        showToast(favorites.has(id) ? "Saved to your favourites." : "Removed from your favourites.");
        return;
      }

      const detailsButton = event.target.closest("[data-details]");
      if (detailsButton) {
        const dish = dishes.find(function (item) { return item.id === detailsButton.dataset.details; });
        if (!dish) throw new Error("Cannot show details for an unknown menu item: " + detailsButton.dataset.details);

        selectedDishId = dish.id;
        const dishDialog = document.getElementById("dishDialog");
        const dialogImage = document.getElementById("dishDialogImage");
        dialogImage.src = dish.image;
        dialogImage.alt = dish.name;
        dialogImage.onerror = function () {
          dialogImage.onerror = null;
          dialogImage.classList.add("image-unavailable");
          dialogImage.alt = "Image unavailable for " + dish.name;
          dialogImage.src = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 640 360%22%3E%3Crect width=%22640%22 height=%22360%22 fill=%22%23eee0cc%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-size=%2228%22 fill=%22%23843127%22%3E" + encodeURIComponent(dish.name) + "%3C/text%3E%3C/svg%3E";
        };
        dialogImage.classList.remove("image-unavailable");
        document.getElementById("dishDialogCategory").textContent = dish.category.replace("-", " ");
        document.getElementById("dishDialogTitle").textContent = dish.name;
        const dialogPrice = document.getElementById("dishDialogPrice");
        const currentPrice = document.createElement("strong");
        currentPrice.textContent = formatPrice(dish.price);
        const originalPrice = document.createElement("del");
        originalPrice.className = "original-price";
        originalPrice.textContent = formatPrice(dish.originalPrice);
        const discount = document.createElement("span");
        discount.className = "discount-caption";
        discount.textContent = QualitySpiceSession.discountPercent + "% off";
        dialogPrice.replaceChildren(currentPrice, originalPrice, discount);
        document.getElementById("dishDialogDescription").textContent = dish.description;
        document.getElementById("dishDialogPreparation").textContent = getPreparation(dish);
        dishDialogScrollY = window.scrollY;
        document.documentElement.classList.add("dish-dialog-open");
        dishDialog.showModal();
        window.requestAnimationFrame(function () {
          window.scrollTo(0, dishDialogScrollY);
        });
        return;
      }

      const button = event.target.closest("[data-add]");
      if (button) {
        const dish = dishes.find(function (item) { return item.id === button.dataset.add; });
        if (!dish) throw new Error("Cannot add an unknown menu item: " + button.dataset.add);
        cart.set(dish.id, (cart.get(dish.id) || 0) + 1);
        renderCart();
        renderMenu();
        showToast(dish.name + " added to your cart.");
        return;
      }

      const orderButton = event.target.closest("[data-order]");
      if (orderButton) {
        const dish = dishes.find(function (item) { return item.id === orderButton.dataset.order; });
        startOrder(dish, "payment.html");
      }
    });

    const dishDetailsDialog = document.getElementById("dishDialog");
    document.getElementById("closeDishDialog").addEventListener("click", function () {
      dishDetailsDialog.close();
    });

    dishDetailsDialog.addEventListener("close", function () {
      document.documentElement.classList.remove("dish-dialog-open");
      window.scrollTo(0, dishDialogScrollY);
    });

    dishDetailsDialog.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        dishDetailsDialog.close();
      }
    });

    dishDetailsDialog.addEventListener("click", function (event) {
      if (event.target === dishDetailsDialog) dishDetailsDialog.close();
    });

    document.getElementById("placeDishOrder").addEventListener("click", function () {
      const dish = dishes.find(function (item) { return item.id === selectedDishId; });
      if (!dish) throw new Error("Choose a menu item before starting an order.");
      dishDetailsDialog.close();
      startOrder(dish, "payment.html");
    });

    document.getElementById("signOut").addEventListener("click", function () {
      QualitySpiceSession.signOut();
      window.location.replace("login.html");
    });

    renderMenu();
    renderCart();