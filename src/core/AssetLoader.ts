import { Assets } from "pixi.js";

class AssetLoader {
  public static async load(assets: iAsset[], onProgress?: (progress: number) => void): Promise<void> {
    try {
      await Assets.load(assets, onProgress);
    } catch (error) {
      console.error("Failed to load assets:", error);
      throw error;
    }
  }

  public static async loadBundle(bundleId: string, assets: iAsset[], onProgress?: (progress: number) => void): Promise<void> {
    try {
      Assets.addBundle(bundleId, assets);
      await Assets.loadBundle(bundleId, onProgress);
    } catch (error) {
      console.error(`Failed to load bundle "${bundleId}":`, error);
      throw error;
    }
  }

  public static async unloadBundle(bundleId: string): Promise<void> {
    await Assets.unloadBundle(bundleId);
  }
}

export default AssetLoader;