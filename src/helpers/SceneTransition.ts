import gsap from "gsap";
import { Container } from "pixi.js";
import { GAME_CONFIG } from "../constants/Config";
import BaseScene from "../scenes/BaseScene";

const ZOOM_FADE_OUT_DURATION = 0.25;
const ZOOM_FADE_IN_DURATION = 0.35;
const ZOOM_FADE_OUT_SCALE = 1.03; // old scene drifts slightly closer
const ZOOM_FADE_IN_SCALE = 0.98; // new scene settles in from slightly further away

export class SceneTransition {
  public static async fadeIn(scene: BaseScene, duration: number = 0.5): Promise<void> {
    scene.alpha = 0;

    await gsap.to(scene, {
      alpha: 1,
      duration: duration
    });
  };

  public static async fadeOut(scene: BaseScene, duration: number = 0.5): Promise<void> {
    if (scene.alpha === 0) return;

    await gsap.to(scene, {
      alpha: 0,
      duration: duration
    });
  };

  /** fades the scene in while zooming from slightly out to 1 */
  public static async zoomFadeIn(scene: Container, duration: number = ZOOM_FADE_IN_DURATION): Promise<void> {
    scene.alpha = 0;
    SceneTransition.scaleAroundCenter(scene, ZOOM_FADE_IN_SCALE);

    const progress = { value: 0 };
    await gsap.to(progress, {
      value: 1,
      duration,
      ease: "power2.out",
      onUpdate: () => {
        SceneTransition.scaleAroundCenter(
          scene,
          ZOOM_FADE_IN_SCALE + (1 - ZOOM_FADE_IN_SCALE) * progress.value,
        );
        scene.alpha = progress.value;
      },
    });

    SceneTransition.scaleAroundCenter(scene, 1);
    scene.alpha = 1;
  }

  /** fades the scene out while zooming slightly closer */
  public static async zoomFadeOut(scene: Container, duration: number = ZOOM_FADE_OUT_DURATION): Promise<void> {
    if (scene.alpha === 0) return;

    const fromAlpha = scene.alpha;
    const progress = { value: 0 };
    await gsap.to(progress, {
      value: 1,
      duration,
      ease: "sine.in",
      onUpdate: () => {
        SceneTransition.scaleAroundCenter(
          scene,
          1 + (ZOOM_FADE_OUT_SCALE - 1) * progress.value,
        );
        scene.alpha = fromAlpha * (1 - progress.value);
      },
    });
  }

  /** scales the scene around the center of the design area */
  private static scaleAroundCenter(scene: Container, scale: number): void {
    scene.scale.set(scale);
    scene.position.set(
      (GAME_CONFIG.width / 2) * (1 - scale),
      (GAME_CONFIG.height / 2) * (1 - scale),
    );
  }
}
