
import natureImage from "../../assets/nature.jpg";
import mountImage from "../../assets/mount.png";
import wadiImage from "../../assets/wadi.jpeg";
import samaImage from "../../assets/sama.png";
import bitaImage from "../../assets/bita.jpg";
import sabeImage from "../../assets/sabe.jpg";
import imaImage from "../../assets/ima.jpg";

type NatureSpotsCardProps = {
  image: string;
  name: string;
  description: string;
}; 

 function NatureSpotsCard(props: NatureSpotsCardProps) {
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

export default function NatureSpots() {
  return (
 <main className="bg-[#fff0f6] min-h-screen p-6">
  
<section
className="relative h-[300px] overflow-hidden rounded-[35px] bg-cover bg-center flex items-center px-10 md:px-14 shadow-lg"  style={{ backgroundImage: `url(${natureImage})` }}>
<div className="absolute inset-0 bg-gradient-to-r from-[#263d32]/90 via-[#263d32]/60 to-transparent"></div>
  <div className="relative z-10 max-w-2xl text-white">
 <p className="text-sm uppercase tracking-[4px] text-[#d5e8c9] font-semibold mb-4"> Discover Nablus </p>

 <h1 className="text-4xl md:text-6xl font-bold tracking-wide"> Nature Spots </h1>

    <p className="mt-5 text-sm md:text-base leading-7 text-gray-100 max-w-xl"> Escape the busy streets and discover the beauty of nature.From breathtaking mountain views to peaceful springs and beautiful olive groves.</p>
</div>
</section>

  <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
  <NatureSpotsCard
  image={mountImage}
   name="Mount Gerizim "
  description= " Discover the beautiful natural landscapes of Mount Gerizim, with breathtaking panoramic views overlooking Nablus."/>

<NatureSpotsCard
  image={wadiImage}
   name="Wadi Al-Badan Springs "
  description= " Enjoy the refreshing natural springs, flowing water, and beautiful green landscapes of Wadi Al-Badan."/>
<NatureSpotsCard
  image={samaImage}
  name="Sama Nablus Park"
  description="Enjoy breathtaking panoramic views of Nablus, beautiful green spaces, and a relaxing atmosphere at Sama Nablus Park."/>

<NatureSpotsCard
  image={bitaImage}
  name="Jabal Al-Arma"
  description="Explore the beautiful mountain landscapes of Jabal Al-Arma, enjoy panoramic views, and experience the peaceful natural surroundings near Nablus."/>
<NatureSpotsCard
  image={sabeImage}
  name="Sebastia"
  description="Discover the beautiful landscapes of Sebastia, surrounded by olive groves, rolling hills, and rich historical scenery near Nablus."/>
 <NatureSpotsCard
  image={imaImage}
  name="Jamal Abdel Nasser Park"
  description="Enjoy a relaxing outdoor experience surrounded by green spaces, trees, and beautiful walking areas in Nablus."/>
</div>


    </main>
  );
}
 