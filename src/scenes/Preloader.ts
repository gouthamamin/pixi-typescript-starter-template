import AssetLoader from "../core/AssetLoader";
import SceneManager from "../core/SceneManager";
import BaseScene from "./BaseScene";
import MainMenu from "./MainMenu";

class Preloader extends BaseScene {

  public async initialize(): Promise<void> {
    console.log("Preloader scene inti");

    await AssetLoader.load(
      [
        { alias: "bunny", src: "/assets/bunny.png" },
      ],
      (progress) => {
        console.log(`Loading: ${Math.round(progress * 100)}%`);
      }
    );

    await SceneManager.changeScene(new MainMenu());
  };
};

export default Preloader;