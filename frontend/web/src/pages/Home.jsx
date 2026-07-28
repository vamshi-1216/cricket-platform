import Background from "../components/background/Background";
import Navbar from "../components/navbar/Navbar";
import Hero from "../components/hero/Hero";

export default function Home(){

return(

<div className="relative min-h-screen overflow-hidden">

<Background/>

<Navbar/>

<Hero/>

</div>

);

}