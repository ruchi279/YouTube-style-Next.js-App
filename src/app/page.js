import Image from "next/image";
import styles from "./page.module.css";

import React from "react";
import Herosection from "./components/Herosection";

const Page = () => {
  return (
    <div> 
     <Herosection title="Let's Watch Movie Together" imageUrl="/home.svg" />
    </div>
  )
}

export default Page;
