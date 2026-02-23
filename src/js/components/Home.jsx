import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import CharacterList from "./CharacterList";
import DragonBallWithThen from "./DragonBallWithThen";

//create your first component
const Home = () => {
	return (
		<div className="text-center">
            

			<h1 className="text-center mt-5">Personajes de Dragon ball!</h1>
			<DragonBallWithThen/>
			
		</div>
	);
};

export default Home;