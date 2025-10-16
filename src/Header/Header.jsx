import { format } from "date-fns";
import logo from "../assets/logo.png";

const Header = () => {
    return (
        <div className="flex justify-center flex-col items-center">
            <img src={logo} alt="" />
            <p className="py-3">Journalism Without Fear or Favour</p>

            <p>{ format(new Date(), "EEEE, do MMMM yyyy" ) }</p>
        </div>
    );
};

export default Header;