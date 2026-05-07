

import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Home from "./Routes/Home";
import About from "./Routes/About";
import Services from "./Routes/Services";
import Contact from "./Routes/Contact";
import Profile from "./Routes/Profile";
import Webdev from "./Routes/Webdev";
import AppDev from "./Routes/AppDev";
import "./App.css";
import "./index.css";
import UserDetails from "./UserDetails";

const display = false;
export default function App() {
  return (
    <div>
      {display &&
      (<div> <UseReducer />
      {/* <FormProvider>
        <FormComponent />
      </FormProvider> */}
      // {/* <ImageUploadCard /> */}
      // {/* <Fetchuser /> */}
      // {/* <Newregform /> */}
      // {/* <Regform /> */}
      // {/* <ConditionalReandering/>
      // <UseStateHook /> */}
      // {/* <Header />
      // <Aboutme />
      // <Skill />
      // <Footer /> */}
        </div>)}
      
      <BrowserRouter>
      <div className="Menubar">
        <Link className="Menu" to={"/Home"}>Home</Link>
        <Link className="Menu" to={"/About"}>About</Link>
        <Link className="Menu" to={"/Services"}>Services</Link>
        <Link className="Menu" to={"/Contact"}>Contact</Link>
        <Link className="Menu" to={"/Profile"}>Profile</Link>
      </div>
        <Routes>
          <Route path= "/" element = {<Home />} />
          <Route path= "/Home" element = {<Home />} />
          <Route path= "/About" element = {<About />}>
            <Route path="Webdev" element = {<Webdev />} />
            <Route path="AppDev" element = {<AppDev />} />
          </Route>
          <Route path= "/Services" element = {<Services />} />
          <Route path= "/Contact" element = {<Contact />} />
          <Route path= "/Profile" element = {<Profile />} />
          <Route path="/UserDetails/:id" element = {<UserDetails />} />
        </Routes>
      </BrowserRouter>
    </div>
    );
  }
      

