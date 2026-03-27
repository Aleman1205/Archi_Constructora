const historicalImageSources = [
  "/images/old_i/20260322_1705_Image Generation_simple_compose_01kmbwpfwvf4mteaqegbt6zjmf.webp",
  "/images/old_i/20260322_1707_Modern Bauhaus Facade_simple_compose_01kmbwtm0je338gdmavcyc4t1z.webp",
  "/images/old_i/20260322_1708_Image Generation_simple_compose_01kmbwvpgjeawv4ch2eqtkkbxr.webp",
  "/images/old_i/20260322_1708_Image Generation_simple_compose_01kmbwx3mmf6csz8azvksx4y4r.webp",
  "/images/old_i/20260322_1709_Image Generation_simple_compose_01kmbwxrc3eg6rcj9f9y39ghpa.webp",
];

const portfolioImageSources = [
  "/images/new_i/20260322_1709_Image Generation_simple_compose_01kmbwyxd3fv79cxjr8c0jdgvv.webp",
  "/images/new_i/20260322_1710_Image Generation_simple_compose_01kmbx0ybtetesk62rzgfz1v3n.webp",
  "/images/new_i/20260322_1711_Image Generation_simple_compose_01kmbx233pec7aar27kg8mm8r5.webp",
  "/images/new_i/20260322_1712_Image Generation_simple_compose_01kmbx3dy0f0qs3j06gpesv01x.webp",
  "/images/new_i/20260322_1714_Image Generation_simple_compose_01kmbx808hedf95bhdyssfdgb3.webp",
  "/images/new_i/20260322_1715_Image Generation_simple_compose_01kmbx8z53f52s5qd8kxkctc2c.webp",
  "/images/new_i/20260322_1715_Image Generation_simple_compose_01kmbx9wkhfaa9hyh3d8nqfyar.webp",
  "/images/new_i/20260322_1716_Image Generation_simple_compose_01kmbxantffg0tr3hr3r86dvqe.webp",
  "/images/new_i/20260322_1716_Image Generation_simple_compose_01kmbxbkbnfyc9690b4z3pze1y.webp",
];

const historicalVideoSources = [
  "/videos/old_v/20260322_1633_New Video_simple_compose_01kmbtwjgve8e8z6qgqgyefyhb.mp4",
  "/videos/old_v/20260322_1639_New Video_simple_compose_01kmbv7t3afdcvq4tqemgmjtys.mp4",
  "/videos/old_v/20260322_1650_New Video_simple_compose_01kmbvwsm6f1krtmn37ysqqjw8.mp4",
  "/videos/old_v/20260322_1652_New Video_simple_compose_01kmbw0mrsf22b70w1c9gzfqvd.mp4",
];

const portfolioVideoSources = [
  "/videos/new_v/20260322_1656_New Video_simple_compose_01kmbw800vf6h88yr70w4e3khf.mp4",
  "/videos/new_v/20260322_1657_New Video_simple_compose_01kmbw9vyqf209bpvev8hr1pss.mp4",
];

function makeAsset(src, type, alt, poster) {
  return { src, type, alt, poster };
}

export const companyAssetLibrary = {
  historicalImages: historicalImageSources.map((src, index) =>
    makeAsset(src, "image", `Archivo histórico ${index + 1}`),
  ),
  portfolioImages: portfolioImageSources.map((src, index) =>
    makeAsset(src, "image", `Proyecto premium ${index + 1}`),
  ),
  historicalVideos: historicalVideoSources.map((src, index) =>
    makeAsset(
      src,
      "video",
      `Registro histórico ${index + 1}`,
      historicalImageSources[index] ?? historicalImageSources[0],
    ),
  ),
  portfolioVideos: portfolioVideoSources.map((src, index) =>
    makeAsset(
      src,
      "video",
      `Obra premium ${index + 1}`,
      portfolioImageSources[index] ?? portfolioImageSources[0],
    ),
  ),
};
