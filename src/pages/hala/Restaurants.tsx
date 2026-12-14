import flafelImage from "../../assets/flafel.png";
import heroImage from "../../assets/restaurant-hero.png";
import knafehImage from "../../assets/knafeh.jpg";
//import mshImage from "../../assets/msh.png";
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
        className="w-full h-[220px] object-cover rounded-[20px]"
      />
      <h2 className="text-2xl font-bold text-[#5e2a56] mt-4"> {props.name} </h2>
      <p className="text-gray-600 mt-2"> {props.description} </p>
    </div>
  );
}

export default function Restaurants() {
  return (
    <main className="bg-[#fff0f6] min-h-screen p-6">
      <section
        className="h-[240px] rounded-[30px] bg-[#5e2a56] p-8 text-white bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <h1 className="text-4xl font-bold"> Restaurants</h1>
        <p className="mt-2 text-sm">
          {" "}
          From knafeh to family dinners, find where to eat. Authentic Nabulsi
          craftsmanship, sizzling grills,and centuries-old recipes passed down
          generations.{" "}
        </p>
      </section>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <RestaurantCard
          image={knafehImage}
          name="Al-Aqsa Sweets"
          description=" World-renowned for sizzling round-pan Knafeh Nabulsiyeh Khishneh served directly from the oven."
        />
        <RestaurantCard
          image={flafelImage}
          name="Al-Kookh Falafel"
          description="Enjoy delicious traditional Nabulsi falafel, freshly prepared with authentic local flavors."
        />
        <RestaurantCard
          // image={mshImage}
          name="Abu Saleha Al Arabi Restaurant"
          description="Enjoy authentic Arabic cuisine and delicious grilled meats, prepared with traditional flavors."
        />
        <RestaurantCard
          image={shamImage}
          name="Al Dimashqi Shawarma"
          description="Enjoy delicious authentic Damascene shawarma, freshly prepared with flavorful spices and fresh ingredients."
        />
        <RestaurantCard
          image={pizzaImage}
          name="Pizza Vegas"
          description="Enjoy delicious freshly baked pizzas with rich cheese, fresh toppings, and amazing flavors."
        />
        <RestaurantCard
          image={sirImage}
          name="Abusair Pastries"
          description="Discover delicious traditional Arabic sweets, freshly prepared with rich flavors and authentic recipes."
        />
      </div>
    </main>
  );
}
