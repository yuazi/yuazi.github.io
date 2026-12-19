import { QuartzComponent, QuartzComponentConstructor } from "./types"
// @ts-ignore
import preloadScript from "./scripts/gardenBootOverlay.preload.inline"
// @ts-ignore
import script from "./scripts/gardenBootOverlay.inline"
import style from "./styles/gardenBootOverlay.scss"

const GardenBootOverlay: QuartzComponent = () => {
  return <></>
}

GardenBootOverlay.css =
  style +
  `
dialog#garden-boot-overlay {
  width: auto;
  height: auto;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
}

#garden-boot-overlay::backdrop {
  background: transparent;
}

.gb-enter {
  position: absolute;
  inset: 0;
  opacity: 0;
}
`
GardenBootOverlay.beforeDOMLoaded = preloadScript
GardenBootOverlay.afterDOMLoaded = script

export default (() => GardenBootOverlay) satisfies QuartzComponentConstructor
