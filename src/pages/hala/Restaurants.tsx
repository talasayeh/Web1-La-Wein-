
import flafelImage from "../../assets/flafel.png";
import heroImage from "../../assets/restaurant-hero.png";
import knafehImage from "../../assets/knafeh.jpg";
import mshImage from "../../assets/msh.png";
import shamImage from "../../assets/sham.png";
import pizzaImage from "../../assets/pizza.png";
import sirImage from "../../assets/sir.png";

type RestaurantCardProps = {
  image: string;
  name: string;
  description: string;
}; 

 function RestaurantCard(props: RestaurantCardProps) {
  return (
 <div className="bg-white rounded-[30px] p-5 shadow-md">
  <img
    src={props.image}
    alt={props.name}
    className="w-full h-[220px] object-cover rounded-[20px]"/>
  <h2 className="text-2xl font-bold text-[#5e2a56] mt-4"> {props.name} </h2>
   <p className="text-gray-600 mt-2"> {props.description} </p>
    </div>
  );
}

export default function Restaurants() {
  return (
 <main className="bg-[#fff0f6] min-h-screen p-6">
  <section
className="relative h-[300px] overflow-hidden rounded-[35px] bg-cover bg-center flex items-center px-10 md:px-14 shadow-lg"  style={{ backgroundImage: `url(${heroImage})` }}>
<div className="absolute inset-0 bg-gradient-to-r from-[#5e2a56]/90 via-[#5e2a56]/60 to-transparent"></div>
  <div className="relative z-10 max-w-2xl text-white">
 <p className="text-sm uppercase tracking-[4px] text-[#f5dce9] font-semibold mb-4"> Discover Nablus </p>

 <h1 className="text-4xl md:text-6xl font-bold tracking-wide"> Restaurants
 </h1>

    <p className="mt-5 text-sm md:text-base leading-7 text-gray-100 max-w-xl"> From knafeh to family dinners, find where to eat. Authentic Nabulsi craftsmanship, sizzling grills,and centuries-old recipes passed down generations. </p>
</div>
</section>

  <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
  <RestaurantCard 
  image={knafehImage}
   name="Al-Aqsa Sweets"
  description= " World-renowned for sizzling round-pan Knafeh Nabulsiyeh Khishneh served directly from the oven." />
  <RestaurantCard
  image={flafelImage}
  name="Al-Kookh Falafel"
  description="Enjoy delicious traditional Nabulsi falafel, freshly prepared with authentic local flavors."/>
  <RestaurantCard
  image={mshImage}
  name="Abu Saleha Al Arabi Restaurant"
  description="Enjoy authentic Arabic cuisine and delicious grilled meats, prepared with traditional flavors."/>
<RestaurantCard
  image={shamImage}
  name="Al Dimashqi Shawarma"
  description="Enjoy delicious authentic Damascene shawarma, freshly prepared with flavorful spices and fresh ingredients."/>
<RestaurantCard
  image={pizzaImage}
  name="Pizza Vegas"
  description="Enjoy delicious freshly baked pizzas with rich cheese, fresh toppings, and amazing flavors."/>
  <RestaurantCard
  image={sirImage}
  name="Abusair Pastries"
  description="Discover delicious traditional Arabic sweets, freshly prepared with rich flavors and authentic recipes."/>
  </div>
    </main>
  );
}
 
