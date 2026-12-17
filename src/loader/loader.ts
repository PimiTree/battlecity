import {main} from "../main.ts";
import {sprites} from "./assets.ts";

export const loadAssets = () => {
  console.log('Start loading assets');
  const entries = Object.entries(sprites);

  let assetsLoaded = 0;
  let assetsDecoded = 0;

  entries.forEach((entry) => {
    const assetName = entry[0];
    const asset = entry[1];

    asset.img.src = asset.src;
    asset.img.addEventListener('load', () => {
      assetsLoaded += 1;
      asset.img.decode()
        .then(() => {
          assetsDecoded += 1;
          if (assetsLoaded === entries.length && assetsDecoded === entries.length) {
            main();
          }
        })
        .catch((e) => {
          throw new Error(`Unable to decode asset ${assetName}`, {cause: e})
        })
    })
  })
}