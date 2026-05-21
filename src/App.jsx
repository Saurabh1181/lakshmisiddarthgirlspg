import "./App.css";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import GetStarted from "./components/GetStarted/GetStarted";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Residencies from "./components/Residencies/Residencies";
import Value from "./components/Value/Value";
import Amenities from "./components/Amenities/Amenities";
import FoodKitchen from "./components/FoodKitchen/FoodKitchen";
import OtherCharges from "./components/OtherCharges/OtherCharges";
import HouseRules from "./components/HouseRules/HouseRules";
import LocationMap from "./components/LocationMap/LocationMap";

function App() {
  return (
    <div className="App">
      <div>
        {/* making the whitish effect, to make this effect betweem the navbar and hero section, i have to keep this 2 sections inside the same div, then only we will b able to put the effect  */}
         
        <div className="white-gradient" />
        <Header />
        <Hero />
      </div>
      
      <Residencies />
      <Value />
      <Amenities />
      <FoodKitchen />
      <OtherCharges />
      <HouseRules />
      <Contact />
      <LocationMap />
      <GetStarted />
      {/* <Element name="residencies">
        <Residencies />
      </Element>
      <Element name="value">
        <Value />
      </Element>
      <Element name="contact">
        <Contact />
      </Element>
      <Element name="get-started">
        <GetStarted />
      </Element> */}
      <Footer/>
    </div>
  );
}

export default App;
