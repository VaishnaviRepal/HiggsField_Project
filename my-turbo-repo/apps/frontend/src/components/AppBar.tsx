
import "../../src/index.css";
import {Button} from "./ui/button";


export function AppBar() {
  return (
    //The foll class writing way is of Tailwind CSS + in TypeScript and JS we never wr class for class but write classname ; bcz class is a defined entity in java
    <div className={"bg-black text-white flex justify-between"}>
      hi there;
      <div className= {"p-4 text-2xl"}> 
        {/* p => padding , xl is size  */}
        HiggsField
      </div>
      <div className = {"flex"}>
        <div className = {"flex-items-center p-4"}>
              <Button variant = "outline">Sign Up</Button>
        </div>
        <div  className = {"flex-items-center p-4"}>
              <Button  variant = "link">Sign In</Button>
        </div>

      </div>
    </div>
  );
}

export default AppBar;
